import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { addTodo } from '../components/Action';



const DELETE_TODO = 'DELETE-TODO';



const deleteTodo = (index) => ({
  type: DELETE_TODO,
  payload: index,
});

function Todo() {
    const [input, setInput] = useState('');
    const todos = useSelector((state) => state.counter.todos);
    const dispatch = useDispatch();

    const handleAdd = () => {
        if (input.trim() !== '') {
            dispatch(addTodo(input));
            setInput('');
        }
    };

    return (
        <div>
            <h3>Todo List</h3>
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Add a todo"
            />
            <button onClick={handleAdd}>Add</button>
            <ul>
                {
                    todos.map((todo, idx) => (
                        <li key={idx}>
                        {todo}
                        <button onClick={() => dispatch(deleteTodo(idx))}>❌</button>
                        </li>
                    ))
                }
            </ul>
        </div>
    );
}

export default Todo;
