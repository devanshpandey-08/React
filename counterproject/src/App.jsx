import { useState } from 'react'


function App() {


//useState is a React Hook that allows you to add state to functional components. It returns an array with two elements: the current state value and a function to update that state. In this code, we are using useState to create a state variable called count and a function called setCount to update it.
const [count, setCount] = useState(0);

const addValue = () => {
  setCount(count + 1);
}

const subtractValue = () => {
  if(count > 0) {
  setCount(count - 1);
  }
}

let counting = 0;
  return (
    <>
     <h1>My Counter App</h1>
      <p>Counter: {count}</p>
      <button onClick= {addValue}>Increment {count}</button>
      <button onClick={subtractValue}>Decrement {count}</button>

    </>
  )
}

export default App
