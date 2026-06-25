import { useEffect, useState } from "react";

function App() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [history, setHistory] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const startTimer = () => {
    setIsRunning(true);
  };

  const stopTimer = () => {
    setIsRunning(false);

    if (seconds > 0) {
      const session = {
        duration: seconds,
        completedAt: new Date().toLocaleString(),
      };

      setHistory((prev) => [session, ...prev]);
    }
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  const formatTime = (secs) => {
    const mins = String(Math.floor(secs / 60)).padStart(2, "0");
    const sec = String(secs % 60).padStart(2, "0");
    return `${mins}:${sec}`;
  };

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center p-8 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >
      <h1 className="text-5xl font-bold mb-4">
        Focus Timer
      </h1>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-6"
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <h2 className="text-6xl font-bold mb-6">
        {formatTime(seconds)}
      </h2>

      <div className="flex gap-3 mb-6">
        <button
          onClick={startTimer}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Start
        </button>

        <button
          onClick={stopTimer}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Stop
        </button>

        <button
          onClick={resetTimer}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Reset
        </button>
      </div>

      <div className="w-full max-w-xl">
        <h2 className="text-2xl font-bold mb-3 text-center">
          Session History
        </h2>

        {history.length === 0 ? (
          <p className="text-center">No sessions yet</p>
        ) : (
          <ul className="space-y-2">
            {history.map((session, index) => (
              <li
                key={index}
                className={`border p-3 rounded ${
                  darkMode
                    ? "bg-gray-800 text-white"
                    : "bg-white text-black"
                }`}
              >
                <strong>Duration:</strong>{" "}
                {formatTime(session.duration)}
                <br />
                <strong>Completed:</strong>{" "}
                {session.completedAt}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;