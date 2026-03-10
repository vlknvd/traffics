'use client';

import { useEffect, useState, useMemo } from 'react';

const INITIAL_SECONDS = 5 * 60 + 59;
const LOW_TIME_THRESHOLD = 5 * 60;

function formatTime(seconds: number): { minutes: string; seconds: string } {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return {
    minutes: m.toString().padStart(2, '0'),
    seconds: s.toString().padStart(2, '0'),
  };
}

function StarIcon({ isLow }: { isLow: boolean }) {
  const colorClass = isLow ? 'text-red-500' : 'text-yellow-400';

  return (
    <svg
      width='12'
      height='12'
      viewBox='0 0 12 12'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      aria-hidden='true'
      className={`inline-block ${colorClass}`}
    >
      <path d='M4.99781 0.463683C5.22659 -0.154582 6.10105 -0.15458 6.32983 0.463685L7.44113 3.46694C7.51306 3.66132 7.66632 3.81458 7.8607 3.8865L10.864 4.99781C11.4822 5.22659 11.4822 6.10105 10.864 6.32983L7.8607 7.44113C7.66632 7.51306 7.51306 7.66632 7.44113 7.8607L6.32983 10.864C6.10105 11.4822 5.22659 11.4822 4.99781 10.864L3.8865 7.8607C3.81458 7.66632 3.66132 7.51306 3.46694 7.44113L0.463683 6.32983C-0.154582 6.10105 -0.15458 5.22659 0.463685 4.99781L3.46694 3.8865C3.66132 3.81458 3.81458 3.66132 3.8865 3.46694L4.99781 0.463683Z' />
    </svg>
  );
}

export default function HeaderOffer() {
  const [timeLeft, setTimeLeft] = useState<number>(INITIAL_SECONDS);

  const { minutes, seconds } = useMemo(() => formatTime(timeLeft), [timeLeft]);

  const isLowTime = timeLeft <= LOW_TIME_THRESHOLD && timeLeft > 0;
  const isFinished = timeLeft <= 0;

  useEffect(() => {
    if (timeLeft <= 0) return;

    const intervalId = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div
      className='
        fixed top-0 left-0 right-0 z-50 
        bg-header text-white 
        font-montserrat font-semibold 
        py-2.5 text-center 
        text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl
      '
    >
      <div className='flex flex-col items-center justify-center gap-1.5'>
        <span className='font-medium tracking-tight'>
          Успейте открыть пробную неделю
        </span>

        <div
          role='timer'
          aria-live='polite'
          aria-atomic='true'
          className={`
            flex items-center gap-2.5 
            font-raleway font-bold 
            text-2xl xs:text-[28px] sm:text-[34px] md:text-[40px] lg:text-5xl
            ${isLowTime ? 'text-red-500' : 'text-yellow-400'}
            ${isFinished ? 'text-white' : ''}
          `}
        >
          <StarIcon isLow={isLowTime} />

          <span className='tabular-nums'>
            <span className='sr-only'>Осталось времени: </span>
            {minutes}:{seconds}
          </span>

          <StarIcon isLow={isLowTime} />
        </div>
      </div>
    </div>
  );
}
