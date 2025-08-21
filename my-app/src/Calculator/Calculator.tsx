import React, { useState } from 'react';
import './Calculator.css'; // Import your CSS file here

const Calculator: React.FC = () => {
  const [currentInput, setCurrentInput] = useState<string>('');
  const [operator, setOperator] = useState<string>('');
  const [firstOperand, setFirstOperand] = useState<string>('');

  const handleButtonClick = (buttonValue: string) => {
    if (buttonValue >= '0' && buttonValue <= '9') {
      setCurrentInput(currentInput + buttonValue);
    } else if (buttonValue === '.' && !currentInput.includes('.')) {
      setCurrentInput(currentInput + buttonValue);
    } else if (buttonValue === 'C') {
      clearDisplay();
    } else if (buttonValue === '=') {
      if (firstOperand && operator && currentInput) {
        calculateResult();
      }
    } else {
      if (firstOperand && operator && currentInput) {
        calculateResult();
      }
      setFirstOperand(currentInput);
      setOperator(buttonValue);
      setCurrentInput('');
    }
  };

  const clearDisplay = () => {
    setCurrentInput('');
    setOperator('');
    setFirstOperand('');
  };

  const calculateResult = () => {
    let result;
    const num1 = parseFloat(firstOperand);
    const num2 = parseFloat(currentInput);

    switch (operator) {
      case '+':
        result = num1 + num2;
        break;
      case '-':
        result = num1 - num2;
        break;
      case '*':
        result = num1 * num2;
        break;
      case '/':
        if (num2 !== 0) {
          result = num1 / num2;
        } else {
          result = 'Error';
        }
        break;
      default:
        result = 'Error';
    }

    setCurrentInput(result.toString());
    setOperator('');
    setFirstOperand('');
  };

  return (
    <div className="calculator"
    >
      
      {/* <textarea

        value={currentInput}

        className="display"

        id="display" onChange={(e) => setCurrentInput(e.target.value)}

        style={{

          maxHeight: "500px", // Set your desired maximum height

          overflowY: "auto",  // Enable vertical scrolling if the content exceeds the height

        }}/>


       */}
      <div id="display" className="display">
        {firstOperand + operator + currentInput}

        


       
      </div>




      <div className="buttons bodybutton">
        <span className="button" onClick={() => handleButtonClick('C')}>C</span>
        <span className="button" onClick={() => handleButtonClick('/')}>/</span>
        <span className="button" onClick={() => handleButtonClick('*')}>*</span>
        <span className="button" onClick={() => handleButtonClick('7')}>7</span>
        <span className="button" onClick={() => handleButtonClick('8')}>8</span>
        <span className="button" onClick={() => handleButtonClick('9')}>9</span>
        <span className="button" onClick={() => handleButtonClick('-')}>-</span>
        <span className="button" onClick={() => handleButtonClick('4')}>4</span>
        <span className="button" onClick={() => handleButtonClick('5')}>5</span>
        <span className="button" onClick={() => handleButtonClick('6')}>6</span>
        <span className="button" onClick={() => handleButtonClick('+')}>+</span>
        <span className="button" onClick={() => handleButtonClick('1')}>1</span>
        <span className="button" onClick={() => handleButtonClick('2')}>2</span>
        <span className="button" onClick={() => handleButtonClick('3')}>3</span>
        <span className="button" onClick={() => handleButtonClick('0')}>0</span>
        <div className="buttonnew">
          <span className="button" onClick={() => handleButtonClick('.')}>.</span>
          <span className="button" onClick={() => handleButtonClick('=')}>=</span>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
