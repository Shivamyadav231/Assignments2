import { useReducer } from "react";
import { formReducer } from "./reducer";
import './App.css'




const initialState: FormState = { name: "", email: "" };

function App() {
  const [state, dispatch] = useReducer(formReducer, initialState);

  const isValid = state.name.length > 2 && state.email.includes("@");

  return (
    <div>
      <h1>Assignment 2</h1>

      <input
        type="text"
        placeholder="Name"
        value={state.name}
        onChange={(e) =>
          dispatch({ type: "update_name", payload: e.target.value })
        }
      />

      <br />

      <input
        type="email"
        placeholder="Email"
        value={state.email}
        onChange={(e) =>
          dispatch({ type: "update_email", payload: e.target.value })
        }
      />

      <br />

      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>

      <h3>Live Preview:</h3>
      <p>Name: {state.name}</p>
      <p>Email: {state.email}</p>

      {!isValid && <p style={{ color: "red" }}>Validation failed </p>}
      {isValid && <p style={{ color: "green" }}>Form is valid </p>}
    </div>
  );
}

export default App;
