import { use, useState, useEffect } from 'react'
import './App.css'
import { handleGuess } from "./guessLogic";

function App() {
  const [targetNumber, setTargetNumber] = useState(0);
  const [userGuess, setUserGuess] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [message, setMessage] = useState("");
  const guess = () => handleGuess(userGuess, targetNumber, attempts, setAttempts, setMessage, setUserGuess);

  useEffect(() => {
    setTargetNumber(Math.floor(Math.random() * 100) + 1);
  }, []);

  return (
    <>
      <input
        type="number"
        value={userGuess}
        onChange={(e) => setUserGuess(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && guess()}
      />
      <button onClick={() => guess()}>Угадать</button>
      <p>{message}</p>
      <p>Попытки: {attempts}</p>
    </>
  )
}

export default App
