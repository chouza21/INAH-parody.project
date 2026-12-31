const S = "switchboy";
const especiales = [
  "doble",
  "yorick",
  "inspector",
  "repartidor",
  "vendedor",
  "persona",
];
export const temporal = (id) => especiales.includes(id);
export function extension(prev) {
  return {
    seis: {
      entregados: [],
      pedidos: 0,
      agenda: [],
      eventos: [],
      cubiertos: [],
      hechos: {},
      ...prev?.seis,
    },
    cuerpos() {
      return [...new Set(this.muertes.map((m) => m.id))].filter(
        (i) =>
          this.estados[i] === "muerto" && !this.seis.entregados.includes(i),
      );
    },
    invocar() {
      let v = this.seis;
      if (
        !this.noche ||
        this.estados.astolfo !== "muerto" ||
        v.cita ||
        !this.cuerpos().length
      )
        return false;
      v.cita = this.dia + 1;
      return true;
    },
    vender(id) {
      if (this.visita !== "yorick" || !this.cuerpos().includes(id))
        return false;
      this.seis.entregados.push(id);
      this.dinero += 50;
      this.seis.venta = this.dia;
      return true;
    },
    dolar() {
      let v = this.seis;
      if (this.visita !== "monoco" || v.dolar || this.dinero < 1) return false;
      this.dinero--;
      v.dolar = this.dia;
      v.envio = this.dia + 1;
      return true;
    },
    regalo() {
      let v = this.seis;
      if (this.visita !== "monoco" || !v.envio || this.dia < v.envio)
        return false;
      v.envio = 0;
      v.entrega = this.dia;
      let n = Math.max(-1, ...this.latas);
      for (let i = 0; i < 6; i++) this.latas.push(++n);
      return true;
    },
    debeSalir() {
      return (
        this.apto(S) &&
        this.precio === 150 &&
        this.objetos.switch !== "yo" &&
        !this.seis.viaje
      );
    },
    expedicion(id) {
      if (
        !this.apto(id) ||
        !(id === S ? this.debeSalir() : id === "gabri" && !this.seis.trabajo)
      )
        return false;
      this.seis[id === S ? "viaje" : "trabajo"] = this.dia;
      if (id === S) this.vistos.rebaja = true;
      this.retirar(id, "ausente");
      if (this.noche) {
        this.pendientes.unshift(id);
        this.atendida = false;
        this.siguiente = this.tiempo + 3;
      }
      return true;
    },
  };
}
export function noche06(s, lista, rng) {
  const v = s.seis,
    cola = [];
  if (v.viaje && !v.ritual && s.estados[S] === "ausente") cola.push(S);
  if (
    (v.cita && s.dia >= v.cita) ||
    (v.yorick && s.cuerpos().some((i) => !v.ofrecidos?.includes(i)))
  )
    cola.push("yorick");
  if (v.envio && s.dia >= v.envio) {
    cola.push("monoco");
    v.mono = "regalo";
  } else v.mono = null;
  if (v.trabajo && !v.despido && s.estados.gabri === "ausente")
    cola.push("gabri");
  if (s.dia >= 4) {
    if (
      !v.doble &&
      s.apto("juan") &&
      s.regreso &&
      s.dia > s.regreso &&
      rng() < 0.28
    )
      cola.push("doble");
    if (v.campeonDia === s.dia && !v.mono && rng() < 0.6) {
      v.mono = "aura";
      cola.push("monoco");
    }
    if (!v.mono && lista.includes("monoco")) {
      let r = rng();
      v.mono = !v.dolar && r < 0.4 ? "dolar" : r < 0.62 ? "juan" : "frase";
      v.frase = Math.floor(rng() * 14);
    }
    const candidatos = ["persona"];
    if (s.apto("isma") || s.apto("gabri")) candidatos.push("inspector");
    if (s.apto(S)) candidatos.push("vendedor");
    if (v.pedidos >= 3 && s.pedido) candidatos.push("repartidor");
    const pool = candidatos.filter((i) => !v.hechos[i]);
    if (pool.length && rng() < 0.34)
      lista.push(pool[Math.floor(rng() * pool.length)]);
    if (
      s.vino &&
      s.apto("maxim") &&
      !v.calva &&
      !lista.includes("gojo") &&
      !s.casa.includes("astolfo") &&
      rng() < 0.2
    ) {
      lista.push("gojo");
      v.energia = s.dia;
    }
  }
  return [...new Set([...cola, ...lista])];
}
export function volver(s, id) {
  const v = s.seis;
  if (id === S && v.viaje && !v.ritual) {
    v.ritual = s.dia;
    return true;
  }
  if (id === "gabri" && v.trabajo && !v.despido) {
    v.despido = s.dia;
    return true;
  }
  return false;
}
export function amanecer(s, rng) {
  const v = s.seis;
  if (v.dia === s.dia || s.noche) return;
  v.dia = s.dia;
  v.sofa = null;
  v.eventos = [];
  const apt = (...ids) => ids.every((i) => s.apto(i));
  if (
    !v.tvTirada &&
    !s.debeSalir() &&
    !s.cuerpos().some(id=>s.muertes.some(m=>m.id===id && ['butaca','secundario'].includes(m.pos))) &&
    s.estados.astolfo === "muerto" &&
    s.muertes.some((m) => m.id === "astolfo" && m.dia < s.dia) &&
    apt(S)
  ) {
    const testigos = ["juan", "isma", "maxim"].filter(
      (i) =>
        apt(i) &&
        ["sofa", "compartido", "tercero", "calvo"].includes(s.postura(i)),
    );
    if (testigos.length) {
      v.tvTirada = s.dia;
      if (rng() < 0.3) {
        v.tv = s.dia;
        v.testigos = testigos;
        v.visitasTv = s.veces[S] || 0;
      }
    }
  }
  if (s.dia < 4) return;
  const proponer = (k, p, ...ids) => {
    if (!v.hechos[k] && apt(...ids) && rng() < p) {
      v.eventos.push(k);
      return true;
    }
    return false;
  };
  if (proponer("trabajo", 0.14, "gabri")) v.obra = s.dia;
  else proponer("cobertura", 0.17, "gabri");
  if (
    s.dia !== v.tv &&
    !s.debeSalir() &&
    s.vino !== s.dia &&
    !v.eventos.includes("trabajo")
  ) {
    if (proponer("aura", 0.17, "pablo") && ![S, "maxim"].some((i) => apt(i)))
      v.eventos.pop();
    if (
      !v.eventos.includes("aura") &&
      !proponer("sofa", 0.16, "juan", "isma", S, "maxim") &&
      proponer("intercambio", 0.12, "gabri", "pablo")
    ) {
      v.intercambio = s.dia;
      v.hechos.intercambio = true;
    }
  }
  if (
    !v.eventos.some((k) => ["sofa", "aura", "intercambio"].includes(k)) &&
    s.estados.juan !== "herido" &&
    proponer("serio", 0.09, "juan")
  )
    v.serio = s.dia;
  else proponer("funeral", 0.15, "juan");
  proponer("reforma", 0.18, "isma");
  proponer("mueble", 0.16, "isma", "gabri");
  proponer("academia", 0.14, "isma");
  proponer("silencio", 0.16, "maxim");
  if (s.postura("juan") === "fregadero" && s.apto("juan")) v.fregadero = true;
}
export function pose06(s, id) {
  let v = s.seis,
    d = s.dia;
  if ((id === "juan" && d === 3) || (id === "maxim" && d === s.vino)) return;
  if (id === S && v.tv === d) return "secundario";
  if (id === S && v.ritual === d) return "tumbado";
  if (id === "gabri" && v.obra === d && !v.trabajo) return "obra";
  if (v.intercambio === d)
    return { gabri: "mesa", pablo: "movil", switchboy: "aura" }[id];
  if (
    v.eventos.includes("aura") &&
    s.apto("pablo") &&
    ["pablo", "maxim", S].includes(id)
  )
    return "aura";
  if (id === "juan" && v.serio === d) return "responsable";
  if (v.sofa) {
    if (id === v.sofa)
      return {
        juan: "compartido",
        maxim: "calvo",
        isma: "tercero",
        switchboy: "centro",
      }[id];
    return {
      juan: "fregadero",
      maxim: "muro",
      isma: "tabique",
      switchboy: "aura",
    }[id];
  }
  if (
    id === "juan" &&
    s.apto("maxim") &&
    s.postura("maxim") === "calvo" &&
    s.estados.juan !== "herido"
  )
    return "fregadero";
  if (id === S) {
    if (v.ritual === d - 1 || v.tv === d - 1 || d % 6 === 0) return "tumbado";
    if (d % 4 === 0) return "aura";
  }
}
