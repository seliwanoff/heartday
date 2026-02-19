import { useEffect, useState } from "react";

interface CountdownProps {
  date: string;
}

const Countdown = ({ date }: CountdownProps) => {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const diff = new Date(date).getTime() - new Date().getTime();
      if (diff <= 0) {
        setTimeLeft("Today! 🎉");
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        setTimeLeft(`${days}d ${hours}h ${minutes}m`);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [date]);

  return <span className="text-lg font-semibold">{timeLeft}</span>;
};

export default Countdown;
