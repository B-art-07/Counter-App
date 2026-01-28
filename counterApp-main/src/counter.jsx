import React, { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  // 1. useEffect: Update the browser tab title whenever 'count' changes
  useEffect(() => {
    document.title = `Count: ${count}`;
    
    // Optional: Log the change to the console
    console.log(`The count is now: ${count}`);
  }, [count]); // Only runs when 'count' updates

  // 2. Dynamic Styling Logic
  const getCountColor = () => {
    if (count > 0) return "#2ecc71"; // Green for positive
    if (count < 0) return "#e74c3c"; // Red for negative
    return "#34495e";              // Dark Grey for zero
  };

  return (
    <div style={styles.container}>
      <h1>Counter Pro</h1>
      
      <div style={styles.card}>
        <h3>Current Value:</h3>
        <h2 style={{ ...styles.number, color: getCountColor() }}>
          {count}
        </h2>

        <div style={styles.buttonGroup}>
          <button style={styles.btn} onClick={() => setCount(count + 1)}>
            Increment
          </button>
          <button style={styles.btn} onClick={() => setCount(count - 1)}>
            Decrement
          </button>
          <button style={{ ...styles.btn, backgroundColor: "#95a5a6" }} onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

// 3. Clean CSS-in-JS styling
const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial, sans-serif"
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "20px",
    display: "inline-block",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
  },
  number: {
    fontSize: "48px",
    margin: "10px 0",
    transition: "color 0.3s ease" // Smooth color transition
  },
  buttonGroup: {
    display: "flex",
    gap: "10px",
    marginTop: "20px"
  },
  btn: {
    padding: "10px 15px",
    fontSize: "16px",
    cursor: "pointer",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#3498db",
    color: "white"
  }
};

export default Counter;


// import React, { useState } from "react";

// function Counter(){
//     const[count, setCount] = useState(0);
//     return (
//         <div style={{textAlign: 'center', marginTop: '50px'}} >
//             <h1>Welcome to our counter app</h1>
//             <h3>Our current value <strong>{count}</strong></h3>
//             <button onClick={() => 
//                 setCount(count+1)}>Increment</button>
//             <button onClick={() => 
//                 setCount(count-1)}>Decrement</button>
//             <button onClick={() =>
//                 setCount(0)}>Refresh</button>
//         </div>
//     );
// }

// export default Counter;