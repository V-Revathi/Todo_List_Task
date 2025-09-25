// Task sagas for handling async operations
// TODO: Implement saga functions for task management

import { call, put, takeEvery, takeLatest, race, delay } from 'redux-saga/effects';
import { mockApi } from '../../api/mockApi';

import {
	CREATE_TASK_REQUEST,
	CREATE_TASK_SUCCESS,
	CREATE_TASK_FAILURE,
} from '../actions/taskActions';

// TODO: Implement saga functions
// Requirements:
// 1. Handle fetch tasks with error handling
// 2. Handle create task with optimistic updates
// 3. Handle update task with optimistic updates  
// 4. Handle delete task with optimistic updates
// 5. Implement retry logic for failed requests
// 6. Handle race conditions (cancel previous requests)

// TODO: Implement fetchTasksSaga - use call, put, try-catch

// Create Task Saga
function* createTaskSaga(action) {
	try {
		// Call API
		const response = yield call(mockApi.createTask, action.payload);
		if (response.success) {
			yield put({ type: CREATE_TASK_SUCCESS, payload: response.data });
		} else {
			yield put({ type: CREATE_TASK_FAILURE, error: 'Unknown error' });
		}
	} catch (error) {
		yield put({ type: CREATE_TASK_FAILURE, error: error.message });
	}
}

// Watcher saga
export function* watchCreateTask() {
	yield takeEvery(CREATE_TASK_REQUEST, createTaskSaga);
}
// TODO: Implement updateTaskSaga - similar to create
// TODO: Implement deleteTaskSaga - with confirmation handling

// TODO: Export watcher sagas using takeLatest/takeEvery