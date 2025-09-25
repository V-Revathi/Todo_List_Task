// Main Dashboard Component
// TODO: Implement the main container component

import React, { useState , useEffect} from 'react';
import { useSelector, useDispatch } from 'react-redux';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import FilterBar from './FilterBar';



// TODO: Import selectors and actions
import { 
  selectAllTasks,
  // selectFilteredTasks,
  selectTaskFormState,
  selectUsers,
  selectProjects,
  // selectFilters,
  selectLoading,
  // selectErrors
} from '../store/selectors';

import { createTaskRequest } from '../store/actions/taskActions';

import {
  openTaskForm,
  closeTaskForm,
} from '../store/actions/uiActions';

const TaskDashboard = () => {
  const dispatch = useDispatch();
  const tasks = useSelector(selectAllTasks);
  const taskForm = useSelector(selectTaskFormState);
  const users = useSelector(selectUsers);
  const projects = useSelector(selectProjects);
  const loading = useSelector(selectLoading);

  // TODO: Connect to Redux state using useSelector
  
  // TODO: Fetch initial data on component mount
  
  // TODO: Refetch tasks when filters change

  // TODO: Implement event handlers
  const handleCreateTask = () => {
    dispatch(openTaskForm('create'));
  };

  const handleEditTask = (taskId) => {
    // TODO: Dispatch open form action for edit mode
  };

  const handleDeleteTask = (taskId) => {
    // TODO: Show confirmation and dispatch delete action
  };

  const handleFormSubmit = (formData) => {
    if (taskForm.mode === 'create') {
      dispatch(createTaskRequest(formData));
    } else {
      // TODO: dispatch updateTaskRequest
    }
  };

  useEffect(() => {
    // Close form if a new task was added and form is open in create mode
    if (taskForm.isOpen && taskForm.mode === 'create') {
      // Find the latest created task (assume last in array)
      if (tasks.length > 0) {
        // If the form is open and the last task matches the form data, close
        // For now, just close on any new task
        dispatch(closeTaskForm());
      }
    }
    // eslint-disable-next-line
  }, [tasks.length]);

  const handleFormClose = () => {
    // TODO: clear localStorage if needed
    dispatch(closeTaskForm());

  };

  // const handleFiltersChange = (newFilters) => {
  //   // TODO: Dispatch filter change action
  // };

  return (
    <div className="task-dashboard">
      <header className="dashboard-header">
        <h1>Task Management Dashboard</h1>
        <button 
          className="create-task-btn"
          onClick={handleCreateTask}
        >
          + Create Task
        </button>
      </header>

      {/* TODO: Show error messages */}
      {/* {errors.tasks && (
        <div className="error-banner">
          Error: {errors.tasks}
        </div>
      )} */}

      <FilterBar
        // filters={filters}
        // projects={projects}
        // users={users}
        // onFiltersChange={handleFiltersChange}
      />

      <TaskList
        tasks={tasks}
        loading={loading.tasks}
        onEditTask={handleEditTask}
        onDeleteTask={handleDeleteTask}
      />

      {taskForm.isOpen && (<TaskForm
        isOpen={taskForm.isOpen}
        mode={taskForm.mode}
        initialData={taskForm.taskId ? tasks.find(t => t.id === taskForm.taskId) : null}
        users={users}
        projects={projects}
        loading={loading.tasks}
        onSubmit={handleFormSubmit}
        onClose={handleFormClose}
      />) }
    </div>
  );
};

export default TaskDashboard;