import {
  ADD_TASK,
  TOGGLE_TASK,
  EDIT_TASK,
  FILTER_TASK,
} from "./actions";

const initialState = {
  tasks: [
    {
      id: 1,
      description: "Apprendre Redux",
      isDone: false,
    },
  ],
  filter: "ALL",
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TASK:
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };

    case TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload
            ? { ...task, isDone: !task.isDone }
            : task
        ),
      };

    case EDIT_TASK:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? {
                ...task,
                description: action.payload.description,
              }
            : task
        ),
      };

    case FILTER_TASK:
      return {
        ...state,
        filter: action.payload,
      };

    default:
      return state;
  }
};

export default reducer;