import { gagTV } from "./historia062.js";
import { banco06 as b06 } from "./banco06.js";
import {
  recuerdos,
  visitas,
  evasivas,
  historias,
  habla,
} from "./investigacion.js";
import { duelo } from "./duelo.js";
import { escenas, extras, textos } from "./extra.js";
import { sociales as pistas } from "./sociales.js";
import { antecedentesSocial08, candidatosSocial08, participanteSocial08, prioridadSocial08, resolverSocial08, tonoDuelo08 } from "./social08.mjs";
const sociales = {
  ...escenas,
  GP15: pistas.GP13,
  GP14: pistas.GP14,
  MI07: pistas.MI06,
};
import { personas } from "./dialogos.js";
import { banco, preguntas, origen } from "./archivo.js";
import { individuales, ultimatum } from "./individuales.js";
const temas = { juan: "J", astolfo: "A", pablo: "P", switchboy: "S" };
const necesita = {
  M03: "juan",
  M06: "pablo",
  M07: "gabri",
  M08: "switchboy",
  M09: "isma",
  M14: "juan",
  M19: "pablo",
  I07: "juan",
  I08: "astolfo",
  I09: "pablo",
  I10: "gabri",
  I14: "maxim",
  I18: "pablo",
  I19: "switchboy",
  G08: "pablo",
  G11: "pablo",
  G13: "maxim",
  G14: "isma",
  G17: "pablo",
  G19: "juan",
  G23: "switchboy",
  S13: "gabri",
  S14: "pablo",
  S15: "maxim",
  S19: "juan",
  S20: "isma",
  J102: "maxim",
  J103: "isma",
  J104: "gabri",
  J105: "switchboy",
  J107: "astolfo",
  A101: "maxim",
  A102: "pablo",
  A103: "gabri",
  A104: "switchboy",
  A105: "isma",
  A106: "juan",
  P101: "isma",
  P102: "maxim",
  P103: "isma",
  P104: "switchboy",
  P108: "gabri",
  P109: "isma",
  GO01: "switchboy",
  GO02: "maxim",
  GO06: "maxim",
};
const requisito = {
  S04: "gabri",
  A02: "juan",
  A05: "juan",
  A11: "juan",
  P12: "juan",
  P13: "gabri",
  P15: "juan",
  P17: "gabri",
  P20: "juan",
  P22: "astolfo",
  P23: "switchboy",
  P24: "gabri",
  P27: "juan",
  S12: "juan",
};
export const relatos = Object.entries(banco)
  .filter(([k]) => /^[A-Z]+[0-9]{2}$/.test(k))
  .map(([k, lineas]) => {
    const grupo = k.slice(0, -2),
      participantes = [...new Set(lineas.map((l) => l.id))];
    const ataque = /^(J2[0-5]|JA4[1-4]|P27)$/.test(k),
      vigilia = /^A(13|17|18|2[1245])$/.test(k),
      noticia = /^(A(09|10|16|19|20|23)|JA(35|36|47|48)|J10|P25)$/.test(k);
    return {
      k,
      grupo,
      participantes,
      lineas,
      dia: vigilia ? 5 : noticia || grupo === "JA" ? 3 : 1,
      ataque,
      vigilia,
      noticia,
      requiere: requisito[k],
      lugar: k === "P08" ? "pasillo" : null,
    };
  });
export function disponibles(s, grupo) {
  return relatos.filter(
    (r) =>
      r.grupo === grupo &&
      !(
        s.objetos.switch === "yo" &&
        ["P23", "S01", "S02", "S10", "S13"].includes(r.k)
      ) &&
      !(s.naturaleza.pablo === "impostor" && ["P26", "P03"].includes(r.k)) &&
      s.dia >= r.dia &&
      r.participantes.every((i) => s.apto(i)) &&
      (!r.requiere || s.apto(r.requiere)) &&
      (!r.ataque || s.regreso) &&
      (!r.vigilia || s.vistos.vigilia) &&
      (!r.noticia || s.vistos.boletin) &&
      (!r.lugar || s.postura("pablo") === r.lugar) &&
      (r.k !== "P10" || s.ultimoPablo) &&
      (r.k !== "P24" || s.postura("gabri") === "bano"),
  );
}
export function siguiente(s, grupo) {
  const a = disponibles(s, grupo);
  return a.find((r) => !s.vistos[r.k]) ?? a[(s.veces[grupo] || 0) % a.length];
}

export function investigar(s, id, opciones, fuera = false) {
  const add = (q, texto, k) => opciones.push([q, () => habla(id, texto), k]);
  const impostor = s.naturaleza[id] === "impostor";
  if (fuera)
    visitas[id]
      .slice(1, 3)
      .forEach(([q, t], i) => add(q, t, `puerta:${id}:${i}`));
  if (!fuera && visitas[id]) {
    const k = { cocina: "I02", tabique: "I05", muro: "M01", silla: "M15" }[
      s.postura(id)
    ];
    if (k)
      add("¿Qué te parece este sitio?", individuales[id][k], `v5:${id}:${k}`);
  }
  if (id === "maxim") {
    const confia = !fuera && s.dia - s.llegada.maxim >= 3;
    add(
      origen[0],
      confia ? historias.rusia : visitas.maxim[3][1],
      confia ? "maxim0" : "maximReserva",
    );
    return;
  }
  if (id === "isma" && !fuera) {
    add("¿Qué pasó en el baño de la obra?", historias.obra, "obra");
    add("¿Trabajabas con amigos?", historias.amigos, "amigos");
    add("¿Juegas al LoL?", historias.lol, "lol");
  }
  if (!s.vistos.boletin && id !== "isma") return;
  if (evasivas[id]) {
    evasivas[id].forEach(([q, t], i) => {
      const texto = impostor ? t : recuerdos[id][i];
      const clave = i === 0 || id === "isma" ? id + i : `pista:${id}:${i}`;
      if (texto) add(q, texto, clave);
      else opciones.push([q, () => banco[id + 0], clave]);
    });
    if (id === "gabri")
      add("¿En qué consistía tu trabajo?", historias.trabajo, "trabajo");
  }
  if (id === "isma") return;
  origen.forEach((q, i) => {
    if (i === 0 && evasivas[id]) return;
    if (i === 2 && impostor && evasivas[id]) {
      add(q, evasivas[id][id === "gabri" ? 2 : 1][1], id + i);
    } else if (banco[id + i]) opciones.push([q, () => banco[id + i], id + i]);
  });
}
export function nuevos(s, id) {
  const pref = {
    isma: "I",
    maxim: s.vino ? "MC" : "M",
    pablo: "P",
    astolfo: "A",
    juan: "J",
    gabri: "G",
    switchboy: "S",
  }[id];
  const data =
    id === "gojo"
      ? individuales.gojo
      : Object.fromEntries(
          Object.entries(extras).filter(([k]) => k.replace(/\d/g, "") === pref),
        );
  return Object.entries(data)
    .filter(([k, t]) => {
      if (
        Object.keys(s.naturaleza).some(
          (i) =>
            i !== id &&
            i !== "gojo" &&
            t.toLowerCase().includes(i) &&
            !s.apto(i),
        )
      )
        return false;
      if (
        s.objetos.switch === "yo" &&
        [
          "I19",
          "M08",
          "G23",
          "S01",
          "S02",
          "S13",
          "S14",
          "S17",
          "S21",
          "S22",
          "S27",
          "J105",
          "A104",
          "P104",
        ].includes(k)
      )
        return false;
      if (["J111", "J112", "P106", "P107", "S26", "A111", "G27"].includes(k))
        return !!s.vino;
      if (["P104", "P105"].includes(k)) return !!s.descuento;
      if (["J114", "P108"].includes(k)) return s.objetos.colmillo === "pablo";
      if (["J101", "J109"].includes(k)) return !!s.regreso;
      return (
        {
          P110: !!s.alcohol,
          G26: !!s.recibido,
          S09: !!s.vistos.S02,
          G15: s.postura(id) === "bano",
          G07: s.postura(id) === "movil",
          G14: s.postura(id) === "movil",
          S06: s.naturaleza.switchboy === "humano",
          G22: s.dia > 3,
          P101: s.postura(id) === "pasillo",
          A108: !!s.vistos.boletin,
          A109: !!s.vistos.boletin,
        }[k] ?? true
      );
    })
    .map(([k, t]) => ({
      k: id === "gojo" ? k : `v51:${id}:${k}`,
      lineas: habla(id, t),
    }));
}
export function individual(s, id) {
  const anteriores = disponibles(s, temas[id]);
  const recientes = nuevos(s, id);
  const a = anteriores.find((r) => !s.vistos[r.k]);
  const b = recientes.find((r) => !s.vistos[r.k]);
  if (a && b) {
    const leidos = [...anteriores, ...recientes].filter(
      (r) => s.vistos[r.k],
    ).length;
    return leidos % 2 ? b : a;
  }
  return (
    a ??
    b ??
    [...anteriores, ...recientes][
      (s.veces[id] || 0) % (anteriores.length + recientes.length)
    ]
  );
}
const parejas = Object.entries(sociales).map(([k, lineas]) => ({
  k,
  lineas,
  participantes: [...new Set(lineas.map((l) => l.id))],
}));
function compatibles(s) {
  const es = (id) => s.naturaleza[id] === "impostor";
  return [...parejas, ...disponibles(s, "JA"), ...disponibles(s, "GP")].filter(
    ({ k, participantes }) => {
      if (!participantes.every((id) => s.apto(id))) return false;
      switch (k) {
        case "JM03":
        case "GM03":
        case "PM03":
        case "MI06":
          return !!s.vino;
        case "PS03":
          return !!s.descuento;
        case "JS01":
        case "PS01":
        case "GS01":
        case "SM01":
        case "SI02":
          return s.objetos.switch !== "yo";
        case "GP05":
          return !es("pablo");
        case "GP13":
          return s.objetos.colmillo === "pablo";
        case "GP15":
          return es("pablo");
        case "MI07":
          return es("isma");
        case "GP14":
          return !es("pablo") && es("gabri");

        case "JI02":
          return !es("isma");
        case "PM01":
          return s.dia - s.llegada.maxim >= 3;
        case "PM02":
          return s.postura("pablo") === "pasillo";
        default:
          return true;
      }
    },
  );
}
const grupos06 = Object.entries(b06).filter(([k]) =>
  /^(MX09[4-9]|MX100|MF\d+|1[67]\.[345]|18\.1|20\.3|23\.3)$/.test(k),
);
for (const [i, start, end] of [
  [1, 0, 4],
  [2, 4, 9],
  [3, 9, 15],
  [4, 15, 20],
  [5, 20, 24],
])
  grupos06.push(["got" + i, b06["14.4"].slice(start, end)]);
const grupos = grupos06.map(([k, lineas]) => ({
  k,
  lineas:
    k === "20.3"
      ? [
          {
            id: "relato",
            text: "Pablo acusa a Gabri de robarle una cerveza. Gabri le pide pruebas.",
          },
          {
            id: "relato",
            text: "Tras discutir sobre horarios, huellas y el color de la lata, Pablo mira su papelera.",
          },
          {
            id: "relato",
            text: "Allí está la lata. Ahora recuerda habérsela bebido él mismo.",
          },
          ...lineas,
        ]
      : lineas,
  participantes: [...new Set(lineas.map((l) => l.id))],
}));
function candidatas(s) {
  const v = s.seis;
  return [
    ...[gagTV(s)].filter(Boolean),
    ...candidatosSocial08(s),
    ...compatibles(s),
    ...grupos.filter(({ k, participantes }) => {
      if (!participantes.every((id) => s.apto(id))) return false;
      if (k === "18.1") return !v.frolop;
      if (k.startsWith("MF") && (!v.frolop || v.frolop >= s.dia)) return false;
      if (["MF05", "MX096", "MX097"].includes(k) && !s.vino) return false;
      if (k === "MF08" && s.precio !== 150) return false;
      if (k.startsWith("got") && !v.gotica) return false;
      if (
        k === "23.3" &&
        (s.postura("juan") !== "fregadero" ||
          !["movil", "obra"].includes(s.postura("gabri")))
      )
        return false;
      if (
        ["MX098", "MX099", "MF08", "got5"].includes(k) &&
        s.objetos.switch === "yo"
      )
        return false;
      return true;
    }),
  ].filter((r) => !s.vistos[r.k] && participanteSocial08(s,r));
}
export function generarSocial(s, rng = Math.random) {
  const v = s.seis;
  antecedentesSocial08(s);
  const pool = candidatas(s);
  const porClave = new Map(pool.map(r=>[r.k,r]));
  const agenda = v.agenda.filter(
    (r) => r.dia === s.dia && porClave.has(r.k),
  );
  const add = (r) => {
    if (r && !agenda.some((i) => i.k === r.k))
      agenda.push({ k: r.k, dia: s.dia, participantes: [...r.participantes] });
  };
  if (v.agendaDia !== s.dia) {
    v.agendaDia = s.dia;
    v.cubiertos = [];
  }
  add(pool.find((r) => r.k === "18.1"));
  add(pool.find((r) => r.k.startsWith("gagTV062:")));
  if (s.social?.dia === s.dia && !s.social.escuchada)
    add(pool.find((r) => r.k === s.social.k));
  const cubiertos = new Set([
    ...v.cubiertos,
    ...agenda.flatMap((r) => r.participantes),
  ]);
  const prioridad = k => prioridadSocial08(k,porClave.get(k));
  if (v.cubiertos.length === 0 && !agenda.some(r=>prioridad(r.k)>0 && prioridad(r.k)<7)) {
    const importante=pool.filter(r=>prioridad(r.k)>0 && prioridad(r.k)<7).sort((a,b)=>prioridad(b.k)-prioridad(a.k))[0];
    if (importante) {
      add(importante);
      importante.participantes.forEach(id=>cubiertos.add(id));
    }
  }
  for (const r of pool.filter(r=>prioridad(r.k)>0).sort((a,b)=>prioridad(b.k)-prioridad(a.k))) {
    if (r.participantes.every(id=>cubiertos.has(id))) continue;
    add(r);
    r.participantes.forEach(id=>cubiertos.add(id));
  }
  for (const id of s.casa) {
    if (cubiertos.has(id)) continue;
    const a = pool.filter((r) => r.participantes.includes(id));
    if (!a.length) continue;
    const recientes = a.filter((r) => r.k.startsWith('social08:') || /^VG/.test(r.k) || grupos.some((g) => g.k === r.k));
    const elecciones = recientes.length && rng() < 0.66 ? recientes : a;
    const r = elecciones[Math.min(elecciones.length-1,Math.floor(rng() * elecciones.length))];
    add(r);
    r.participantes.forEach((i) => cubiertos.add(i));
  }
  agenda.sort((a, b) => prioridad(b.k) - prioridad(a.k));
  v.agenda = agenda;
  s.diaSocial = s.dia;
  s.social = agenda[0] ?? null;
}
export function socialesHoy(s) {
  const pool = candidatas(s);
  return s.seis.agenda
    .map((a) => pool.find((r) => r.k === a.k))
    .filter(Boolean);
}
export function espontanea(s) {
  return socialesHoy(s)[0];
}
export function completarSocial(s, k) {
  let v = s.seis;
  const r = v.agenda.find((r) => r.k === k);
  if (!r) {
    if (k === 'torcido' || k === 'cafe08:historia') resolverSocial08(s,k);
    return;
  }
  resolverSocial08(s,k);
  if (k === "18.1") v.frolop = s.dia;
  if (k.startsWith("gagTV062:")) {
    const n=s.novedades062, quien=r.participantes[0];
    n.chistes[quien]=(n.chistes[quien] ?? 0)+1;
    n.bromas++;
  }
  v.cubiertos = [...new Set([...(v.cubiertos || []), ...r.participantes])];
  v.agenda = v.agenda.filter((r) => r.k !== k);
  s.social = v.agenda[0] ?? null;
}
export function ampliar(s, id, opciones) {
  const add = (q, k) => opciones.push([q, () => banco[k], k]);
  for (const escena of socialesHoy(s))
    if (escena.participantes.includes(id))
      opciones.push([
        "Escuchar a " +
          escena.participantes.map((i) => personas[i].nombre).join(" y "),
        () => escena.lineas,
        escena.k,
      ]);
  if (id === "juan" && s.dia >= 4 && !s.salida)
    add("¿Qué tienes pensado hacer?", "partir");
  if (id === "astolfo" && s.vistos.vigilia)
    for (let k of ["q372", "q382", "q390", "q398"]) add(preguntas[k], k);
  if (id === "switchboy") {
    for (let { k } of disponibles(s, "S")) add(preguntas[k], k);
  }
  investigar(s, id, opciones);
  if (s.vistos.boletin) {
    if (id === "astolfo") add("¿Dónde ocurrió esa guerra?", "guerra");
  }
  const relato = individual(s, id);
  if (relato)
    opciones.push([
      "Cuéntame algo más.",
      () => individual(s, id).lineas,
      () => individual(s, id).k,
    ]);
  return relato;
}
export function advertencia(s) {
  const ast = s.apto("astolfo"),
    etapa = s.decisiva() ? 7 : s.dia >= 6 ? 6 : 3;
  if (etapa === 7) return { inicio: habla("gojo", ultimatum), opciones: [] };
  const comentarios = [
    "¿Qué sientes aquí?",
    "¿Y la energía negativa?",
    "¿Qué sabe el impostor?",
    "¿Y el infinito?",
    "¿En quién puedo confiar?",
    "¿Y Maxim?",
    "Tengo miedo.",
    "¿Quién es el más fuerte?",
  ];
  const claves =
    etapa === 3
      ? ast
        ? ["q304", "q310", "q316", "q326"]
        : ["q316", "q326"]
      : ["q426", "q434"];
  return {
    inicio: banco[(ast ? "aviso" : "fuera") + etapa],
    opciones: [
      ...claves.map((k) => [preguntas[k], () => banco[k], k]),
      ...nuevos(s, "gojo").map(({ k, lineas }) => [
        comentarios[Number(k.slice(2)) - 1],
        () => lineas,
        k,
      ]),
    ],
  };
}
export function reaccion(s, id) {
  const disponible = (m) => m.causa !== "persecucion" || s.dia > m.dia;
  const muerte =
    s.muertes.find(
      (m) =>
        disponible(m) &&
        m.id !== id &&
        (!m.testigos || m.testigos.includes(id)) &&
        !s.vistos[`duelo:${m.dia}:${m.id}:${id}`],
    ) ?? s.bolsa;
  if (
    !muerte ||
    !disponible(muerte) ||
    s.dia < muerte.dia ||
    id === muerte.id ||
    !s.apto(id) ||
    (muerte.testigos
      ? !muerte.testigos.includes(id)
      : s.llegada[id] > muerte.dia)
  )
    return;
  const evento = `duelo:${muerte.dia}:${muerte.id}:${id}`;
  if (s.vistos[evento]) return;
  const frases = duelo[id];
  if (!frases) return;
  const extrana =
    s.naturaleza[id] === "impostor" &&
    (id !== "astolfo" || muerte.dia % 3 === 1);
  const texto =
    (extrana && frases.impostor) || frases[muerte.id] || frases.general;
  const inicio = habla(
    id,
    (muerte.causa === "alcohol" &&
      muerte.id === "juan" &&
      textos["fatal" + id]) ||
      texto,
  );
  if (muerte.causa === "alcohol")
    inicio.unshift({
      id: "relato",
      text: `${personas[muerte.id].nombre} murió por intoxicación.`,
    });
  if (muerte.causa === "persecucion")
    inicio.unshift({ id, text: `Lo de anoche con ${personas[muerte.id].nombre}… No se me va de la cabeza.` });
  if (s.decision === muerte.id)
    inicio.unshift({
      id: "relato",
      text: `${s.dia === muerte.dia + 1 ? "Anoche elegiste" : "Elegiste"} eliminar a ${personas[muerte.id].nombre}.`,
    });
  const tono = tonoDuelo08(s,id,muerte.id);
  if (tono) inicio.push({id,text:tono,literal:true});
  return { evento, inicio };
}
