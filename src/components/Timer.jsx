import { useState, useEffect, useRef, useCallback } from "react"

function Timer() {
  const [inputMin, setInputMin] = useState(0)
  const [inputSec, setInputSec] = useState(0)
  const [remaining, setRemaining] = useState(0)
  const [running, setRunning] = useState(false)
  const [completed, setCompleted] = useState(false)
  const hasStarted = useRef(false)
  const audioCtxRef = useRef(null)

  const displayMin = running || completed ? Math.floor(remaining / 60) : inputMin
  const displaySec = running || completed ? remaining % 60 : inputSec

  // Generate a pleasant alarm tone using Web Audio API
  const playAlarm = useCallback(() => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      audioCtxRef.current = ctx

      const playTone = (freq, startTime, duration) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = "sine"
        osc.frequency.value = freq
        gain.gain.setValueAtTime(0, startTime)
        gain.gain.linearRampToValueAtTime(0.3, startTime + 0.02)
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(startTime)
        osc.stop(startTime + duration)
      }

      // Three ascending chime notes
      const now = ctx.currentTime
      playTone(523.25, now, 0.3)        // C5
      playTone(659.25, now + 0.2, 0.3)  // E5
      playTone(783.99, now + 0.4, 0.5)  // G5
    } catch {
      // Audio not supported — fail silently
    }
  }, [])

  useEffect(() => {
    let interval
    if (running && remaining > 0) {
      hasStarted.current = true
      interval = setInterval(() => {
        setRemaining((prev) => prev - 1)
      }, 1000)
    }

    if (remaining === 0 && hasStarted.current) {
      setRunning(false)
      setCompleted(true)
      playAlarm()
    }

    return () => clearInterval(interval)
  }, [running, remaining, playAlarm])

  const handleStart = () => {
    const total = inputMin * 60 + inputSec
    if (total > 0) {
      setRemaining(total)
      setCompleted(false)
      setRunning(true)
    }
  }

  const handleReset = () => {
    setRunning(false)
    setRemaining(0)
    setCompleted(false)
    hasStarted.current = false
    if (audioCtxRef.current) {
      audioCtxRef.current.close()
      audioCtxRef.current = null
    }
  }

  const clamp = (val, max) => Math.max(0, Math.min(max, val))

  const displayClass = [
    "time-display",
    running && "time-display--running",
    completed && "time-display--done",
  ]
    .filter(Boolean)
    .join(" ")

  const editable = !running && !completed

  return (
    <div className="card" id="timer-card">
      <div className="card-header">
        <div className="card-icon card-icon--timer">⏳</div>
        <h2 className="card-title">Timer</h2>
      </div>

      <div className={displayClass} id="timer-display">
        {editable ? (
          <>
            <input
              type="number"
              className="time-inline-input"
              id="timer-min-input"
              value={String(inputMin).padStart(2, "0")}
              onChange={(e) => setInputMin(clamp(Number(e.target.value) || 0, 99))}
              min="0"
              max="99"
              aria-label="Minutes"
            />
            <span className="time-separator">:</span>
            <input
              type="number"
              className="time-inline-input"
              id="timer-sec-input"
              value={String(inputSec).padStart(2, "0")}
              onChange={(e) => setInputSec(clamp(Number(e.target.value) || 0, 59))}
              min="0"
              max="59"
              aria-label="Seconds"
            />
          </>
        ) : (
          <>
            {String(displayMin).padStart(2, "0")}
            <span className="time-separator">:</span>
            {String(displaySec).padStart(2, "0")}
          </>
        )}
      </div>

      {editable && (
        <div className="time-hint">Click to set minutes &amp; seconds</div>
      )}

      {completed && (
        <div className="completion-badge" id="timer-completed">
          ✓ Time Completed
        </div>
      )}

      <div className="btn-group">
        <button
          className="btn btn--start"
          id="timer-start"
          onClick={handleStart}
        >
          Start
        </button>
        <button
          className="btn btn--pause"
          id="timer-pause"
          onClick={() => setRunning(false)}
        >
          Pause
        </button>
        <button
          className="btn btn--reset"
          id="timer-reset"
          onClick={handleReset}
        >
          Reset
        </button>
      </div>
    </div>
  )
}

export default Timer