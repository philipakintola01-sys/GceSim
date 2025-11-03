
import React, { useState, useEffect } from 'react';

interface TimerProps {
  durationInSeconds: number;
  onTimeUp: () => void;
  isRunning: boolean;
}

const TimerIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const Timer: React.FC<TimerProps> = ({ durationInSeconds, onTimeUp, isRunning }) => {
  const [secondsLeft, setSecondsLeft] = useState(durationInSeconds);

  useEffect(() => {
    if (!isRunning) return;

    if (secondsLeft <= 0) {
      onTimeUp();
      return;
    }

    const intervalId = setInterval(() => {
      setSecondsLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [secondsLeft, onTimeUp, isRunning]);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  
  const isLowTime = secondsLeft <= 60;
  const timerColor = isLowTime ? 'text-red-600' : 'text-slate-700';
  const bgColor = isLowTime ? 'bg-red-100' : 'bg-slate-200';

  return (
    <div className={`flex items-center justify-center p-3 rounded-lg shadow-inner ${bgColor} ${timerColor}`}>
      <TimerIcon />
      <span className="font-mono text-xl font-bold tracking-wider">
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </span>
    </div>
  );
};
