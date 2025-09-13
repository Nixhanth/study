import { useState } from 'react'

function Calculate() {
    const [num1, setNum1] = useState(0);
    const [num2, setNum2] = useState(0);
    const [result, setResult] = useState(0);
    function handleAdd() {
        setResult(parseInt(num1) + parseInt(num2));
    }
    return (
        <div>
            <h1>Result of {num1} and {num2}: {result}</h1>
            <input type="number" value={num1} onChange={e => setNum1(e.target.value)} />
            <input type="number" value={num2} onChange={e => setNum2(e.target.value)} />
            <button onClick={handleAdd}>Add</button>
        </div>
    )
}

export default Calculate
