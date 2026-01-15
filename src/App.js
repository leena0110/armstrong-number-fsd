import React, { useState } from 'react';
import './App.css';

function App() {
  const [number, setNumber] = useState('');
  const [result, setResult] = useState('');
  const [steps, setSteps] = useState([]);

  const checkArmstrong = () => {
    const num = number.trim();
    if (!num || isNaN(num)) {
      setResult('Please enter a valid number');
      setSteps([]);
      return;
    }

    const digits = num.split('').map(Number);
    const power = digits.length;
    const calculations = [];
    
    digits.forEach((digit, index) => {
      calculations.push(`${digit}^${power} = ${Math.pow(digit, power)}`);
    });
    
    setSteps(calculations);
    
    const sum = digits.reduce((acc, digit) => acc + Math.pow(digit, power), 0);
    
    if (sum === parseInt(num)) {
      setResult(`${num} is an Armstrong Number! ✓`);
    } else {
      setResult(`${num} is NOT an Armstrong Number ✗`);
    }
  };

  return (
    <div
        className="App"
        style={{
          backgroundImage: `url(${process.env.PUBLIC_URL}/program-bg.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
      <div className="container">
        <h1>Armstrong Number Checker</h1>
        <p>An Armstrong number is equal to sum of its digits raised to power of number of digits</p>
        
        <div className="input-section">
          <input
            type="text"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            placeholder="Enter a number"
          />
          <button onClick={checkArmstrong}>Check</button>
        </div>

        {steps.length > 0 && (
          <div className="calculation-section">
            <h3>Step-by-step Calculation:</h3>
            <div className="steps">
              {steps.map((step, index) => (
                <div key={index} className="step">{step}</div>
              ))}
            </div>
          </div>
        )}

        {result && (
          <div className={`result ${result.includes('✓') ? 'success' : 'error'}`}>
            {result}
          </div>
        )}

        <div className="examples">
          <h3>Examples:</h3>
          <p>153 = 1³ + 5³ + 3³ = 153 ✓</p>
          <p>370 = 3³ + 7³ + 0³ = 370 ✓</p>
          <p>371 = 3³ + 7³ + 1³ = 371 ✓</p>
        </div>
      </div>
    </div>
  );
}

export default App;