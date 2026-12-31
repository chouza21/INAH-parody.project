import { endianness } from 'node:os';
import { createCanvas, ImageData } from '@napi-rs/canvas';
import {
  Box3, ClampToEdgeWrapping, Color, CustomBlending, DoubleSide, Frustum, Matrix3, Matrix4,
  RedFormat, RGFormat, RGBFormat, RGBAFormat, Sphere, UnsignedByteType, Vector3,
} from 'three';

// A renderer is one consumer of the definition stream. IDs are Three's own IDs
// (separate namespaces for meshes, geometries, materials and textures).
const streams = new WeakMap();
const littleEndian = endianness() === 'LE';
const resourceId = (resource) => String(resource.id);
const rgb = (color) => color?.isColor ? [color.r, color.g, color.b] : [0, 0, 0];

function streamFor(renderer) {
  let stream = streams.get(renderer);
  if (!stream) {
    stream = {
      attributes: new WeakMap(), bounds: new WeakMap(), geometries: new WeakMap(),
      materials: new WeakMap(), textures: new WeakMap(),
    };
    streams.set(renderer, stream);
  }
  return stream;
}

const components = ['getX', 'getY', 'getZ', 'getW'];
const attributeFields = [['p', 'position', 3], ['n', 'normal', 3], ['uv', 'uv', 2], ['c', 'color', 3]];
const attributeStorage = (attribute) => attribute.isInterleavedBufferAttribute ? attribute.data : attribute;

function packedAttribute(stream, attribute, size) {
  const storage = attributeStorage(attribute);
  const { array, version } = storage;
  const cached = stream.attributes.get(attribute);
  if (cached?.version === version && cached.array === array && cached.size === size) return cached.value;
  let bytes;
  if (littleEndian && array instanceof Float32Array && !attribute.isInterleavedBufferAttribute &&
      !attribute.normalized && attribute.itemSize === size && !attribute.isFloat16BufferAttribute) {
    bytes = Buffer.from(array.buffer, array.byteOffset, array.byteLength);
  } else {
    bytes = Buffer.allocUnsafe(attribute.count * size * 4);
    for (let i = 0; i < attribute.count; i++) {
      for (let j = 0; j < size; j++) bytes.writeFloatLE(attribute[components[j]](i), (i * size + j) * 4);
    }
  }
  const value = bytes.toString('base64');
  stream.attributes.set(attribute, { version, array, size, value });
  return value;
}

function packedIndices(index, start, count) {
  if (littleEndian && (index?.array instanceof Uint32Array || index?.array instanceof Int32Array)) {
    return Buffer.from(index.array.buffer, index.array.byteOffset + start * 4, count * 4).toString('base64');
  }
  const bytes = Buffer.allocUnsafe(count * 4);
  for (let i = 0; i < count; i++) bytes.writeInt32LE(index ? index.getX(start + i) : start + i, i * 4);
  return bytes.toString('base64');
}

function geometryDefinition(stream, view, geometry, suffix, start, count, available) {
  const attributes = geometry.attributes;
  const index = geometry.index;
  let cached = stream.geometries.get(geometry);
  if (!cached) {
    cached = new Map();
    stream.geometries.set(geometry, cached);
  }
  const geometryId = resourceId(geometry) + suffix;
  const next = {};
  for (const [field, name, size] of attributeFields) {
    if (attributes[name]) next[field] = packedAttribute(stream, attributes[name], size);
  }
  const previous = cached.get(geometryId);
  if (index || start !== 0 || count !== available) {
    next.i = previous?.definition.i !== undefined && previous.index === index &&
      previous.version === index?.version && previous.array === index?.array && previous.start === start && previous.count === count
      ? previous.definition.i : packedIndices(index, start, count);
  }
  if (!previous || Object.keys(next).length !== Object.keys(previous.definition).length ||
      Object.keys(next).some((key) => next[key] !== previous.definition[key])) {
    view.geometries[geometryId] = next;
  }
  cached.set(geometryId, { definition: { ...next }, index, version: index?.version, array: index?.array, start, count });
  return geometryId;
}

const channelsForFormat = new Map([[RedFormat, 1], [RGFormat, 2], [RGBFormat, 3], [RGBAFormat, 4]]);

function encodeTexture(texture, image, width, height) {
  const { flipY } = texture;
  const rawPixels = texture.isDataTexture || ArrayBuffer.isView(image.data);
  if (!rawPixels && !flipY && typeof image.toBuffer === 'function') {
    return image.toBuffer('image/png').toString('base64');
  }
  const canvas = createCanvas(width, height);
  const context = canvas.getContext('2d');
  if (rawPixels) {
    // painter maps are unsigned-byte RGBA. PNG also represents byte RGB/RG/R;
    // omit GPU-only or high-precision formats rather than guessing their pixels.
    const channels = channelsForFormat.get(texture.format);
    const data = image.data;
    if (texture.type !== UnsignedByteType || !channels ||
      !(data instanceof Uint8Array || data instanceof Uint8ClampedArray) || data.length !== width * height * channels) return null;
    const rgba = new Uint8ClampedArray(width * height * 4);
    for (let y = 0; y < height; y++) {
      const source = (flipY ? height - 1 - y : y) * width * channels;
      if (channels === 4) {
        rgba.set(data.subarray(source, source + width * 4), y * width * 4);
      } else {
        for (let x = 0; x < width; x++) {
          const offset = (y * width + x) * 4;
          const from = source + x * channels;
          for (let channel = 0; channel < channels; channel++) rgba[offset + channel] = data[from + channel];
          rgba[offset + 3] = 255;
        }
      }
    }
    context.putImageData(new ImageData(rgba, width, height), 0, 0);
  } else {
    if (flipY) {
      // Three UV v=0 samples the source's bottom row when flipY is true.
      // Godot UV v=0 samples the PNG's first row. Keep geometry UVs untouched.
      context.translate(0, height);
      context.scale(1, -1);
    }
    context.drawImage(image, 0, 0, width, height);
  }
  return canvas.toBuffer('image/png').toString('base64');
}

function textureDefinition(stream, view, texture) {
  if (!texture?.isTexture || texture.isRenderTargetTexture || texture.isCompressedTexture ||
    texture.isCubeTexture || texture.isDataArrayTexture || texture.isData3DTexture || texture.isDepthTexture) return undefined;
  const { image } = texture;
  const width = image?.naturalWidth || image?.width;
  const height = image?.naturalHeight || image?.height;
  if (!width || !height || !Number.isInteger(width) || !Number.isInteger(height) || width < 0 || height < 0) return undefined;

  const textureId = resourceId(texture);
  const previous = stream.textures.get(texture);
  const version = `${texture.version}/${texture.source.version}/${width}/${height}/${texture.flipY}/${texture.format}/${texture.type}`;
  const png = previous?.version === version && previous.image === image && previous.data === image.data
    ? previous.png : encodeTexture(texture, image, width, height);
  const repeat = texture.repeat.toArray();
  const offset = texture.offset.toArray();
  const metadata = {
    repeat, offset, repeatEnabled: texture.wrapS !== ClampToEdgeWrapping || texture.wrapT !== ClampToEdgeWrapping,
    flipY: false, // Any Three flip is baked into PNG rows; no additional texture flip.
    wrapS: texture.wrapS, wrapT: texture.wrapT, colorSpace: texture.colorSpace,
    minFilter: texture.minFilter, magFilter: texture.magFilter, generateMipmaps: texture.generateMipmaps,
    anisotropy: texture.anisotropy, channel: texture.channel,
  };
  if (!texture.matrixAutoUpdate || texture.rotation !== 0) {
    metadata.uvMatrix = texture.matrixAutoUpdate
      ? new Matrix3().setUvTransform(...offset, ...repeat, texture.rotation, texture.center.x, texture.center.y).toArray()
      : texture.matrix.toArray();
  }
  const signature = JSON.stringify(metadata);
  stream.textures.set(texture, { image, data: image.data, version, png, signature });
  if (!png) return undefined;
  if (previous?.png !== png || previous.signature !== signature) view.textures[textureId] = { png, ...metadata };
  return textureId;
}

function materialDefinition(stream, view, material, mirrorFallback = false) {
  const materialId = resourceId(material);
  const definition = {
    color: rgb(mirrorFallback ? material.uniforms?.color?.value : material.color),
    opacity: material.opacity,
    alphaTest: material.alphaTest,
    transparent: material.transparent,
    unlit: mirrorFallback || Boolean(material.isMeshBasicMaterial || material.isSpriteMaterial),
    doubleSided: material.side === DoubleSide,
    side: material.side,
    depthWrite: material.depthWrite,
    depthTest: material.depthTest,
    blending: material.blending,
    vertexColors: material.vertexColors,
    fog: material.fog !== false,
  };
  if (mirrorFallback) definition.mirrorFallback = true;
  if (material.emissive?.isColor) {
    definition.emissive = rgb(material.emissive);
    definition.emissiveIntensity = material.emissiveIntensity;
  }
  for (const [field, map] of [['texture', material.map], ['emissiveTexture', material.emissiveMap], ['alphaTexture', material.alphaMap]]) {
    const id = textureDefinition(stream, view, map);
    if (id !== undefined) definition[field] = id;
  }
  for (const field of ['roughness', 'metalness', 'depthFunc']) {
    if (material[field] !== undefined) definition[field] = material[field];
  }
  if (material.blending === CustomBlending) {
    for (const field of ['blendSrc', 'blendDst', 'blendEquation', 'blendSrcAlpha', 'blendDstAlpha', 'blendEquationAlpha', 'blendAlpha']) {
      definition[field] = material[field];
    }
    definition.blendColor = rgb(material.blendColor);
  }
  if (material.premultipliedAlpha) definition.premultipliedAlpha = true;
  const signature = JSON.stringify(definition);
  if (stream.materials.get(material) !== signature) {
    stream.materials.set(material, signature);
    view.materials[materialId] = definition;
  }
  return materialId;
}

function geometryBounds(stream, geometry) {
  if (geometry.boundingSphere) return geometry.boundingSphere;
  const position = geometry.attributes.position;
  const { version, array } = attributeStorage(position);
  const cached = stream.bounds.get(position);
  if (cached?.version === version && cached.array === array) return cached.sphere;
  // Don't install a bounding sphere on gameplay/raycast geometry.
  const sphere = new Sphere(new Box3().setFromBufferAttribute(position).getCenter(new Vector3()), 0);
  const vertex = new Vector3();
  let radiusSquared = 0;
  for (let i = 0; i < position.count; i++) {
    vertex.fromBufferAttribute(position, i);
    radiusSquared = Math.max(radiusSquared, vertex.distanceToSquared(sphere.center));
  }
  sphere.radius = Math.sqrt(radiusSquared);
  stream.bounds.set(position, { version, array, sphere });
  return sphere;
}

function inFrustum(stream, object, frustum) {
  const sphere = new Sphere();
  if (object.isInstancedMesh && !object.boundingSphere) {
    const bounds = geometryBounds(stream, object.geometry);
    const local = new Matrix4(), instance = new Sphere();
    for (let i = 0; i < object.count; i++) {
      object.getMatrixAt(i, local);
      sphere.union(instance.copy(bounds).applyMatrix4(local));
    }
  } else {
    sphere.copy(object.boundingSphere ?? geometryBounds(stream, object.geometry));
  }
  return frustum.intersectsSphere(sphere.applyMatrix4(object.matrixWorld));
}

function meshDefinitions(stream, view, object, frustum, shadowsEnabled) {
  const { geometry, material } = object;
  const available = geometry?.index?.count ?? geometry?.attributes?.position?.count ?? 0;
  if (!available || !geometry.attributes.position || (object.isInstancedMesh && object.count === 0)) return;
  if (frustum && object.frustumCulled && !(shadowsEnabled && object.castShadow) && !inFrustum(stream, object, frustum)) return;
  const common = {
    matrix: [...object.matrixWorld.elements],
    castShadow: object.castShadow,
    receiveShadow: object.receiveShadow,
  };
  if (object.renderOrder) common.renderOrder = object.renderOrder;
  if (object.isReflector) common.mirrorSize = [geometry.parameters.width, geometry.parameters.height];
  if (object.isInstancedMesh) {
    const matrix = new Matrix4();
    common.instances = Array.from({ length: object.count }, (_, i) => {
      object.getMatrixAt(i, matrix);
      return [...matrix.elements];
    });
    if (object.instanceColor) {
      const { instanceColor } = object;
      common.instanceColors = Array.from({ length: object.count }, (_, i) => [instanceColor.getX(i), instanceColor.getY(i), instanceColor.getZ(i)]);
    }
  }
  function draw(surface, suffix, start, count) {
    if (!surface?.visible || (surface.isShaderMaterial && !object.isReflector)) return;
    const drawStart = Math.max(0, start, geometry.drawRange.start);
    const drawEnd = Math.min(available, start + count, geometry.drawRange.start + geometry.drawRange.count);
    const drawCount = Math.floor((drawEnd - drawStart) / 3) * 3;
    if (drawCount < 3) return;
    view.meshes.push({
      ...common,
      id: resourceId(object) + suffix,
      geometry: geometryDefinition(stream, view, geometry, suffix, drawStart, drawCount, available),
      material: materialDefinition(stream, view, surface, Boolean(object.isReflector)),
    });
  }
  if (Array.isArray(material)) {
    geometry.groups.forEach((group, i) => draw(material[group.materialIndex], `_g${i}`, group.start, group.count));
  } else {
    draw(material, '', 0, available);
  }
}

function spriteDefinition(stream, view, sprite, camera, frustum) {
  const { material, geometry } = sprite;
  if (!material?.visible) return;
  const world = sprite.matrixWorld;
  const position = new Vector3().setFromMatrixPosition(world).applyMatrix4(camera.matrixWorldInverse);
  const scale = new Vector3().setFromMatrixScale(world);
  if (material.sizeAttenuation === false && camera.isPerspectiveCamera) scale.multiplyScalar(-position.z);
  scale.z = 1;

  // Match Three's Sprite vertex shader, including center/rotation in view space.
  const matrix = new Matrix4().makeRotationZ(material.rotation).scale(scale);
  const pivot = new Vector3(0.5 - sprite.center.x, 0.5 - sprite.center.y, 0).applyMatrix4(matrix);
  matrix.setPosition(position.add(pivot)).premultiply(camera.matrixWorld);
  if (frustum && sprite.frustumCulled && !frustum.intersectsSphere(new Sphere().copy(geometryBounds(stream, geometry)).applyMatrix4(matrix))) return;
  const count = geometry.index.count;
  const entry = {
    id: resourceId(sprite),
    geometry: geometryDefinition(stream, view, geometry, '', 0, count, count),
    material: materialDefinition(stream, view, material),
    matrix: [...matrix.elements],
    castShadow: false,
    receiveShadow: false,
  };
  if (sprite.renderOrder) entry.renderOrder = sprite.renderOrder;
  view.meshes.push(entry);
}

function cameraDefinition(camera) {
  const m = camera.projectionMatrix.elements;
  const orthographic = camera.isOrthographicCamera;
  const definition = {
    matrix: [...camera.matrixWorld.elements],
    fov: orthographic ? 0 : 2 * Math.atan(1 / m[5]) * 180 / Math.PI,
    near: camera.near,
    far: camera.far,
    aspect: m[5] / m[0],
  };
  // Match native's NDC projection offset (2 × the viewport fraction), right/down positive.
  const shiftX = orthographic ? -m[12] : m[8];
  const shiftY = orthographic ? m[13] : -m[9];
  if (shiftX) definition.shiftX = shiftX;
  if (shiftY) definition.shiftY = shiftY;
  if (orthographic) Object.assign(definition, { orthographic: true, size: 2 / m[5] });
  return definition;
}

function environmentDefinition(scene, renderer) {
  const { fog } = scene;
  const background = scene.background?.isColor ? scene.background : renderer?.getClearColor?.(new Color(0));
  const definition = { background: rgb(background), fogColor: rgb(fog?.color), fogDensity: fog?.density ?? 0, ambient: [0, 0, 0], ambientEnergy: 0 };
  if (fog?.isFogExp2) definition.fogType = 'exp2';
  if (fog?.isFog) Object.assign(definition, { fogType: 'linear', fogNear: fog.near, fogFar: fog.far });
  return definition;
}

function lightDefinition(view, light) {
  const color = rgb(light.color);
  if (light.isAmbientLight || light.isHemisphereLight) {
    const { env } = view;
    const ground = light.isHemisphereLight ? rgb(light.groundColor) : color;
    for (let i = 0; i < 3; i++) env.ambient[i] += (color[i] + ground[i]) * 0.5 * light.intensity;
    env.ambientEnergy += light.intensity;
    if (light.isHemisphereLight) {
      const direction = new Vector3().setFromMatrixPosition(light.matrixWorld).normalize().toArray();
      (env.hemisphere ??= []).push({ id: resourceId(light), sky: color, ground, direction, intensity: light.intensity });
    }
    return;
  }
  const type = light.isSpotLight ? 'spot' : light.isPointLight ? 'point' : light.isDirectionalLight ? 'directional' : null;
  if (!type) return;
  const entry = {
    id: resourceId(light), type,
    matrix: [...light.matrixWorld.elements],
    color, intensity: light.intensity,
    range: light.distance ?? 0,
    castShadow: light.castShadow,
  };
  if (light.target) entry.target = light.target.matrixWorld.elements.slice(12, 15);
  if (light.decay !== undefined) entry.decay = light.decay;
  if (light.isSpotLight) Object.assign(entry, { angle: light.angle, penumbra: light.penumbra });
  if (light.castShadow && light.shadow) {
    entry.shadowBias = light.shadow.bias;
    entry.shadowNormalBias = light.shadow.normalBias;
  }
  view.lights.push(entry);
}

export function captureView(scene, camera, renderer) {
  const stream = streamFor(renderer ?? scene);
  if (scene.matrixWorldAutoUpdate) scene.updateMatrixWorld();
  if (camera.parent === null && camera.matrixWorldAutoUpdate) camera.updateMatrixWorld();
  const view = {
    camera: cameraDefinition(camera),
    env: environmentDefinition(scene, renderer),
    geometries: {}, materials: {}, textures: {}, meshes: [], lights: [],
  };
  const clip = new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  const frustum = new Frustum().setFromProjectionMatrix(clip, camera.coordinateSystem);
  // A mirror sees behind the main camera. Keep the scene available to the native
  // reflection viewport when the visible face of the mirror is in the main view.
  let reflecting = false;
  const eye = new Vector3().setFromMatrixPosition(camera.matrixWorld);
  scene.traverseVisible(object => {
    if (!object.isReflector || !object.layers.test(camera.layers) || !inFrustum(stream, object, frustum)) return;
    const normal = new Vector3(0, 0, 1).transformDirection(object.matrixWorld);
    const center = new Vector3().setFromMatrixPosition(object.matrixWorld);
    if (eye.clone().sub(center).dot(normal) > 0) reflecting = true;
  });
  const cull = reflecting ? null : frustum;
  scene.traverseVisible((object) => {
    if (!object.layers.test(camera.layers)) return;
    if (object.isMesh && (!object.isReflector || inFrustum(stream, object, frustum))) meshDefinitions(stream, view, object, cull, renderer?.shadowMap?.enabled);
    else if (object.isSprite) spriteDefinition(stream, view, object, camera, cull);
    else if (object.isLight) lightDefinition(view, object);
  });
  if (view.env.ambientEnergy) view.env.ambient = view.env.ambient.map((channel) => channel / view.env.ambientEnergy);
  return view;
}
