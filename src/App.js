import "./App.css";

import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

import { useDispatch } from "react-redux";
import { filterTask } from "./redux/actions";

function App() {
  const dispatch = useDispatch();

  return (
    <div className="app">
      <h1 className="title">
        RED & BLACK TODO
      </h1>

      <AddTask />

      <div className="filters">
        <button
          className="filter-btn"
          onClick={() =>
            dispatch(filterTask("ALL"))
          }
        >
          Toutes
        </button>

        <button
          className="filter-btn"
          onClick={() =>
            dispatch(filterTask("DONE"))
          }
        >
          Terminées
        </button>

        <button
          className="filter-btn"
          onClick={() =>
            dispatch(filterTask("NOT_DONE"))
          }
        >
          En cours
        </button>
      </div>

      <ListTask />
    </div>
  );
}

export default App;