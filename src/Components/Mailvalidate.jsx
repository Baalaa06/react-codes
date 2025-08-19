import React, { useState } from 'react';

function Validate()
{
  const [email, setEmail] = useState('');
  const [isValid, setIsValid] = useState(null); 

  const validateEmail = (e) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setIsValid(emailPattern.test(email));
  };
  return (
    <div>
      <h2>Email Validation</h2>
      <form onSubmit={validateEmail}>
        <input
          type="email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          placeholder="Enter your email"
          required
        />
        <button type="submit">Validate</button>
      </form>
      {isValid !== null && (
        <p>{isValid ? alert("valid email") : alert("invalid!!")}</p>
      )}
    </div>
  );
}

export default function Form() {
  return (<div>
    <Validate />
  </div>);
}