import React, { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  // Update browser tab title
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  // Dynamic Color for the neon glow
  const getCountColor = () => {
    if (count > 0) return "#4ade80"; 
    if (count < 0) return "#f87171"; 
    return "#ffffff";                
  };

  return (
    <div className="container">
      <div className="counter-card">
        <h1>COUNTER</h1>
        
        {/* The number display with dynamic glowing color */}
        <div 
          className="count-display" 
          style={{ color: getCountColor() }}
        >
          {count}
        </div>

        <div className="btn-group">
          {/* Decrement Button */}
          <button className="btn btn-dec" onClick={() => setCount(count - 1)}>
            -
          </button>

          {/* Reset Button */}
          <button className="btn btn-reset" onClick={() => setCount(0)}>
            Reset
          </button>

          {/* Increment Button */}
          <button className="btn btn-inc" onClick={() => setCount(count + 1)}>
            +
          </button>
        </div>
      </div>
    </div>
  );
}

export default Counter;