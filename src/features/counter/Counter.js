import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  increment,
  decrement,
  incrementByValue,
} from "../counter/counterSlice";

const Counter = () => {
  const [incValue, setIncValue] = useState(0);
  const dispatch = useDispatch();
  const count = useSelector((store) => store.counter.count);

  const handleIncrement = () => {
    dispatch(increment());
  };
  const handleDecrement = () => {
    dispatch(decrement());
  };

  const handleIncrementByValue = () => {
    dispatch(incrementByValue(incValue));
  };
  return (
    <div>
      <h1 className="text-lg font-bold">
        Synchronous Actions : Couter Application
      </h1>
      <h2 className="font-semibold border-b border-red-900 w-30">
        Count: <span>{count}</span>
      </h2>

      <div className="font-mono">
        <button
          className="bg-amber-300 p-2  rounded-lg cursor-pointer"
          onClick={handleIncrement}
        >
          Increment
        </button>
        <button
          className="bg-cyan-500 p-2 m-2 rounded-lg cursor-pointer"
          onClick={handleDecrement}
        >
          Decrement
        </button>
      </div>

      <div>
        <input
          type="number"
          value={incValue}
          onChange={(e) => setIncValue(Number(e.target.value))}
          className="border p-2"
        />
        <button
          className="bg-amber-300 p-2 m-2 rounded-lg cursor-pointer font-mono"
          onClick={handleIncrementByValue}
        >
          Increment By value
        </button>
      </div>
    </div>
  );
};

export default Counter;
