// Root saga to combine all task sagas
import { all } from 'redux-saga/effects';
import { watchCreateTask } from './taskSagas';

export default function* rootSaga() {
  yield all([
    watchCreateTask(),
  ]);
}
