import React, { useState } from "react";
import "./App.css";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  // Functions for operations
  const add = () => {
    setResult(Number(num1) + Number(num2));
  };

  const subtract = () => {
    setResult(Number(num1) - Number(num2));
  };

  const multiply = () => {
    setResult(Number(num1) * Number(num2));
  };

  const divide = () => {
    if (Number(num2) === 0) {
      setResult("Cannot divide by zero");
    } else {
      setResult(Number(num1) / Number(num2));
    }
  };

  return (
    <div className="container">
      <h1>Calculator</h1>

      {/* Input Fields */}
      <input
        type="number"
        placeholder="Enter first number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      {/* Buttons */}
      <div className="buttons">
        <button onClick={add}>Addition (+)</button>
        <button onClick={subtract}>Subtraction (-)</button>
        <button onClick={multiply}>Multiplication (×)</button>
        <button onClick={divide}>Division (÷)</button>
      </div>

      {/* Output */}
      <div className="output">
        <h2>Result: {result}</h2>
      </div>
    </div>
  );
}

export default App;