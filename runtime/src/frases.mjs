// Una lista explícita es una secuencia; los saludos aleatorios se eligen antes.
export function frases(id, texto) {
  return [texto].flat().flatMap((line) => {
    if (typeof line === "object") return [line];
    return line.split("\n").flatMap((row) => {
      let m = row.match(/^(Juan|Astolfo|Monoco): (.*)$/);
      return (m ? m[2] : row)
        .split(/(?<=[.!?])\s+/)
        .filter(Boolean)
        .map((text) => ({ id: m ? m[1].toLowerCase() : id, text }));
    });
  });
}
