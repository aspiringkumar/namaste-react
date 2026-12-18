import {useState} from 'react';

const User = (props) => {
 
  const [count, setCount] = useState(0);
  // way to create multiple state variables in functional component
  const [count1, setCount1] = useState(1);

  return (
    <div className="userFunctional">
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
      <h2>Name: {props.name}</h2>
      <p>Email: {props.email}</p>
    </div>
  );
};

export default User;