import { useState, useEffect } from "react"

function Stopwatch() {
  const [time, setTime] = useState(0)
  const [running, setRunning] = useState(false)

  const minutes = Math.floor(time / 60000)
  const seconds = Math.floor((time % 60000) / 1000)
  const centiseconds = Math.floor((time % 1000) / 10)

  useEffect(() => {
    let interval
    if (running) {
      interval = setInterval(() => {
        setTime((prev) => prev + 10)
      }, 10)
    }
    return () => clearInterval(interval)
  }, [running])

  return (
    <div className="card" id="stopwatch-card">
      <div className="card-header">
        <div className="card-icon card-icon--stopwatch">⏱</div>
        <h2 className="card-title">Stopwatch</h2>
      </div>

      <div className={`time-display${running ? " time-display--running" : ""}`} id="stopwatch-display">
        {String(minutes).padStart(2, "0")}
        <span className="time-separator">:</span>
        {String(seconds).padStart(2, "0")}
        <span className="time-separator">:</span>
        {String(centiseconds).padStart(2, "0")}
      </div>

      <div className="btn-group">
        <button
          className="btn btn--start"
          id="stopwatch-start"
          onClick={() => setRunning(true)}
        >
          Start
        </button>
        <button
          className="btn btn--pause"
          id="stopwatch-pause"
          onClick={() => setRunning(false)}
        >
          Pause
        </button>
        <button
          className="btn btn--reset"
          id="stopwatch-reset"
          onClick={() => {
            setRunning(false)
            setTime(0)
          }}
        >
          Reset
        </button>
      </div>
    </div>
  )
}

export default Stopwatch