"use client";

import { useEffect, useState } from "react";

interface CountdownProps {
  targetDate: string; // format: "2025-01-31T23:59:59"
}

export default function Countdown({ targetDate }: CountdownProps) {
  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState<any>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4 text-center">
      {/* DAYS */}
      <div className="px-4 py-2 bg-black text-white rounded-md">
        <div className="text-xl font-bold">{timeLeft.days}</div>
        <div className="text-xs opacity-80">Days</div>
      </div>

      {/* HOURS */}
      <div className="px-4 py-2 bg-black text-white rounded-md">
        <div className="text-xl font-bold">{timeLeft.hours}</div>
        <div className="text-xs opacity-80">Hours</div>
      </div>

      {/* MINUTES */}
      <div className="px-4 py-2 bg-black text-white rounded-md">
        <div className="text-xl font-bold">{timeLeft.minutes}</div>
        <div className="text-xs opacity-80">Minutes</div>
      </div>

      {/* SECONDS */}
      <div className="px-4 py-2 bg-black text-white rounded-md">
        <div className="text-xl font-bold">{timeLeft.seconds}</div>
        <div className="text-xs opacity-80">Seconds</div>
      </div>
    </div>
  );
}
