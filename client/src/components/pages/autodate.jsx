import React, { useState, useEffect } from "react";
import '../../style/autodate.css';

function DateTimeDisplay() {
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000); 

    return () => clearInterval(timer); 
  }, []);

  return (
    <div className="dateime">
      <p>{currentDateTime.toLocaleString()}</p>
    </div>
  );
}

export default DateTimeDisplay;
