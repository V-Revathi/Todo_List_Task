// Reducer for tasks 
import {
  CREATE_TASK_SUCCESS
} from '../actions/taskActions';

let initialTasks = [];
if (typeof window !== 'undefined') {
  initialTasks = [];
}
const initialState = {
  items: initialTasks,
  filteredItems: initialTasks
};

export default function tasksReducer(state = initialState, action) {
  switch (action.type) {
    case CREATE_TASK_SUCCESS:
      return {
        ...state,
        items: [...state.items, action.payload],
        filteredItems: [...state.filteredItems, action.payload]
      };
    default:
      return state;
  }
}
