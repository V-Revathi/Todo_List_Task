// Reducer for task form UI state
import { OPEN_TASK_FORM, CLOSE_TASK_FORM } from '../actions/uiActions';

const initialState = {
  isOpen: false,
  mode: 'create',
  taskId: null
};

export default function taskFormReducer(state = initialState, action) {
  switch (action.type) {
    case OPEN_TASK_FORM:
      return {
        ...state,
        isOpen: true,
        mode: action.payload?.mode || 'create',
        taskId: action.payload?.taskId || null
      };
    case CLOSE_TASK_FORM:
      return initialState;
    default:
      return state;
  }
}
