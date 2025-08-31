import { useState } from "react";
const CounterButton = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    setCount(count - 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <>
      <h2>Contador (Concepto useState)</h2>
      <button onClick={handleIncrement}>Incrementar</button>
      <button onClick={handleDecrement}>Decrementar</button>
      <button onClick={handleReset}>Resetear</button>
      <p>Contador: {count}</p>
    </>
  );
};

export default CounterButton;
