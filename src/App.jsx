import { useEffect, useRef, useState } from 'react'
import './App.css'
import { evaluateGuess } from './guessLogic.jsx'

function App() {
  const [targetNumber, setTargetNumber] = useState(0)
  const [userGuess, setUserGuess] = useState('')
  const [attempts, setAttempts] = useState(0)
  const [message, setMessage] = useState('Введите число от 1 до 100 и нажмите Enter.')
  const [status, setStatus] = useState('playing') // playing | won
  const [history, setHistory] = useState([])
  const [bestScore, setBestScore] = useState(() => {
    const raw = localStorage.getItem('gtn_bestScore')
    const n = raw ? Number(raw) : null
    return Number.isFinite(n) && n > 0 ? n : null
  })

  const inputRef = useRef(null)

  useEffect(() => {
    startNewGame()
  }, []);

  function startNewGame() {
    setTargetNumber(Math.floor(Math.random() * 100) + 1)
    setUserGuess('')
    setAttempts(0)
    setHistory([])
    setStatus('playing')
    setMessage('Новая игра. Угадайте число от 1 до 100.')
    queueMicrotask(() => inputRef.current?.focus())
  }

  function submitGuess() {
    if (status === 'won') return

    const result = evaluateGuess(userGuess, targetNumber)
    if (result.kind === 'invalid') {
      setMessage(result.message)
      queueMicrotask(() => inputRef.current?.focus())
      return
    }

    const guessNumber = Number(userGuess)
    setAttempts((prev) => {
      const next = prev + 1
      if (result.kind === 'hit') {
        setStatus('won')
        setBestScore((currentBest) => {
          if (currentBest === null || next < currentBest) {
            localStorage.setItem('gtn_bestScore', String(next))
            return next
          }
          return currentBest
        })
      }
      return next
    })
    setHistory((h) => [{ value: guessNumber, hint: result.kind }, ...h].slice(0, 10))
    setMessage(result.message)
    setUserGuess('')

    queueMicrotask(() => inputRef.current?.focus())
  }

  const canSubmit = status !== 'won' && userGuess.trim().length > 0

  return (
    <main className="app">
      <header className="app__header">
        <h1 className="app__title">Угадай число</h1>
        <p className="app__subtitle">Мини-игра на React + Vite</p>
      </header>

      <section className="card" aria-label="Игра">
        <div className="controls">
          <label className="controls__label" htmlFor="guess">
            Ваше число
          </label>
          <div className="controls__row">
            <input
              ref={inputRef}
              id="guess"
              className="controls__input"
              type="number"
              inputMode="numeric"
              min={1}
              max={100}
              placeholder="1–100"
              value={userGuess}
              onChange={(e) => setUserGuess(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && submitGuess()}
              disabled={status === 'won'}
            />
            <button className="btn btn--primary" onClick={submitGuess} disabled={!canSubmit}>
              Проверить
            </button>
            <button className="btn" onClick={startNewGame}>
              Новая игра
            </button>
          </div>
        </div>

        <div className="status" role="status" aria-live="polite">
          <p className="status__message">{message}</p>
          <div className="status__meta">
            <span>
              Попытки: <b>{attempts}</b>
            </span>
            <span>
              Лучший результат: <b>{bestScore ?? '—'}</b>
            </span>
          </div>
        </div>

        {history.length > 0 && (
          <div className="history" aria-label="История попыток">
            <h2 className="history__title">Последние попытки</h2>
            <ol className="history__list">
              {history.map((item, idx) => (
                <li key={`${item.value}-${idx}`} className={`history__item history__item--${item.hint}`}>
                  <span className="history__value">{item.value}</span>
                  <span className="history__hint">
                    {item.hint === 'low' ? '↑ больше' : item.hint === 'high' ? '↓ меньше' : '✓ угадали'}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </section>
    </main>
  )
}

export default App
