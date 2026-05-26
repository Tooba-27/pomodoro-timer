import { useEffect, useRef, useState } from "react";
import "./App.css";
import Button from "./components/Button";

const DEFAULT_FOCUS = 25;
const DEFAULT_BREAK = 5;

function App() {
  const [focusMinutes, setFocusMinutes] = useState(DEFAULT_FOCUS);
  const [breakMinutes, setBreakMinutes] = useState(DEFAULT_BREAK);

  const [mode, setMode] = useState("focus");
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const [timeLeft, setTimeLeft] = useState(DEFAULT_FOCUS * 60);

  const [history, setHistory] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("pomodoro-history"));

    if (!saved) return [];

    const today = new Date().toDateString();

    if (saved.date !== today) {
      localStorage.removeItem("pomodoro-history");
      return [];
    }

    return saved.sessions;
  });

  const audioRef = useRef(null);

  useEffect(() => {
    let interval;

    if (isRunning && !isPaused) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev === 1) {
            handleSessionEnd();
            return 0;
          }

          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, isPaused]);

  useEffect(() => {
    const today = new Date().toDateString();

    localStorage.setItem(
      "pomodoro-history",
      JSON.stringify({
        date: today,
        sessions: history,
      })
    );
  }, [history]);

  const handleSessionEnd = () => {
    audioRef.current.play();

    if (mode === "focus") {
      const completedSession = {
        text: `✓ ${focusMinutes}:00 focus — ${new Date().toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit",
        })}`,
      };

      setHistory((prev) => [completedSession, ...prev]);

      setMode("break");
      setTimeLeft(breakMinutes * 60);
    } else {
      setMode("focus");
      setTimeLeft(focusMinutes * 60);
    }
  };

  const startTimer = () => {
    setMode("focus");
    setTimeLeft(focusMinutes * 60);
    setIsRunning(true);
    setIsPaused(false);
  };

  const pauseTimer = () => {
    setIsPaused(true);
  };

  const resumeTimer = () => {
    setIsPaused(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setIsPaused(false);
    setMode("focus");
    setTimeLeft(focusMinutes * 60);
  };

  const formatTime = () => {
    const minutes = Math.floor(timeLeft / 60)
      .toString()
      .padStart(2, "0");

    const seconds = (timeLeft % 60).toString().padStart(2, "0");

    return `${minutes}:${seconds}`;
  };

  return (
    <div className={`app ${mode}`}>
      <div className="container">
        <h1>Pomodoro Timer</h1>

        <div className="settings">
          <div>
            <label>Focus Minutes</label>
            <input
              type="number"
              min="1"
              value={focusMinutes}
              onChange={(e) => setFocusMinutes(Number(e.target.value))}
            />
          </div>

          <div>
            <label>Break Minutes</label>
            <input
              type="number"
              min="1"
              value={breakMinutes}
              onChange={(e) => setBreakMinutes(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="status">
          {isPaused
            ? "Paused"
            : mode === "focus"
            ? "Focus Time"
            : "Break Time"}
        </div>

        <div className="timer">{formatTime()}</div>

        <div className="buttons">
          <Button text="Start" onClick={startTimer} />
          <Button text="Pause" onClick={pauseTimer} />
          <Button text="Resume" onClick={resumeTimer} />
          <Button text="Reset" onClick={resetTimer} />
        </div>

        <div className="history">
          <h2>Today's Focus Sessions</h2>

          {history.length === 0 ? (
            <p>No completed sessions yet.</p>
          ) : (
            history.map((item, index) => (
              <div key={index} className="history-item">
                {item.text}
              </div>
            ))
          )}
        </div>
      </div>

      <audio
        ref={audioRef}
        src="https://actions.google.com/sounds/v1/alarms/beep_short.ogg"
      />
    </div>
  );
}

export default App;