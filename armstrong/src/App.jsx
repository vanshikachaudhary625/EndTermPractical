import { useState } from "react";
import "./App.css";

function App() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState("");

  const checkArmstrong = () => {
    let num = parseInt(number);

    if (isNaN(num)) {
      setResult("Please enter a valid number");
      return;
    }

    let temp = num;
    let sum = 0;
    let digits = num.toString().length;

    while (temp > 0) {
      let digit = temp % 10;
      sum += digit ** digits;
      temp = Math.floor(temp / 10);
    }

    if (sum === num) {
      setResult(`${num} is an Armstrong Number `);
    } else {
      setResult(`${num} is NOT an Armstrong Number `);
    }
  };

  return (
    <div className="container">
      <h1>Armstrong Number Checker</h1>

      <input
        type="number"
        placeholder="Enter number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
      />

      <button onClick={checkArmstrong}>Check</button>

      <h2>{result}</h2>
    </div>
  );
}

export default App;