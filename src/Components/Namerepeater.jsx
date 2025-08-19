import React, { useState } from 'react';

export default function NameRepeater() {
  const [name, setName] = useState('');
  const [count, setCount] = useState(0);
  const [output, setOutput] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const n = parseInt(count, 10);
    if (isNaN(n) || n <= 0) {
      setOutput(['Please enter a valid positive number.']);
      return;
    }

    const repeatedNames = Array(n).fill(name);
    setOutput(repeatedNames);
  };

  return (
    <center>
      <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Name Repeater</h2>
      <br></br>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Name: 
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
        </div>
        <br></br>
        <div>
          <label>
            How many times? 
            <input
              type="number"
              value={count}
              onChange={(e) => setCount(e.target.value)}
              required
            />
          </label>
        </div>
        <br></br>
        <button type="submit">Repeat</button>
      </form>

      <div style={{ marginTop: '20px' }}>
        {output.map((item, index) => (
          <div key={index}>{item}</div>
        ))}
      </div>
    </div>
    </center>
  );
}