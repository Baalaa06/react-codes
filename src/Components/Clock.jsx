
import React, { useState, useEffect } from 'react';
export default function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerID = setInterval(() => {
      setTime(new Date());
    });

    return () => {
      clearInterval(timerID);
    };
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString();
  };

  return (
    <div style={{ fontSize: '4rem', fontWeight: 'bold', textAlign: 'center' }}>
      {formatTime(time)}
    </div>
  );
}