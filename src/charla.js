import { espontanea } from "./relatos.js";
import { objetos } from "./economia.js";
import { textos } from "./extra.js";
import { habla } from "./investigacion.js";
import { banco } from "./archivo.js";
import { encuentro } from "./encuentros.js";
import { frases } from "./frases.mjs";
import { personas, elegir, noticias } from "./dialogos.js";
import { exterior } from "./figuras.js";
const $ = (id) => document.getElementById(id);
export function charla(s, renderer, guardar, modelos, sound) {
  let opciones = [],
    voz = null,
    fin = 0,
    fuera = false,
    indice = 0,
    mirilla = exterior();
  let cola = [],
    paso = 0,
    titulo = "",
    tv = false;
  let previo = null,
    evento = null,
    terminar = null;
  function desenlace(lineas, accion) {
    terminar = accion;
    opciones = [["Continuar", cerrar]];
    secuencia(lineas);
  }
  function retrato(key) {
    if (voz === "gojo" && s.dia >= 6) key = "serio";
    if (voz === "juan" && s.salida) key = "juanHerido";
    modelos.puerta(voz, key);
    $("portrait").src = mirilla(renderer, voz, key);
  }
  function mostrar() {
    if (evento && paso === cola.length - 1) {
      if (previo) {
        s.completar(previo);
        previo = null;
      }
      const k = evento;
      s.completar(k);
      if (k === s.social?.k) s.social.escuchada = true;
      if (k === "carta")
        $("channel").textContent = "▤  Carta extraña recibida  ·  I para ver";
      if (k.startsWith("pago:")) {
        $("channel").textContent = "Aportación recibida  ·  $" + s.dinero;
        opciones = [["Terminar", cerrar]];
      }
      if (k === "oferta" || k === "examen") {
        const obj = k === "oferta" ? "carta" : "colmillo";
        const nombre = obj === "carta" ? "la carta" : "el colmillo";
        opciones = [
          [
            "Entregar " + nombre,
            () => {
              if (s.entregar(obj)) {
                guardar();
                $("channel").textContent =
                  obj === "carta"
                    ? "Carta entregada  ·  Switch $200"
                    : "Colmillo entregado  ·  En investigación";
                desenlace(
                  habla(voz, obj === "carta" ? textos.canje : textos.estudio),
                  () => {},
                );
              }
            },
          ],
          ["Conservar " + nombre, cerrar],
        ];
      }
      if (k === "regreso") {
        $("channel").textContent = "◥  Colmillo extraño recibido";
        s.resolver(true);
        s.vistos.ataque = true;
        modelos.place();
      }

      const grupo = evento.match(/^([A-Z]+)\d+$/)?.[1];
      if (grupo) s.veces[grupo] = (s.veces[grupo] || 0) + 1;
      evento = null;
      guardar();
    }
    let f = cola[paso];
    $("who").textContent = tv ? titulo : personas[f.id].nombre;
    $("line").textContent = f.text;
    indice = 0;
    sound.speak(f.text, tv ? "presentador" : f.id);
    if (!tv) {
      if (!fuera && f.id === voz) modelos.habla(voz, true, f.expresion);
    }
    listar();
  }
  function secuencia(t) {
    cola = frases(voz, t).map((l) => ({
      ...l,
      text: l.text.startsWith("Inicialmente")
        ? l.text
        : l.text.replace(/250(?= dólares)/g, String(s.precio)),
    }));
    if (s.objetos.switch === "yo")
      cola = cola.map((l) =>
        l.id === "switchboy" &&
        /vender|interesa una Switch|comprarme|te interesa la Switch|te puedo guardar/i.test(
          l.text,
        )
          ? { id: l.id, text: textos.vendida[1] }
          : l,
      );
    paso = 0;
    mostrar();
  }
  function cerrar() {
    cola = [];
    paso = 0;
    $("portrait").removeAttribute("src");
    modelos.salida();
    sound.stopVoice();
    if (voz && !fuera) modelos.habla(voz, false);
    if (terminar) {
      terminar();
      terminar = null;
      modelos.place();
    }
    evento = null;
    voz = null;
    fuera = false;
    fin = 0;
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
    opciones = [];
    indice = 0;
    listar();
  }
  function listar() {
    $("options").replaceChildren();
    $("options").removeAttribute("data-largo");
    if (fin) return;
    if (paso + 1 < cola.length) {
      $("options").textContent =
        `${paso + 1} / ${cola.length}    ·    E   Continuar`;
      return;
    }
    $("options").toggleAttribute("data-largo", opciones.length > 7);
    opciones.forEach(([q], i) => {
      let o = document.createElement("div");
      o.className = indice === i ? "sel" : "";
      o.textContent =
        (!(fuera && s.decisiva()) && i === opciones.length - 1
          ? "E"
          : i < 9
            ? i + 1
            : "·") +
        "　" +
        q;
      $("options").append(o);
    });
    const lista = $("options"),
      actual = lista.children[indice];
    if (!indice) lista.scrollTop = 0;
    else actual?.scrollIntoView({ block: "nearest" });
  }
  function noticiasTV() {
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
    opciones = [["Dejar de mirar", cerrar]];
    evento = s.emision() === 3 ? "boletin" : null;
    secuencia(s.emision() === 3 ? banco.boletin : texto);
    listar();
  }
  function visita(id, porche = false) {
    if (!porche && !s.apto(id)) return;
    tv = false;
    voz = id;
    fuera = porche;
    const p = personas[id],
      plan = encuentro(s, id, porche);
    previo = plan.previo;
    evento = plan.evento ?? null;
    if (porche) retrato();
    else modelos.habla(id, true);
    montar(
      porche ? "porche" : "casa",
      porche ? "Mirilla   /   Noche " + s.dia : "En casa   /   Día " + s.dia,
      p.nombre,
      "",
    );
    if (!porche && id === "switchboy" && s.objetos.switch !== "yo")
      $("channel").textContent += `   ·   $${s.dinero} / $${s.precio}`;
    if (p.breve) {
      fin = 0.5;
      secuencia(plan.inicio);
      return;
    }
    for (let [q, answer, k] of plan.opciones)
      opciones.push([
        q,
        () => {
          if (porche)
            retrato(
              k === "pena" ? "pena" : k === "precio" ? "venta" : undefined,
            );
          if (k === "comprar") {
            if (s.comprar()) {
              guardar();
              $("channel").textContent =
                "Nintendo Switch recibida  ·  $" + s.dinero;
              desenlace(answer(), () => {});
            }
            return;
          }
          if (k === "partir") return desenlace(answer(), () => s.salir());
          evento = typeof k === "function" ? k() : k;
          secuencia(answer());
        },
      ]);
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
              desenlace(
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
                () => {},
              );
            },
          ]);
        }
      } else {
        terminar = () => s.resolver(false);
        opciones.push(["Despedirse de Gojo", cerrar]);
      }
      secuencia(plan.inicio);
      return;
    }
    if (porche)
      for (let aceptar of [true, false])
        opciones.push([
          aceptar ? "Dejar entrar" : "Negar la entrada",
          () => {
            if (id === "juan" && s.salida && aceptar) {
              $("talk").className = "tv";
              evento = "regreso";
              return desenlace(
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
                  modelos.place();
                },
              );
            }
            s.resolver(aceptar);
            modelos.place();
            cerrar();
          },
        ]);
    opciones.push([
      porche ? "Cerrar la mirilla sin decidir" : "Terminar",
      cerrar,
    ]);
    secuencia(plan.inicio);
  }
  function telefono() {
    tv = false;
    voz = null;
    montar(
      "tv",
      "TELÉFONO   /   TIENDA COMARCAL",
      "Reparto a domicilio",
      `Saldo: $${s.dinero}    ·    Nevera: ${s.latas.length} cervezas\n\nPack de 6 cervezas    ·    $2\n${s.pedido ? "Tu pedido llegará mañana." : s.dinero < 2 ? "Saldo insuficiente." : "Entrega mañana al despertar. Un pedido por jornada."}`,
    );
    if (!s.pedido && s.dinero >= 2)
      opciones.push([
        "Pedir 6 cervezas por $2",
        () => {
          if (s.pedir()) guardar();
          telefono();
        },
      ]);
    opciones.push(["Colgar", cerrar]);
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
        (s.pedido ? "\n\nPedido en camino · 6 cervezas" : "") +
        (s.objetos.colmillo === "pablo"
          ? "\nPablo está examinando el colmillo."
          : "") +
        (s.descuento && s.objetos.switch !== "yo"
          ? "\nCarta entregada · Switch $" + s.precio
          : ""),
    );
    opciones = [["Cerrar", cerrar]];
    listar();
  }
  return {
    telefono,
    inventario,
    escuchar() {
      const escena = espontanea(s);
      if (!escena) return false;
      tv = false;
      fuera = false;
      voz = escena.lineas[0].id;
      evento = escena.k;
      previo = null;
      montar("casa", "En casa   /   Conversación cercana", "", "");
      opciones = [["Continuar", cerrar]];
      secuencia(escena.lineas);
      return true;
    },
    get pendiente() {
      return paso + 1 < cola.length;
    },
    get voz() {
      return voz;
    },
    noticiasTV,
    visita,
    get abierta() {
      return !$("talk").hidden;
    },
    tick(dt) {
      if (fin > 0 && !sound.speaking && (fin -= dt) <= 0) {
        if (paso + 1 < cola.length) {
          paso++;
          fin = 0.6;
          mostrar();
          return;
        }
        s.resolver(false);
        cerrar();
      }
    },
    key(k) {
      if (fin) return;
      if (k === "KeyI" && !voz && !tv) return cerrar();
      if (paso + 1 < cola.length) {
        if (["KeyE", "Space", "Enter"].includes(k)) {
          paso++;
          mostrar();
        }
        return;
      }
      if (fuera && s.decisiva() && ["Space", "KeyE"].includes(k)) return;
      if (k === "Space") return cerrar();
      if (k === "KeyE") return cerrar();
      if (k === "ArrowDown" || k === "ArrowUp") {
        indice =
          (indice + (k === "ArrowDown" ? 1 : -1) + opciones.length) %
          opciones.length;
        listar();
        return;
      }
      let i =
        k === "Enter" ? indice : Number(k.replace(/^(Digit|Numpad)/, "")) - 1;
      if (opciones[i]) {
        indice = i;
        listar();
        opciones[i][1]();
      }
    },
  };
}
