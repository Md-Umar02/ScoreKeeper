import React, { useState, useReducer } from "react";

// 1. Define strict types for actions
type Action = 
  | { type: "ADD_POINTS"; payload: number }
  | { type: "RESET" };

const initialScore: number = 0;

// 2. Type the state and action arguments
function scoreReducer(state: number, action: Action): number {
  switch (action.type) {
    case "ADD_POINTS":
      return state + action.payload;
    case "RESET":
      return 0;
    default:
      return state;
  }
}

export default function ScoreKeeper() {
  const [countState, dispatch] = useReducer(scoreReducer, initialScore);
  const [input, setInput] = useState<string>("");

  function handleInput(e: React.ChangeEvent<HTMLInputElement>) {
    setInput(e.target.value);
  }

  return (
    <>
      <h1>Score: {countState}</h1>
      <input type="number" onChange={handleInput} value={input} placeholder="0" />
      <button
        onClick={() => {
          const points = Number(input) || 0;
          dispatch({ type: "ADD_POINTS", payload: points });
          setInput("");
        }}
      >
        Add Points
      </button>
      <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>
    </>
  );
}