import { Provider, useDispatch, useSelector } from 'react-redux';
import { store } from '../components/Store';
import { DecrementAction, IncrementAction} from '../components/Action';
import Todo from '../components/Todo';


function Counter() {
  const count = useSelector((state) => state.counter.count);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Redux Counter </h1>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(IncrementAction)}>Increment</button>
      <button onClick={() => dispatch(DecrementAction)}>Decrement</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <Counter />
      <Todo/>
    </Provider>
  );
}

export default App;
