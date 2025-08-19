import React, { useState } from 'react';

export default function Sum() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [sum, setSum] = useState(null);

  const calculateSum = () => {
    const result = parseFloat(a) + parseFloat(b);
    setSum(isNaN(result) ? 'Invalid input' : result);
  };

  return (
    <div>
      <h2>Sum Calculator</h2>
      <input
        type="number"
        value={a}
        placeholder="Enter first number"
        onChange={(e) => setA(e.target.value)}
      />
      <input
        type="number"
        value={b}
        placeholder="Enter second number"
        onChange={(e) => setB(e.target.value)}
      />
      <button onClick={calculateSum}>Calculate</button>
      {sum !== null && <h3 data-testid="result">Result: {sum}</h3>}
    </div>
  );
}
