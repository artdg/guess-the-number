export function evaluateGuess(rawGuess, targetNumber) {
  const guess = Number(rawGuess)

  if (!Number.isFinite(guess)) {
    return { kind: 'invalid', message: 'Введите число.' }
  }

  if (guess < 1 || guess > 100) {
    return { kind: 'invalid', message: 'Число должно быть в диапазоне 1–100.' }
  }

  if (guess === targetNumber) {
    return { kind: 'hit', message: 'Угадали! Отличная работа.' }
  }

  if (guess < targetNumber) {
    return { kind: 'low', message: 'Мало. Попробуйте больше.' }
  }

  return { kind: 'high', message: 'Много. Попробуйте меньше.' }
}
