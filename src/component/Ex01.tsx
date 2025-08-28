import { useReducer } from "react";
type State = {
  count: number;
};

type Action = {
  type: "INCREASE";
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "INCREASE":
      return { count: state.count + 1 };
    default:
      return state;
  }
};

export default function Ex01() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <div>
      <h3>{state.count}</h3>
      <button onClick={() => dispatch({ type: "INCREASE" })}>Increase</button>
    </div>
  );
}
