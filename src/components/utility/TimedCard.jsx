import React, { useEffect, useState } from "react";

export default function TimedCard({ onTimeEnded, children }) {
  const [timeLeft, setTimeLeft] = useState(10);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeEnded(); // فراخوانی تابع onTimeEnded زمانی که زمان به پایان می‌رسد
      return; // بازگشت زودهنگام برای جلوگیری از راه‌اندازی interval
    }

    let timer;

    if (!hovered) {
      timer = setInterval(() => {
        setTimeLeft((prevTime) => Math.max(prevTime - 0.1, 0));
      }, 100);
    }

    return () => clearInterval(timer);
  }, [timeLeft, hovered, onTimeEnded]);  // افزودن onTimeEnded به آرایه وابستگی

  const handleMouseEnter = () => {
    setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
  };

  let progressColor = "#34c759";
  if (timeLeft <= 3) {
    progressColor = "red";
  } else if (timeLeft <= 6) {
    progressColor = "yellow";
  }

  return (
    <div className="bg-white" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div>{children}</div>
      <div className="h-2 w-full overflow-hidden mt-5 bg-dark-gray">
        <div
          style={{
            height: '100%',
            width: `${(timeLeft / 10) * 100}%`,
            backgroundColor: progressColor,
            transition: 'width 1s ease',
          }}
        />
      </div>
    </div>
  );
}