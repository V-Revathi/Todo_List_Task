// Reducer for loading state 
const initialState = {
  tasks: false,
  users: false,
  projects: false
};

export default function loadingReducer(state = initialState, action) {
  switch (action.type) {
    default:
      return state;
  }
}
