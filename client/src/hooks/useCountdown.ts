import { useCallback, useEffect, useRef, useState } from 'react';

interface UseCountdownReturn {
  secondsLeft: number;
  formattedTime: string;
  isExpired: boolean;
  isRunning: boolean;
  start: () => void;
  pause: () => void;
  reset: (nextSeconds?: number) => void;
}

const formatSeconds = (totalSeconds: number): string => {
  const safeSeconds = Math.max(0, totalSeconds);
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

export const useCountdown = (
  initialSeconds: number,
  onExpire?: () => void
): UseCountdownReturn => {
  const [secondsLeft, setSecondsLeft] = useState<number>(Math.max(0, initialSeconds));
  const [isRunning, setIsRunning] = useState<boolean>(initialSeconds > 0);
  const onExpireRef = useRef<(() => void) | undefined>(onExpire);
  const hasExpiredRef = useRef<boolean>(false);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    if (!isRunning || secondsLeft <= 0) {
      return undefined;
    }

    const intervalId = setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [isRunning, secondsLeft]);

  useEffect(() => {
    if (secondsLeft === 0 && isRunning) {
      setIsRunning(false);
      if (!hasExpiredRef.current) {
        hasExpiredRef.current = true;
        onExpireRef.current?.();
      }
    }
  }, [secondsLeft, isRunning]);

  const start = useCallback(() => {
    if (secondsLeft > 0) {
      hasExpiredRef.current = false;
      setIsRunning(true);
    }
  }, [secondsLeft]);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const reset = useCallback(
    (nextSeconds: number = initialSeconds) => {
      const safeNext = Math.max(0, nextSeconds);
      hasExpiredRef.current = false;
      setSecondsLeft(safeNext);
      setIsRunning(safeNext > 0);
    },
    [initialSeconds]
  );

  return {
    secondsLeft,
    formattedTime: formatSeconds(secondsLeft),
    isExpired: secondsLeft === 0,
    isRunning,
    start,
    pause,
    reset,
  };
};
