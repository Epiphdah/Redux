import { useDispatch } from "react-redux";
import {
  toggleTask,
  editTask,
} from "../redux/actions";

function Task({ task }) {
  const dispatch = useDispatch();

  const handleEdit = () => {
    const newDescription = prompt(
      "Modifier la tâche",
      task.description
    );

    if (newDescription) {
      dispatch(
        editTask(task.id, newDescription)
      );
    }
  };

  return (
    <div className="task-card">
      <div>
        <h3
          style={{
            textDecoration: task.isDone
              ? "line-through"
              : "none",
          }}
        >
          {task.description}
        </h3>

        <span
          className={
            task.isDone
              ? "status done"
              : "status pending"
          }
        >
          {task.isDone
            ? "✔ Terminée"
            : "⏳ En cours"}
        </span>
      </div>

      <div className="task-actions">
        <button
          className="done-btn"
          onClick={() =>
            dispatch(toggleTask(task.id))
          }
        >
          {task.isDone
            ? "Annuler"
            : "Terminer"}
        </button>

        <button
          className="edit-btn"
          onClick={handleEdit}
        >
          Modifier
        </button>
      </div>
    </div>
  );
}

export default Task;