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
  let evento = null;
  function retrato(key) {
    modelos.puerta(voz, key);
    $("portrait").src = mirilla(renderer, voz, key);
  }
  function mostrar() {
    if (evento && paso === cola.length - 1) {
      s.vistos[evento] = true;
      evento = null;
      guardar();
    }
    let f = cola[paso];
    $("who").textContent = tv ? titulo : personas[f.id].nombre;
    $("line").textContent = f.text;
    indice = 0;
    if (!tv) {
      sound.speak(f.text, f.id);
      if (!fuera && f.id === voz) modelos.habla(voz, true, f.expresion);
    }
    listar();
  }
  function secuencia(t) {
    cola = frases(voz, t);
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
    if (fin) return;
    if (paso + 1 < cola.length) {
      $("options").textContent =
        `${paso + 1} / ${cola.length}    ·    E   Continuar`;
      return;
    }
    opciones.forEach(([q], i) => {
      let o = document.createElement("div");
      o.className = indice === i ? "sel" : "";
      o.textContent = (i === opciones.length - 1 ? "E" : i + 1) + "　" + q;
      $("options").append(o);
    });
  }
  function noticiasTV() {
    let [titular, texto] = noticias[Math.min(s.dia - 1, noticias.length - 1)];
    montar("tv", `● CANAL 6   /   LOCAL   ·   DÍA ${s.dia}`, titular, texto);
    tv = true;
    titulo = $("who").textContent;
    opciones = [["Dejar de mirar", cerrar]];
    secuencia(texto);
    listar();
  }
  function visita(id, porche = false) {
    tv = false;
    voz = id;
    fuera = porche;
    const p = personas[id],
      plan = encuentro(s, id, porche);
    evento = plan.evento ?? null;
    if (porche) retrato();
    else modelos.habla(id, true);
    montar(
      porche ? "porche" : "casa",
      porche ? "Mirilla   /   Noche " + s.dia : "En casa   /   Día " + s.dia,
      p.nombre,
      "",
    );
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
          evento = k;
          secuencia(answer());
        },
      ]);
    if (porche)
      for (let aceptar of [true, false])
        opciones.push([
          aceptar ? "Dejar entrar" : "Negar la entrada",
          () => {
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
  return {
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
      if (paso + 1 < cola.length) {
        if (["KeyE", "Space", "Enter"].includes(k)) {
          paso++;
          mostrar();
        }
        return;
      }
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
