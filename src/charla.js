import { espontanea } from "./relatos.js";
import { objetos } from "./economia.js";
import { textos } from "./extra.js";
import { habla } from "./investigacion.js";
import { banco } from "./archivo.js";
import { encuentro } from "./encuentros.js";
import { frases } from "./frases.mjs";
import { planConfrontacion09 } from "./confrontacion09.mjs";
import { personas, noticias } from "./dialogos.js";
import { exterior } from "./figuras.js";
import { plan06 } from "./seis.js";
import { alertaPablo, noticias062 } from "./historia062.js";
import { entradaIsma063, puyasIsma063, egoIsma063, rimaIsma } from "./capitulo063.mjs";
import { precioHerramientas07 } from "./obra07.mjs";
import { retratoVisitante07 } from "./visitantes07.mjs";
import { inventarioInvestigacion07 } from "./investigacionVista07.js";
import { registrarCharla08 } from "./relaciones08.mjs";
import { packCafe08 } from './cafe08.mjs';
const $ = (id) => document.getElementById(id);
const elogiosLevy09 = {
  juan:"El tío te explica un problema sin hacerte sentir tonto. Eso vale más que saberse todas las aperturas.",
  pablo:"Yo tardo cuarenta minutos en llegar a la conclusión. Levy llega en cinco y consigue que prestes atención. Respeto.",
  maxim:"Me dio quince motivos para no sacrificar la torre. Lo hice igual. Aprendí dieciséis cosas.",
  isma:"Levy vio el marco torcido antes que yo. Que conste: eso no se lo digo a casi nadie.",
  gabri:"Jefe, le conté que no tenía plan y me dibujó tres. Ni siquiera me cobró la consultoría.",
  switchboy:"Le puse la Switch delante y siguió calculando el mate sin mirar. Yo no hago eso ni con la calculadora.",
  astolfo:"Levy me preguntó si había dormido. No tuve la impresión de que ya supiera la respuesta. Agradezco eso.",
  viego:"Sabe distinguir silencio de indiferencia. No es una cualidad frecuente en esta casa.",
};
export function charla(s, renderer, guardar, modelos, sound, avisoTemporal = null) {
  const mirilla = exterior();
  const aviso = document.createElement("div");
  aviso.id = "avisoCharla";
  aviso.setAttribute("role", "status");
  $("options").before(aviso);
  let opciones = [],
    voz = null,
    fuera = false,
    indice = 0,
    cola = [],
    paso = 0,
    titulo = "",
    tv = false,
    alTerminar = null,
    fotoPuerta07 = null, llamada07 = null, galeria07 = null, social08=null, musica08=null, tema08=null;
  const irse = ["Irse", cerrar];
  let esperaOscura = null;
  function nombreUI(id) {
    $("who").replaceChildren(personas[id]?.nombre ?? id);
    if (id === "pablo") {
      const nota=document.createElement("small");
      nota.className = "yapping062";
      nota.textContent = " " + alertaPablo;
      $("who").append(nota);
    }
  }
  function retrato(key, replica = false) {
    if (voz==='arqueologo') {
      const c=document.createElement('canvas'); c.width=c.height=720;
      const g=c.getContext('2d');
      g.fillStyle='#192025'; g.fillRect(0,0,720,720);
      g.fillStyle='#74624c'; g.fillRect(182,238,356,42); g.fillRect(256,126,207,129);
      g.fillStyle='#352920'; g.fillRect(248,287,223,236); g.fillRect(151,496,415,225);
      g.fillStyle='#c2a062'; g.fillRect(280,335,59,15); g.fillRect(382,335,59,15);
      $("portrait").src=c.toDataURL(); return;
    }
    const especial = retratoVisitante07(voz);
    if (especial) { $("portrait").src = especial; return; }
    if (voz === "gojo" && s.dia >= 6) key = "serio";
    if (voz === "juan" && s.salida) key = "juanHerido";
    modelos.puerta(voz, key, replica);
    $("portrait").src = mirilla(renderer, voz);
  }
  function completar(k) {
    if (!k) return;
    s.completar(k);
    const grupo = k.match(/^([A-Z]+)\d+$/)?.[1];
    if (grupo) s.veces[grupo] = (s.veces[grupo] || 0) + 1;
    if (k === "carta")
      $("channel").textContent = "▤  Leafeon EX recibida  ·  I para ver";
    if (k.startsWith("pago:"))
      $("channel").textContent = "Aportación recibida  ·  $" + s.dinero;
  }
  function mostrar() {
    const f = cola[paso];
    if (tv && f.id !== "protagonista") $("who").textContent = titulo;
    else nombreUI(f.id);
    $("line").textContent = f.text;
    $("line").scrollTop = 0;
    sound.speak(f.text, f.id === 'doble' ? 'juan' : f.id, f.vozId);
    if (f.musica) musica08=f.musica;
    if (fuera && voz==='viego' && f.expresionId==='viego') retrato(f.expresion);
    else if (!tv && !fuera) {
      if (social08?.activa) social08.hablar(f.expresionId ?? f.id,f.expresion);
      else if (f.id===voz || f.expresionId===voz) modelos.habla(voz,true,f.expresion);
    }
    listar();
  }
  // La última frase también debe confirmarse. Un menú nunca comparte la
  // pulsación que termina la secuencia ni se activa por un temporizador.
  function avanzar() {
    if (paso < cola.length) return mostrar();
    const resolver = alTerminar;
    alTerminar = null;
    cola = [];
    paso = 0;
    sound.stopVoice();
    resolver();
    if (!$("talk").hidden) listar();
  }
  function secuencia(t, resolver) {
    aviso.textContent = "";
    indice = 0;
    alTerminar = resolver;
    cola = frases(voz, t ?? []).map((l) => ({
      ...l,
      text:
        l.literal === true || l.text.startsWith("Inicialmente")
          ? l.text
          : l.text.replace(/250(?= dólares)/g, String(s.precio)),
    }));
    if (s.objetos.switch === "yo")
      cola = cola.map((l) =>
        l.literal !== true &&
        l.id === "switchboy" &&
        /vender|interesa una Switch|comprarme|te interesa la Switch|te puedo guardar/i.test(
          l.text,
        )
          ? { id: l.id, text: textos.vendida[1] }
          : l,
      );
    paso = 0;
    avanzar();
  }
  function cerrar() {
    esperaOscura = null;
    $("options").hidden = false;
    social08?.cerrar();
    musica08=tema08=null;
    $("portrait").removeAttribute("src");
    modelos.salida();
    sound.stopVoice();
    if (voz && !fuera) modelos.habla(voz, false);
    voz = null;
    fuera = tv = false;
    opciones = [];
    $("talk").hidden = true;
    $("hud").hidden = false;
    guardar();
  }
  function montar(tipo, canal, nombre, texto) {
    $("hud").hidden = true;
    $("talk").hidden = false;
    $("talk").className = tipo;
    $("channel").textContent = canal;
    $("who").textContent = nombre;
    $("line").textContent = texto;
    $("line").scrollTop = 0;
    opciones = [];
    indice = 0;
    aviso.textContent = "";
  }
  function panel07(canal, nombre, texto, items = []) {
    tv = fuera = false;
    voz = null;
    montar("tv",canal,nombre,texto);
    opciones=items.map(([label,fn,activo=true])=>[label,fn,activo ? "amarillo" : "gris",false,activo]);
    opciones.push(irse);
    listar();
  }
  // Conversaciones libres con opciones que pueden abrir una escena o un minijuego.
  function dialogo09(id, porche, lineas, items, permiteSalir = true) {
    tv = false; fuera = porche; voz = id;
    musica08 = tema08 = id === "levy" ? (porche ? "levyPuerta09" : "levyCasa09") : null;
    if (musica08) sound.tema(musica08);
    if (porche && id === "levy") $("portrait").src = window.levyMedia09?.portrait ?? window.recortes.levyRetrato09;
    else modelos.habla(id,true);
    montar(porche?"porche":"casa", (porche?"Mirilla / Noche ":s.noche?"En casa / Noche ":"En casa / Día ")+s.dia,personas[id].nombre,"");
    secuencia(lineas,()=>{
      opciones=items.map(([label,fn])=>[label,fn,"amarillo",false,true]);
      if (permiteSalir) opciones.push(irse);
    });
  }
  function escena07(canal,lineas,fin) {
    tv = fuera = false;
    voz = null;
    montar("tv",canal,"","");
    secuencia(lineas,()=>{ fin?.(); guardar(); finalizar(); });
  }
  function listar() {
    const lista = $("options");
    lista.replaceChildren();
    lista.toggleAttribute("data-menu", !alTerminar);
    if (alTerminar) {
      lista.textContent = `${paso + 1} / ${cola.length}    ·    Enter   Continuar`;
      lista.parentElement.scrollTop = 0;
      return;
    }
    let n = 0;
    opciones.forEach(([q, , color, mas, importante], i) => {
      const o = document.createElement("div");
      if (mas) o.classList.add("mas");
      if (color) o.classList.add(color);
      if (importante) o.classList.add("importante");
      if (i === indice) o.classList.add("sel");
      o.textContent = mas ? q.toLocaleUpperCase("es") : `${++n <= 9 ? n : "·"}　${q}`;
      lista.append(o);
    });
    if (!indice) {
      lista.scrollTop = 0;
      lista.parentElement.scrollTop = 0;
    } else lista.children[indice]?.scrollIntoView({ block: "nearest" });
  }
  function finalizar() {
    opciones = [irse];
  }
  function noticiasTV() {
    if (s.novedades062?.tele && s.vistos.boletin) {
      montar("tv", "CANAL 6 / SIN SEÑAL", "La tele está rota", "Una grieta atraviesa el cristal. El mando no responde.");
      finalizar();
      listar();
      return;
    }
    let [titular, texto] =
      noticias[Math.min(s.emision() - 1, noticias.length - 1)];
    montar(
      "tv",
      s.emision() !== s.dia
        ? "● CANAL 6   /   ARCHIVO   ·   DÍA 3"
        : `● CANAL 6   /   LOCAL   ·   DÍA ${s.dia}`,
      titular,
      texto,
    );
    tv = true;
    titulo = $("who").textContent;
    const boletin = s.emision() === 3;
    secuencia(boletin ? [...banco.boletin, ...noticias062] : frases("presentador",texto), () => {
      if (boletin) {
        completar("boletin");
        guardar();
      }
      finalizar();
    });
  }
  function preparar(id, porche, refrescar = false) {
    // encuentro cuenta visitas. Consultar solo las opciones no es otra visita.
    const vista = refrescar
      ? Object.assign(Object.create(s), { veces: { ...s.veces } })
      : s;
    return (
      planConfrontacion09(s, id, porche) ??
      plan06(s, id, porche, null) ??
      plan06(s, id, porche, encuentro(vista, id, porche))
    );
  }
  function visita(id, porche = false) {
    if (id === "hellmari") {
      if (!porche || s.visita !== id || !s.pendientePuerta082()) return;
      tv = false; fuera = true; voz = null; musica08 = tema08 = null;
      montar("porche mari082", "Mirilla   /   Noche " + s.dia, "Mari?", "");
      $("portrait").src = window.recortes.hellmari081;
      $("options").replaceChildren();
      $("options").hidden = true;
      esperaOscura = 3;
      sound.tema(null);
      sound.ambienteHellmari082?.(true);
      return;
    }
    if (!porche && !s.apto(id)) return;
    iniciar(preparar(id, porche), id, porche);
  }
  function iniciar(plan, id = voz, porche = fuera) {
    id = plan.id ?? id;
    porche = plan.porche ?? porche;
    if (voz && !fuera && (porche || voz !== id)) modelos.habla(voz, false);
    if (fuera && !porche) {
      modelos.salida();
      $("portrait").removeAttribute("src");
    }
    tv = false;
    voz = id;
    fuera = porche;
    musica08=tema08=plan.musica ?? (id==='viego'?'viego':null);
    if (porche) retrato();
    else modelos.habla(id, true);
    montar(
      porche ? "porche" : "casa",
      porche ? "Mirilla   /   Noche " + s.dia : "En casa   /   Día " + s.dia,
      personas[id].nombre,
      "",
    );
    if (plan.precioOferta) $("channel").textContent += `   ·   Oferta $${plan.precioOferta}`;
    else if (!plan.ocultarPrecioBase && !porche && id === "switchboy" && s.objetos.switch !== "yo")
      $("channel").textContent += `   ·   $${s.dinero} / $${s.precio}`;
    const saludoIsma = id === 'isma' && porche && !s.vistos.perfilIsma063;
    const inicio = saludoIsma ? [{id:'isma',text:entradaIsma063},...frases(id,plan.inicio)] : plan.inicio;
    secuencia(inicio, () => {
      if (saludoIsma) s.vistos.perfilIsma063 = true;
      completar(plan.previo);
      completar(plan.evento);
      if (plan.onInicio) {
        plan.onInicio();
        modelos.place();
      }
      const cambio = plan.previo || plan.evento || plan.onInicio;
      if (cambio || saludoIsma) guardar();
      if (!plan.exclusivo && intercambio(plan.evento)) return;
      menu(cambio && !plan.exclusivo ? preparar(voz, fuera, true) : plan);
    });
  }
  function intercambio(k) {
    if (k !== "oferta" && k !== "examen") return false;
    const carta = k === "oferta",
      obj = carta ? "carta" : "colmillo",
      nombre = carta ? "la carta" : "el colmillo";
    opciones = [
      [
        "Entregar " + nombre,
        () => {
          secuencia(habla(voz, carta ? textos.canje : textos.estudio), () => {
            if (s.entregar(obj)) {
              guardar();
              $("channel").textContent = carta
                ? "Carta entregada  ·  Switch $" + s.precio
                : "Colmillo entregado  ·  En investigación";
            }
            menu(preparar(voz, fuera, true));
          });
        },
      ],
      ["Conservar " + nombre, () => menu(preparar(voz, fuera, true))],
      irse,
    ];
    return true;
  }
  function responder(plan, answer, k, meta, pregunta) {
    if (fuera && !plan.exclusivo)
      retrato(k === "pena" ? "pena" : k === "precio" ? "venta" : undefined, true);
    const respuesta = answer();
    const escena08 = frases(voz, respuesta);
    const participantes = [...new Set(escena08.map(l=>l.id).filter(id=>s.apto(id)&&!['yo','protagonista','relato'].includes(id)))];
    if (!fuera && participantes.length>1 && social08?.iniciar({k,participantes,lineas:escena08})) $("talk").className='casa social08';
    const rep = s.veces.puyas063 ?? 0;
    const replica = voz === 'isma' && pregunta && k !== 'bano07' && !k?.startsWith('obra07:') && (!meta.mas || respuesta?.length);
    const palabras = !replica ? respuesta : [
      {id:'isma',text:rimaIsma(pregunta)},
      ...(rep % 2 === 0 ? [{id:'isma',text:puyasIsma063[(rep/2)%puyasIsma063.length]}] : []),
      ...frases('isma',respuesta),
      ...(rep % 3 === 0 ? [{id:'isma',text:egoIsma063[(rep/3)%egoIsma063.length]}] : []),
    ];
    secuencia(palabras, () => {
      social08?.cerrar();
      if ($( "talk").className==='casa social08') $("talk").className='casa';
      musica08=tema08;
      if (voz==='viego' && !fuera) modelos.habla(voz,true);
      if (!fuera && !plan.exclusivo) registrarCharla08(s,voz,k,meta,frases(voz,respuesta));
      if (replica) s.veces.puyas063 = rep + 1;
      if (!plan.exclusivo && k === "comprar" && s.comprar())
        $("channel").textContent = "Nintendo Switch recibida  ·  $" + s.dinero;
      completar(k);
      if (meta.fin) {
        meta.fin();
        modelos.place();
      }
      guardar();
      if (meta.seguir) return iniciar(meta.seguir());
      if (meta.salir) return cerrar();
      if (!plan.exclusivo) {
        if (k === "partir") {
          opciones = [
            [
              "Irse",
              () => {
                s.salir();
                modelos.place();
                cerrar();
              },
            ],
          ];
          return;
        }
        if (intercambio(k)) return;
      }
      menu(preparar(voz, fuera, true));
      if (meta.aviso) aviso.textContent = meta.aviso;
    });
  }
  function menu(plan) {
    const id = voz,
      porche = fuera;
    opciones = [];
    indice = 0;
    aviso.textContent = plan.aviso || "";
    const temas = [], importantes = [];
    for (const [q, answer, key, meta = {}] of plan.opciones) {
      const mas = meta.mas ?? /^Cuéntame (algo )?más/i.test(q);
      const k =
        (typeof key === "function" ? key() : key) ??
        (meta.salir ? null : `tema:${id}:${porche ? "puerta" : "casa"}:${q}`);
      if (
        !plan.exclusivo &&
        id === "switchboy" &&
        !mas &&
        /^S\d+$/.test(k) &&
        s.vistos[k]
      )
        continue;
      const aportacion = k?.startsWith("pago:");
      const importante = meta.importante ?? ["partir", "comprar", "oferta", "examen", "origenDoble", "bosqueDoble", "colmilloDoble"].includes(k);
      const color = aportacion ? "verde" : importante ? "amarillo" :
        meta.color ?? (meta.salir ? null : s.vistos[k] ? "gris" : "naranja");
      const item = [q, () => responder(plan, answer, k, meta, q), color, mas, importante];
      if (mas) temas.push(item);
      else if (importante) importantes.push(item);
      else opciones.push(item);
    }
    if (temas.length && temas.every(o => o[2] === "gris") && !plan.aviso)
      aviso.textContent = "Has escuchado todas las conversaciones nuevas disponibles.";
    opciones.unshift(...temas, ...importantes);
    if (porche && fotoPuerta07 && s.investigacion07?.camara && !s.decisiva()) {
      opciones.push(["Fotografiar al visitante",()=>{
        const resultado=fotoPuerta07(id,$("portrait").src);
        if (!resultado) return;
        if (resultado.lineas?.length) {
          secuencia(resultado.lineas,()=>{
            if (resultado.irse) { s.resolver(false); modelos.place(); return cerrar(); }
            menu(plan); aviso.textContent=resultado.aviso||"";
          });
        } else aviso.textContent=resultado.aviso||"";
      },"amarillo",false,true]);
    }
    if (plan.exclusivo) return;
    if (!porche && id === "isma" && s.levy09.ventana) opciones.unshift([
      "Reparar la ventana del salón · $60", () => {
        if (!s.repararVentanaLevy09()) { aviso.textContent="Hacen falta $60 y que Isma pueda hacer el trabajo."; return; }
        guardar();
        secuencia([{id:"isma",text:"Cristal nuevo, marco ajustado. A partir de ahora, las visitas por la puerta."}],()=>menu(plan));
      },"amarillo",false,true]);
    if (!porche && s.apto("levy") && id!=="levy" && !s.vistos[`elogioLevy09:${id}`]) opciones.push([
      "¿Qué te parece Levy?",()=>{
        s.vistos[`elogioLevy09:${id}`]=true;
        guardar();
        secuencia([{id,text:elogiosLevy09[id] ?? "Levy tiene una cabeza increíble. Y cuando toca ponerse serio, escucha de verdad."}],()=>menu(plan));
      },"naranja",false,false]);
    if (personas[id].breve) {
      opciones = [
        [
          "Irse",
          () => {
            s.resolver(false);
            modelos.place();
            cerrar();
          },
        ],
      ];
      return;
    }
    if (porche && id === "gojo") {
      if (s.decisiva()) {
        opciones = [];
        for (const target of s.casa) {
          const name = personas[target].nombre;
          opciones.push([
            "Eliminar a " + name,
            () => {
              if (!s.decidir(target)) return;
              guardar();
              modelos.place();
              $("talk").className = "sentencia";
              $("channel").textContent = "Noche " + s.dia;
              secuencia(
                [
                  { id: "relato", text: "Cierras la puerta y apagas la luz." },
                  {
                    id: "relato",
                    text: `Cuando vuelve la luz, ${name} ya no respira.`,
                  },
                  {
                    id: "gojo",
                    text: "Ya está hecho. Ahora te toca vivir con ello.",
                  },
                ],
                finalizar,
              );
            },
          ]);
        }
      } else {
        opciones.push([
          "Irse",
          () => {
            s.resolver(false);
            modelos.place();
            cerrar();
          },
        ]);
      }

      return;
    }
    if (porche)
      for (let aceptar of [true, false])
        opciones.push([
          aceptar ? "Dejar entrar" : "Negar la entrada",
          () => {
            if (id === "juan" && s.salida && aceptar) {
              $("talk").className = "tv";

              return secuencia(
                [
                  {
                    id: "relato",
                    text: "Cierras con llave y le ayudas a sentarse. La manga está empapada.",
                  },
                  {
                    id: "relato",
                    text: "Le limpias el brazo y lo vendas. Por fin deja de temblar.",
                  },
                  ...banco.ataque,
                  ...habla("juan", textos.colmillo),
                ],
                () => {
                  completar("regreso");
                  s.resolver(true);
                  s.vistos.ataque = true;
                  $("channel").textContent = "◥  Colmillo extraño recibido";
                  guardar();
                  finalizar();
                  modelos.place();
                },
              );
            }
            s.resolver(aceptar);
            modelos.place();
            cerrar();
          },
        ]);
    opciones.push(irse);
  }
  function telefono() {
    if (llamada07?.()) return;
    tv = false;
    voz = null;
    const herramientas = s.estadoHerramientasObra07();
    const disponible = herramientas === "disponibles";
    const cafe = s.cafe08;
    montar(
      "tv",
      "TELÉFONO   /   TIENDA COMARCAL",
      "Reparto a domicilio",
      `Saldo: $${s.dinero}    ·    Nevera: ${s.latas.length} cervezas    ·    Munición: ${s.municion}\n\n6 cervezas · $2    /    2 balas · $12${disponible ? `\nHerramientas de construcción · $${precioHerramientas07}` : ""}\nEntrega al despertar.${s.pedido ? " Cerveza en camino." : ""}${s.pedidoMunicion ? " Munición en camino." : ""}${herramientas === 'pedido' ? " Herramientas en camino." : herramientas === 'recibidas' ? " Herramientas recibidas: llévaselas a Isma." : ""}`,
    );
    if (cafe?.financiada) {
      $("line").textContent+=`\nCapuchinos: ${s.capuchinos.length} · Pack de ${packCafe08.unidades} por $${packCafe08.precio}.${cafe.pedido?' Pedido en camino.':''}`;
      if (!cafe.pedido && s.dinero>=packCafe08.precio) opciones.push(['Pedir 3 capuchinos por $5',()=>{
        if(s.pedirCafe08()) guardar(); telefono();
      }]);
    }
    if (!s.pedido && s.dinero >= 2)
      opciones.push([
        "Pedir 6 cervezas por $2",
        () => {
          if (s.pedir()) guardar();
          telefono();
        },
      ]);
    if (!s.pedidoMunicion && s.dinero >= 12)
      opciones.push(["Pedir 2 balas por $12", () => {
        if (s.pedirMunicion()) guardar();
        telefono();
      }]);
    if (disponible && s.dinero >= precioHerramientas07)
      opciones.push([`Herramientas de construcción por $${precioHerramientas07}`, () => {
        if (s.pedirHerramientasObra07()) guardar();
        telefono();
      }]);
    opciones.push(irse);
    listar();
  }
  function inventario() {
    tv = false;
    voz = null;
    const fichas = Object.entries(objetos)
      .filter(([k]) => s.objetos[k] === "yo")
      .map(
        ([k, [icon, nombre, desc, dest]]) =>
          `${icon}  ${nombre}\n${desc}${dest && k !== "carta" ? "  → " + personas[dest].nombre : ""}`,
      );
    montar(
      "tv",
      "INVENTARIO    /    $" + s.dinero,
      "Objetos personales",
      (fichas.join("\n\n") || "No llevas objetos.") +
        `\n\nMunición: ${s.municion}${s.revolver ? " · Revólver" : ""}${s.pedidoMunicion ? " · Pedido en camino" : ""}` +
        (s.preparativosObra07() ? "\n\nCapítulo 2: la ampliación está en preparativos. La segunda planta aún no es accesible." :
          s.apto("isma") && s.misionObra07()?.fase === "pendiente" ? `\n\nEncargo de Isma: ${s.misionObra07().instruccion}.` : "") +
        ({pedido:"\nHerramientas de construcción en camino.",recibidas:"\nHerramientas de construcción listas para entregar a Isma."}[s.estadoHerramientasObra07()] || "") +
        (s.pedido ? "\n\nPedido en camino · 6 cervezas" : "") +
        (s.objetos.colmillo === "pablo"
          ? "\nPablo está examinando el colmillo."
          : "") +
        (s.descuento && s.objetos.switch !== "yo"
          ? "\nCarta entregada · Switch $" + s.precio
          : "") + inventarioInvestigacion07(s),
    );
    opciones = s.tieneCamara07() && galeria07 ? [["Revisar fotografías",galeria07,"amarillo",false,true],irse] : [irse];
    listar();
  }
  return {
    telefono,
    inventario,
    panel07,
    escena07,
    fotoPuerta07(fn) { fotoPuerta07=fn; },
    llamada07(fn) { llamada07=fn; },
    galeria07(fn) { galeria07=fn; },
    social08(adaptador) { social08=adaptador; },
    get musica08() { return musica08; },
    cerrar,
    escuchar() {
      const escena = espontanea(s);
      if (!escena) return false;
      tv = false;
      fuera = false;
      voz = escena.participantes[0];
      const puesta=social08?.iniciar(escena);
      musica08=tema08=escena.musica ?? null;
      montar(puesta?'casa social08':'casa', "En casa   /   Conversación cercana", "", "");
      secuencia(escena.lineas, () => {
        social08?.cerrar();
        if ($("talk").className==='casa social08') $("talk").className='casa';
        musica08=tema08=null;
        completar(escena.k);
        guardar();
        finalizar();
      });
      return true;
    },
    get pendiente() {
      return !!alTerminar;
    },
    get voz() {
      return voz;
    },
    mensaje063(id, texto) {
      tv = fuera = false;
      voz = id;
      montar("casa", "En casa / Noche " + s.dia, personas[id].nombre, "");
      secuencia([{id,text:texto}], finalizar);
    },
    noticiasTV,
    dialogo09,
    visita,
    get abierta() {
      return !$("talk").hidden;
    },
    tick(dt) {
      if (esperaOscura === null) return;
      esperaOscura -= dt;
      if (esperaOscura > 1e-8) return;
      esperaOscura = null;
      $("options").hidden = false;
      opciones = [["Irse", () => {
        if (!s.resolverVisitante07()) return;
        cerrar();
        sound.ambienteHellmari082?.(false);
        sound.tema(null);
        const frase = "creo que estoy alucinando, necesito descansar";
        avisoTemporal?.(frase);
        sound.speak(frase, "protagonista", "082:protagonista:alucinando");
      }]];
      listar();
    },
    key(k) {
      if (k === "PageDown" || k === "PageUp") {
        const line = $("line");
        line.scrollTop += (k === "PageDown" ? 1 : -1) * line.clientHeight * 0.8;
        return;
      }
      const enter = k === "Enter" || k === "NumpadEnter";
      if (alTerminar) {
        if (enter) {
          paso++;
          avanzar();
        }
        return;
      }
      if (enter) return opciones[indice]?.[1]();
      if (!opciones.length) return;
      if (k === "ArrowDown" || k === "ArrowUp") {
        indice =
          (indice + (k === "ArrowDown" ? 1 : -1) + opciones.length) %
          opciones.length;
      } else {
        const numero = k.match(/^(?:Digit|Numpad)([1-9])$/);
        if (!numero) return;
        const i = opciones.findIndex((op,i) => !op[3] && opciones.slice(0,i+1).filter(o=>!o[3]).length === Number(numero[1]));
        if (!opciones[i]) return;
        indice = i;
      }
      listar();
    },
  };
}
