// Mantém uma janela de tentativas com memória limitada por instância.

// Retorna zero para tentativas aceitas ou os segundos até a próxima janela.
export function createRateLimit({ limit = 10, windowMs = 60_000, maxKeys = 10_000 } = {}) {
  const attempts = new Map();
  let resetAt = 0;
  return (key, now = Date.now()) => {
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
  };
}
