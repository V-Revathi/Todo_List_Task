//  TASKS 
export const selectAllTasks = (state) => state.tasks.items; // all tasks
export const selectFilteredTasks = (state) => state.tasks.filteredItems; // tasks after filters

//  TASK FORM 
export const selectTaskFormState = (state) => state.taskForm; // { isOpen, mode, taskId }

//  USERS & PROJECTS 
export const selectUsers = (state) => state.users.items;
export const selectProjects = (state) => state.projects.items;


//  LOADING 
export const selectLoading = (state) => state.loading; 
// Example: { tasks: false, users: false }
