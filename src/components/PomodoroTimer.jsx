import { useState, useEffect } from 'react';

const PomodoroTimer = () => {
  // Timer state management
  const DEFAULT_TIME = 25 * 60; // 25 minutes in seconds
  const [timeRemaining, setTimeRemaining] = useState(DEFAULT_TIME);
  const [timerState, setTimerState] = useState('paused'); // 'running', 'paused'

  // Format time as MM:SS
  const formatTime = (timeInSeconds) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = timeInSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  // Timer countdown effect
  useEffect(() => {
    let intervalId;

    if (timerState === 'running' && timeRemaining > 0) {
      intervalId = setInterval(() => {
        setTimeRemaining((prevTime) => prevTime - 1);
      }, 1000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [timerState, timeRemaining]);

  // Timer controls
  const startTimer = () => setTimerState('running');
  const pauseTimer = () => setTimerState('paused');
  const resetTimer = () => {
    setTimerState('paused');
    setTimeRemaining(DEFAULT_TIME);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] p-8 bg-white rounded-lg shadow-lg">
      {/* Timer Display */}
      <div 
        className={`text-6xl font-bold mb-8 ${timerState === 'running' ? 'text-green-600' : 'text-gray-700'}`}
        role="timer"
        aria-label={`Time remaining: ${formatTime(timeRemaining)}`}
      >
        {formatTime(timeRemaining)}
      </div>

      {/* Control Buttons */}
      <div className="flex gap-4">
        <button
          onClick={startTimer}
          disabled={timerState === 'running'}
          className={`px-6 py-2 rounded-full font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500
            ${timerState === 'running'
              ? 'bg-gray-200 cursor-not-allowed'
              : 'bg-green-500 hover:bg-green-600 text-white'}`}
          aria-label="Start timer"
        >
          Start
        </button>

        <button
          onClick={pauseTimer}
          disabled={timerState !== 'running'}
          className={`px-6 py-2 rounded-full font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500
            ${timerState !== 'running'
              ? 'bg-gray-200 cursor-not-allowed'
              : 'bg-yellow-500 hover:bg-yellow-600 text-white'}`}
          aria-label="Pause timer"
        >
          Pause
        </button>

        <button
          onClick={resetTimer}
          className="px-6 py-2 rounded-full font-semibold bg-red-500 hover:bg-red-600 text-white
            focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          aria-label="Reset timer"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default PomodoroTimer;