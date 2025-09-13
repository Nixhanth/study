import React, { useState } from 'react'

function Example() {
    const [count , setCount] = useState(0);

  return (
    <div>
      <h1>Count : {count}</h1>
      <button onClick={() => {setCount(count + 1)}}>Increase</button>
    </div>
  )
}

export default Example
