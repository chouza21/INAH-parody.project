import { muebles062, tele062, ecos062, hipotesis062, importantePablo } from "./historia062.js";
import { misionesPendientes063, ofertaReforma063, iniciarReforma063 } from "./capitulo063.mjs";
import { banco06 as b } from "./banco06.js";
import { disponibles, nuevos, espontanea } from "./relatos.js";
import {
  escena,
  salir,
  opt,
  lineas,
  texto,
  nombre,
  puerta06,
} from "./puerta06.js";
const S = "switchboy";
const cod = (p, i) => p + String(i).padStart(2, "0");
const dueños = {
  MX: "maxim",
  MA: "maxim",
  IG: "isma",
  SR: S,
  SP: S,
  JL: "juan",
  P: "pablo",
};
const req = {
  MX076: "juan",
  MX077: "gabri",
  MX078: "pablo",
  MX079: S,
  MX080: "isma",
  MX083: "gabri isma",
  MX084: "pablo",
  MX085: S,
  MX086: "juan",
  MX087: "isma",
  MX088: "gabri",
  MX090: "juan",
  MX092: S,
  MA04: "gabri",
  MA06: "juan",
  MA07: "pablo",
  MA08: "isma",
  MA12: "gabri",
  MA13: S,
  MA21: "juan",
  MA22: "pablo",
  SP09: "maxim",
  SP10: "juan",
  SP11: "gabri",
  SP12: "pablo",
  SP13: "isma",
  SP18: "pablo",
  IG04: S,
  IG05: "juan",
  IG06: "pablo",
  IG07: "maxim",
  IG10: "gabri",
  IG11: S,
  IG19: "gabri",
  IG21: "maxim",
  IG22: "juan",
  JL04: "isma",
  JL05: "maxim",
  JL06: "gabri",
  P111: "gabri switchboy",
  P113: S,
  P114: "gabri",
  P115: "juan",
  P116: "juan",
};
export function personales(s, id) {
  const v = s.seis,
    r = [];
  for (const k of Object.keys(b)) {
    const m = k.match(/^(MX|MA|IG|SR|SP|JL|P)(\d+)$/);
    if (!m || dueños[m[1]] !== id) continue;
    const n = Number(m[2]);
    if (req[k] && !req[k].split(" ").every((i) => s.apto(i))) continue;
    if (
      m[1] === "MX" &&
      (n > 93 ||
        (n >= 31 && n <= 50 && s.vino) ||
        (n >= 51 && n <= 75 && !s.vino))
    )
      continue;
    if (
      (m[1] === "JL" && s.postura("juan") !== "fregadero") ||
      (m[1] === "SR" && !(v.ritual && s.dia > v.ritual))
    )
      continue;
    if (
      ["P112"].includes(k) ||
      (["SP17", "SP18"].includes(k) && !s.descuento) ||
      (["P113", "IG11"].includes(k) && s.objetos.switch === "yo")
    )
      continue;
    if (
      {
        MX081: !s.presentados.includes("gojo"),
        MX082: !s.monocos,
        MX084:
          s.postura("pablo") !== "pasillo" && s.postura("pablo") !== "aura",
        MX085: !v.ritual,
        MX086: s.postura("juan") !== "fregadero",
        MX089: !v.yorick,
        MX090: v.doble !== "confrontado",
        MX092: !v.tv,
        P116: !v.gotica,
        SP09: !s.vino,
      }[k]
    )
      continue;
    r.push({ k, lineas: lineas(k) });
  }
  const anteriores = disponibles(
    s,
    { juan: "J", astolfo: "A", pablo: "P", switchboy: "S" }[id],
  );
  return [...r, ...anteriores, ...nuevos(s, id)].filter(
    (x) =>
      x.lineas.length && x.lineas.every((f) => f.id === id || s.apto(f.id)),
  );
}
const nombresResidentes = /\b(juan|astolfo|gabri|pablo|switchboy|maxim|isma)\b/gi;
export function esOpinion(id, r) {
  return !!req[r.k] || r.lineas.some(({id: habla, text}) =>
    (habla !== id && habla !== "relato") ||
    [...text.matchAll(nombresResidentes)].some((m) => m[0].toLowerCase() !== id));
}
function mas(s, id, opinion, lore = []) {
  const clave = opinion === "lore";
  const etiqueta = clave ? "Dime algo importante" : opinion ? "Opiniones" : "¿Qué tal?";
  const categoria = clave ? "lore" : opinion ? "opiniones" : "quetal";
  const marca = `${categoria}061:${id}`;
  const historias = personales(s,id);
  const pendientes = (clave ? [...lore,...historias.filter(importantePablo)] :
    historias.filter(r => (id !== "pablo" || !importantePablo(r)) && esOpinion(id,r) === opinion))
    .filter(r => !s.vistos[r.k]);
  const color = !pendientes.length
    ? "gris"
    : s.vistos[marca]
      ? "amarillo"
      : "naranja";
  const r = pendientes[0];
  return opt(etiqueta, r?.lineas ?? [], r?.k ?? marca, {
    mas: true,
    color,
    fin: () => {
      s.vistos[marca] = true;
    },
    aviso:
      pendientes.length <= 1
        ? `No quedan conversaciones nuevas en ${etiqueta} de ${nombre(id)}.`
        : "",
  });
}
function eventos(s, id, o) {
  const v = s.seis,
    h = v.hechos;
  const n = s.novedades062;
  if (n?.tele && tele062[id]) {
    const repeticion = n.chistes[id] ?? 0;
    const respuesta = id === "isma"
      ? tele062.isma[n.bromas >= 4 ? 2 : n.bromas >= 2 || repeticion > 0 ? 1 : 0]
      : tele062[id];
    o.push(opt(id === "isma" ? "¿Qué pasó con la tele?" : "¿Qué sabes de lo de la tele?", respuesta, "tele062:"+id, {
      fin: () => { n.chistes[id] = repeticion + 1; n.bromas++; },
    }));
  }
  if (n?.eco && id === S)
    o.push(opt("¿Notas algo desde el ritual?", ecos062.switchboy, "eco062:switchboy"));
  const evento = (key, label, lines, accion, meta = {}) => {
    if (!v.eventos.includes(key) || h[key]) return;
    o.unshift(
      opt(label, lines, "evento:" + key, {
        fin: () => {
          h[key] = true;
          accion?.();
        },
        ...meta,
      }),
    );
  };
  const filtrar = (l) => l.filter((f) => s.apto(f.id));
  const elegir = (key, label, l, opts) =>
    evento(key, label, l, null, {
      fin: () => {},
      seguir: () =>
        escena(
          id,
          false,
          texto("relato", label),
          opts.map(([q, fn, k, m]) => [
            q,
            fn,
            k,
            {
              ...m,
              fin: () => {
                h[key] = true;
                m?.fin?.();
              },
            },
          ]),
        ),
    });
  if (id === "juan") {
    evento("serio", "Te veo muy serio.", filtrar(lineas("23.2")));
    const ofrenda = [salir(null, "Finalizar conversación")];
    if (s.dinero >= 2)
      ofrenda.unshift(
        salir(() => {
          if (s.dinero >= 2) s.dinero -= 2;
        }, "Dejar $2 de ofrenda y finalizar conversación"),
      );
    elegir(
      "funeral",
      "¿Un funeral para el Jäger?",
      [
        ...filtrar(lineas("23.1")),
        ...(s.apto("gabri")
          ? texto("relato", "Gabri graba la ceremonia con el móvil.")
          : []),
      ],
      ofrenda,
    );
    if (v.gotica && v.decisionGotica < s.dia) {
      const k = cod("JGOT", 1 + ((s.dia - v.decisionGotica - 1) % 12));
      o.unshift(
        opt("¿Sigues esperando a la gótica?", lineas(k), "gotica:" + s.dia),
      );
    }
    if (s.postura(id) === "fregadero") {
      v.fregadero = true;
      o.unshift(
        opt("Los platos siguen estando sucios.", lineas("9", 1), "platos"),
      );
    }
  }
  if (id === "isma") {
    o.push(opt("¿Qué otras aficiones tienes?", lineas("17.1"), "aficionIsma"));
    const siguiente = muebles062.findIndex((_, i) => !n?.movidos.includes(i));
    elegir(
      "reforma",
      "¿Qué cambiarías en la casa?",
      lineas("21.1"),
      [true, false].map((si) =>
        salir(
          () => {
            v.reforma = si;
            if (si && siguiente >= 0) s.aceptarMueble(siguiente);
          },
          (si ? "Aceptar" : "Rechazar") + " y finalizar conversación",
        ),
      ),
    );
    if (n && !n.pedido && siguiente >= 0 && s.dia >= 7 && (h.reforma || s.dia >= 11)) {
      const m = muebles062[siguiente];
      o.unshift(opt(`Aceptar petición: ${m.nombre}`, texto(id,m.idea), `mueble062:${siguiente}`, {
        importante: true, fin: () => s.aceptarMueble(siguiente), aviso: `Acércate y pulsa E junto a: ${m.nombre}.`,
      }));
    }
    const obra = s.capitulo063;
    if (obra && !obra.oferta && n?.movidos.length === 3 && !misionesPendientes063(s).length)
      o.unshift(opt("¿Qué propones para la casa?", ofertaReforma063.map(text => ({id,text})), "reforma063", {
        importante:true, fin:() => s.proponerReforma063(),
      }));
    if (obra?.numero === 1 && obra.entrega && obra.entrega <= s.dia)
      o.unshift(opt("Ya han llegado las herramientas. Empieza la reforma.", iniciarReforma063.map(text => ({id,text})), "capitulo2", {
        importante:true, salir:true, fin:() => s.iniciarCapitulo2(),
      }));
    if (s.apto("gabri"))
      evento(
        "mueble",
        "¿Podríais arreglar ese mueble?",
        lineas("21.2", 0, 4),
        () => {
          v.torcido = s.dia + 1;
        },
      );
    if (v.torcido === s.dia)
      o.unshift(opt("Ese mueble está torcido.", lineas("21.2", 4), "torcido"));
    evento("academia", "¿Cómo subo de rango?", lineas("21.3"));
  }
  if (id === "gabri") {
    evento(
      "cobertura",
      "¿Qué pasa con el móvil?",
      lineas("20.2", 0, s.apto("pablo") ? 6 : 4),
    );
  }
  if (id === "maxim") {
    o.push(opt("¿Tienes alguna afición?", lineas("16.1"), "aficionMaxim"));
    if (v.calva)
      o.push(
        opt("Gojo ha notado algo raro.", lineas("27", 9, 11), "energiaCalva"),
      );
    elegir("silencio", "Estás muy callado hoy.", lineas("27", 3, 5), [
      opt("Enhorabuena.", lineas("27", 5, 6), "felicitar", {
        seguir: () =>
          escena(
            id,
            false,
            texto("relato", "Hasta aquí el día del silencio."),
            [salir()],
          ),
      }),
      salir(),
    ]);
  }
  if (id === "pablo") {
    if (s.vino && s.apto("maxim")) {
      o.push(opt("¿Qué le ha pasado a Maxim?", lineas("22.1"), "calvicie"));
      o.push(
        opt("¿Qué opinas de nuestra comunidad?", lineas("22.2"), "imperio"),
      );
    }
    if (v.doble === "confrontado")
      o.push(
        opt("¿Qué piensas de la copia de Juan?", lineas("22.3"), "filosofia"),
      );
    const aura = ["pablo", S, "maxim", "gojo"].filter((i) => s.apto(i));
    if (aura.length >= 2)
      elegir(
        "aura",
        "Campeonato de farming de aura",
        filtrar(lineas("24", 0, 4)),
        aura.map((i) =>
          salir(
            () => {
              v.campeon = i;
              v.campeonDia = s.dia;
            },
            `Gana ${nombre(i)} · Finalizar conversación`,
          ),
        ),
      );
  }
  if (v.campeon === id)
    o.push(
      opt(
        "¿Quién ganó el campeonato?",
        texto("relato", `${nombre(id)} conserva el título de campeón de aura.`),
        "campeon",
      ),
    );
  const sofa = ["isma", "maxim", "juan", S];
  if (sofa.includes(id) && sofa.every((i) => s.apto(i)))
    elegir(
      "sofa",
      "¿Quién se queda con el sofá?",
      filtrar(lineas("25")),
      sofa.map((i) =>
        salir(
          () => {
            v.sofa = i;
          },
          `${nombre(i)} · Finalizar conversación`,
        ),
      ),
    );
  if (id === S) {
    if (!s.vistos.favorito)
      o.push(
        opt("¿Cuál es tu Pokémon favorito?", lineas("7", 5, 6), "favorito"),
      );
    if (v.ritual && v.ritual < s.dia)
      [
        "¿No dijiste que habías muerto durante el ritual?",
        "¿Cómo puedes morir y sobrevivir?",
        "¿Qué estaban intentando hacerte?",
        "¿Te hicieron algo a la consola?",
        "¿Has pensado en volver al bosque?",
      ].forEach((q, i) => {
        if (!s.vistos["ritual" + i])
          o.push(opt(q, lineas("6.3", i * 3, i * 3 + 3), "ritual" + i));
      });
  }
  if (v.tv && v.testigos?.includes(id))
    o.push(
      opt(
        "¿Qué pasó con la televisión?",
        lineas("8.3").filter((f) => f.id === id),
        "testigo:" + id,
      ),
    );
  if (v.yorick && id !== "astolfo")
    o.push(
      opt(
        "¿Qué te parece Yorick?",
        lineas("13.5").filter((f) => f.id === id),
        "yorick:" + id,
      ),
    );
}
export function plan06(s, id, fuera, p) {
  const v = s.seis;
  if (!p) {
    if (fuera) return puerta06(s, id);
    if (id === "juan" && s.visita === "doble" && v.doble === "dentro")
      return puerta06(s, "doble");
    if (id === S && s.debeSalir())
      return escena(id, false, lineas("6.1"), [salir(() => s.expedicion(S))]);
    if (id === "gabri" && v.obra === s.dia && !v.trabajo && !s.noche)
      return escena(id, false, lineas("20.1", 0, 4), [
        salir(() => {
          v.hechos.trabajo = true;
          s.expedicion(id);
        }),
      ]);
    return null;
  }
  if (fuera) return p;
  const o = p.opciones.filter(
    ([q, , k]) =>
      !/^Cuéntame (algo )?más/i.test(q) &&
      !(id === S && /^S\d+$/.test(k) && s.vistos[k]),
  );
  for (const a of o) {
    if (a[2] === "oferta") a[1] = () => lineas("7");
    if (String(a[2]).startsWith("pago:pablo:")) a[1] = () => lineas("P112");
  }
  if (p.evento === "oferta")
    p.inicio = [
      ...(p.previo ? p.inicio.slice(0, p.longitudPrevia) : []),
      ...lineas("7"),
    ];
  if (!p.evento) {
    if (id === "juan" && s.postura(id) === "fregadero")
      p.inicio = lineas("9", 0, 1);
    if (id === S && v.tv) {
      const n = Math.max(0, (s.veces[id] || 1) - 1 - (v.visitasTv || 0));
      p.inicio =
        n < 6 ? lineas("8.2", n, n + 1) : lineas(cod("SD", 1 + ((n - 6) % 10)));
    }
    if (["maxim", "isma"].includes(id) && espontanea(s)?.k === "18.1") {
      p.inicio = lineas("18.1");
      p.evento = "18.1";
    }
  }
  eventos(s, id, o);
  if (id === "pablo") {
    const lore = hipotesis062.filter(x => s.vistos.boletin && s.dia >= x.dia);
    if (s.novedades062?.eco) lore.push({ k:"eco062:pablo", lineas:ecos062.pablo });
    for (let i=o.length-1;i>=0;i--) {
      const [q,respuesta,k] = o[i];
      if (typeof k !== "string" || /^(pista:|pago:|evento:|tele062:|examen|carta|oferta)/.test(k)) continue;
      if (!/guerra|bosque|investigaci[oó]n|impostor|imitador|colmillo/i.test(q)) continue;
      const lineas = respuesta();
      if (!Array.isArray(lineas) || !lineas.every(l => l?.text)) continue;
      lore.push({ k, lineas });
      o.splice(i,1);
    }
    o.unshift(mas(s,id,false),mas(s,id,true),mas(s,id,"lore",lore));
  } else o.unshift(mas(s, id, false), mas(s, id, true));
  return { ...p, opciones: o };
}
