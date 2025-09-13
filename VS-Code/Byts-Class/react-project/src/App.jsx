import { useState } from 'react';
import './App.css'

function App() {
  const name = "Nixh";
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(count + 1);
    console.log(count)
  }
  return (
    <>
      <p>Hello my name is <strong>{name}</strong></p>
      <button onClick={handleClick}>Count : {count}</button>
    </>
  )
}

export default App
