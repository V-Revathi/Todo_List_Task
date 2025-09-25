// UI action creators
// TODO: Implement UI state management actions

// Action Types
export const OPEN_TASK_FORM = 'OPEN_TASK_FORM';
export const CLOSE_TASK_FORM = 'CLOSE_TASK_FORM';
export const SET_FORM_MODE = 'SET_FORM_MODE';

export const SET_FILTERS = 'SET_FILTERS';
export const CLEAR_FILTERS = 'CLEAR_FILTERS';
export const SET_SEARCH = 'SET_SEARCH';

export const SET_LOADING = 'SET_LOADING';
export const SET_ERROR = 'SET_ERROR';
export const CLEAR_ERROR = 'CLEAR_ERROR';


// Task form open/close actions
export const openTaskForm = (mode = 'create', taskId = null) => ({
	type: OPEN_TASK_FORM,
	payload: { mode, taskId }
});

export const closeTaskForm = () => ({
	type: CLOSE_TASK_FORM
});