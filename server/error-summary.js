// Resume falhas para o log sem copiar a mensagem, que pode conter dados da requisição.
export function errorSummary(error) {
  return {
    name: error?.name,
    code: error?.code,
    stack: String(error?.stack ?? "").split("\n").map((line) => line.trim())
      .filter((line) => /^at .+:\d+:\d+\)?$/.test(line)),
  };
}
