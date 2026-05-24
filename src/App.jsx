import Stopwatch from "./components/Stopwatch"
import Timer from "./components/Timer"

function App() {
  return (
    <>
      <header>
        <h1 className="page-title">Timer & Stopwatch</h1>
        <p className="page-subtitle">Precision time tracking</p>
      </header>

      <div className="cards-container">
        <Stopwatch />
        <Timer />
      </div>
    </>
  )
}

export default App
