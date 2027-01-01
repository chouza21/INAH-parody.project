import { banco06 as b } from "./banco06.js";
import { personas } from "./dialogos.js";
import { historias, habla } from "./investigacion.js";
import { despidos07, gabriVuelve07 } from "./social07.mjs";
export const texto = (id, text) => [{ id, text, literal: true }];
export const lineas = (k, a = 0, z) =>
  b[k].slice(a, z).map((l) => ({ ...l, literal: true }));
export const opt = (q, l, k, meta = {}) => [q, () => l, k, meta];
export const salir = (fin, etiqueta = "Irse") =>
  opt(etiqueta, [], null, { fin, salir: true });
export const escena = (id, porche, inicio, opciones) => ({
  id,
  porche,
  inicio,
  opciones,
  exclusivo: true,
});
export const nombre = (id) => personas[id].nombre;
const respuesta = (id, l, fin) => escena(id, false, l, [salir(fin)]);
function gemelo(s) {
  const v = s.seis;
  const cerrar = () => {
    v.doble = "confrontado";
    s.resolver(false);
  };
  if (v.doble === "despedido")
    return respuesta("juan", lineas("10.4", 6), cerrar);
  if (v.doble === "dentro") {
    const o = [
      opt("¿De dónde eres?", lineas("10.4", 0, 3), "origenDoble"),
      opt(
        "¿Qué ocurrió cuando saliste al bosque?",
        lineas("10.4", 3, 6),
        "bosqueDoble",
      ),
      opt(
        "¿Qué ocurrió con el colmillo?",
        [
          ...texto(
            "juan",
            s.objetos.colmillo === "pablo"
              ? "Se lo diste a Pablo para que lo estudiase."
              : "Te lo di al volver. Todavía lo tienes tú.",
          ),
          ...texto("doble", "Eso. Lo del colmillo. Lo que ha dicho él."),
        ],
        "colmilloDoble",
      ),
    ];
    if (o.every((x) => s.vistos[x[2]]))
      o.push(
        opt("Tus respuestas no cuadran. Tú no eres Juan.", [], null, {
          fin: () => {
            v.doble = "despedido";
          },
          seguir: () => gemelo(s),
        }),
      );
    return escena(
      "juan",
      false,
      lineas("10.3").filter((l) => l.id === "doble" || s.apto(l.id)),
      o,
    );
  }
  return escena("doble", true, lineas("10.2", 0, 3), [
    opt("¿Quién eres?", lineas("10.2", 3, 4), "nombreDoble"),
    opt(
      "Ya tengo a un Juan dentro de mi casa.",
      lineas("10.2", 4),
      "otroDoble",
    ),
    opt("Dejar entrar", [], null, {
      fin: () => {
        v.doble = "dentro";
      },
      seguir: () => gemelo(s),
    }),
    salir(() => {
      v.doble = "rechazado";
      s.resolver(false);
    }, "Negar la entrada e irse"),
  ]);
}
function entierro(s) {
  const v = s.seis;
  const cerrar = () => {
    v.yorick ||= s.dia;
    v.cita = 0;
    v.ofrecidos = [...new Set([...v.entregados, ...s.cuerpos()])];
    v.despedida = false;
    s.resolver(false);
  };
  const despues = () => {
    if (!v.yorick && s.apto("juan"))
      return escena(
        "juan",
        false,
        lineas("14.1", 0, 3),
        [true, false].map((si) =>
          opt(
            si ? "Sí, era una gótica culona" : "No, era un enterrador",
            [],
            null,
            {
              fin: () => {
                v.gotica = si;
                v.decisionGotica = s.dia;
              },
              seguir: () =>
                respuesta(
                  "juan",
                  si ? lineas("14.1", 3, 11) : lineas("14.1", 11),
                  cerrar,
                ),
            },
          ),
        ),
      );
    return respuesta(
      "juan",
      lineas("14.3", 0, v.venta === s.dia ? 7 : 4),
      cerrar,
    );
  };
  if (v.despedida)
    return v.decisionGotica === s.dia
      ? respuesta(
          "juan",
          v.gotica ? lineas("14.1", 3, 11) : lineas("14.1", 11),
          cerrar,
        )
      : despues();
  const disponibles = Object.keys(b).filter(
    (k) => /^Y\d+$/.test(k) && !s.vistos[k],
  );
  const k = disponibles[0];
  const o = [
    opt("¿Qué tal?", k ? lineas(k) : [], k, {
      mas: true,
      color: !k ? "gris" : disponibles.length === 15 ? "naranja" : "amarillo",
      aviso:
        disponibles.length <= 1
          ? "Has escuchado todas las conversaciones nuevas de Yorick disponibles actualmente."
          : "",
    }),
    opt("¿Por qué me pagas?", lineas("13.2", 5, 7), "yorickPago"),
    opt("¿Qué harás con ellos?", lineas("13.2", 7, 9), "yorickDescanso"),
    opt("¿Tú también vienes del bosque?", lineas("13.2", 9), "yorickBosque"),
  ];
  for (const id of s.cuerpos())
    o.push(
      opt(`Entregar el cadáver de ${nombre(id)} · +$50`, [], null, {
        fin: () => s.vender(id),
        aviso: "+50 dólares",
      }),
    );
  o.push(
    s.apto("juan") && (!v.yorick || v.gotica)
      ? opt("Irse", [], null, {
          fin: () => {
            v.despedida = true;
          },
          seguir: despues,
        })
      : salir(cerrar),
  );
  return escena(
    "yorick",
    true,
    v.yorick ? lineas("Y15") : lineas("13.2", 0, 5),
    o,
  );
}
import { escenaVisitante07 } from './visitantes07.mjs';
export function puerta06(s, id) {
  const especial = escenaVisitante07(s, id);
  if (especial) return especial;
  const v = s.seis;
  const fin = () => s.resolver(false);
  const simple = (l, accion = fin) => escena(id, true, l, [salir(accion)]);
  if (id === "switchboy" && v.viaje && !v.ritual)
    return escena(id, true, lineas("6.2"), [
      salir(() => s.resolver(true), "Dejar entrar y finalizar conversación"),
    ]);
  if (id === "gabri" && v.trabajo && !v.despido)
    return escena(id, true, gabriVuelve07, [
      opt("¿Qué ha pasado?", despidos07[s.social07?.despido ?? (v.trabajo % despidos07.length)], "despedido"),
      salir(() => s.resolver(true), "Dejar entrar y finalizar conversación"),
    ]);
  if (id === "yorick") return entierro(s);
  if (id === "doble")
    return s.apto("juan")
      ? gemelo(s)
      : simple(texto("relato", "El visitante se aleja."));
  if (id === "monoco") {
    if (v.mono === "regalo")
      return simple(lineas("11.1"), () => {
        s.regalo();
        fin();
      });
    if (v.mono === "dolar") {
      if (v.dolar) return simple(lineas("11", 2));
      const opciones = [salir(fin, "No darle dinero e irse")];
      if (s.dinero > 0)
        opciones.unshift(
          opt("Entregar 1 dólar", [], null, {
            fin: () => s.dolar(),
            seguir: () => simple(lineas("11", 2)),
          }),
        );
      return escena(id, true, lineas("11", 0, 2), opciones);
    }
    if (v.mono === "juan")
      return escena(id, true, lineas("27", 11, 12), [
        ...(s.apto("juan")
          ? [opt("Está dentro.", lineas("27", 12), "dentro")]
          : []),
        salir(fin),
      ]);
    if (v.mono === "aura") return simple(lineas("24", 4));
    if (v.mono === "frase")
      return simple(
        lineas("11.2", Math.max(2, v.frase), Math.max(2, v.frase) + 1),
      );
  }
  if (id === "inspector")
    return simple([
      ...lineas("26.1"),
      ...(s.apto("gabri")
        ? texto("gabri", "¿Yo? No conozco de nada a este señor, jefe.")
        : []),
      ...(s.apto("isma") ? habla("isma", historias.obra) : []),
      ...texto(
        "relato",
        "El inspector guarda la libreta y se marcha sin hacer más preguntas.",
      ),
    ]);
  if (id === "repartidor") return simple(lineas("26.2"));
  if (id === "vendedor")
    return simple(s.apto("switchboy") ? lineas("26.3") : lineas("26.3", 1, 2));
  if (id === "persona")
    return escena(
      id,
      true,
      texto("relato", "Una figura espera al otro lado de la puerta."),
      [
        opt("¿Cómo te llamas?", lineas("27", 0, 3), "personaNombre"),
        salir(fin),
      ],
    );
  if (id === "gojo" && v.energia === s.dia && !s.decisiva())
    return simple(lineas("27", 6, 9), () => {
      v.calva = true;
      fin();
    });
  return null;
}
