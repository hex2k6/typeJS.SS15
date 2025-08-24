import React, { useState, useEffect } from "react";

const B7: React.FC = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timerID = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timerID);
  }, []);

  return (
    <div style={{ fontSize: "20px", fontWeight: "bold" }}>
      Thời gian hiện tại: {time}
    </div>
  );
};

export default B7;
