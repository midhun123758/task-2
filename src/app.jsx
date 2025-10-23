import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

function App() {
  const count = useSelector((state) => state.counter.count);
  const message = useSelector((state) => state.message.message);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>{message}</h2>
      <h1>{count}</h1>

      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
      <button onClick={() => dispatch({ type: 'CHANGE_MESSAGE', payload: 'Keep going!' })}>
        Change Message
      </button>
    </div>
  );
}

export default App;
