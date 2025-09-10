export function handleGuess(guess, targetNumber, attempts, setAttempts, setMessage, setUserGuess) {
  const numGuess = Number(guess);
  setAttempts(attempts + 1);

  if (numGuess === targetNumber) {
    setMessage("Угадал!");
  } else if (numGuess < targetNumber) {
    setMessage("Больше!");
  } else {
    setMessage("Меньше!");
  }

  setUserGuess(""); // очищаем input после попытки
}
