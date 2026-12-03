// Mantém uma janela de tentativas com memória limitada por instância.

// Retorna zero para tentativas aceitas ou os segundos até a próxima janela.
export function createRateLimit({ limit = 10, windowMs = 60_000, maxKeys = 10_000 } = {}) {
  const attempts = new Map();
  let resetAt = 0;
  function attempt(key, now = Date.now()) {
    if (now >= resetAt) {
      attempts.clear();
      resetAt = now + windowMs;
    }
    const count = attempts.get(key) ?? 0;
    if (count >= limit || (!attempts.has(key) && attempts.size >= maxKeys)) {
      return Math.ceil((resetAt - now) / 1000);
    }
    attempts.set(key, count + 1);
    return 0;
  }
  // Devolve a vaga de uma tentativa que não deve contar, como um login correto.
  attempt.release = (key) => {
    const count = attempts.get(key);
    if (count > 1) attempts.set(key, count - 1);
    else attempts.delete(key);
  };
  return attempt;
}
