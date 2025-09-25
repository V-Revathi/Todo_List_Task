// Dynamic Task Form Component
// TODO: Implement complex form with React Hook Form

import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { TASK_TYPES, PRIORITIES, BUG_SEVERITIES ,mockUsers,mockProjects} from '../api/mockApi';

// TODO: Implement TaskForm component
// Requirements:
// 1. Dynamic fields based on task type
// 2. Form validation with custom rules
// 3. Field arrays for subtasks and acceptance criteria
// 4. Integration with Redux for data and state
// 5. Auto-save functionality
// 6. File attachment simulation


const TaskForm = ({ 
  isOpen, 
  mode, // 'create' or 'edit'
  initialData = null,
  onSubmit,
  onClose,
  users = [],
  projects = [],
  loading = false 
}) => {
  // Setup React Hook Form
  const { register, handleSubmit, formState: { isValid } } = useForm({
    mode: 'onChange',
    defaultValues: initialData || {}
  });

  // TODO: Setup useFieldArray for subtasks and acceptance criteria

  // TODO: Render dynamic fields based on task type
  const renderDynamicFields = () => {
    // Switch based on task type to show different fields
    // Bug: severity, stepsToReproduce
    // Feature: businessValue, acceptanceCriteria (array)
    // Enhancement: currentBehavior, proposedBehavior
    // Research: researchQuestions (array), expectedOutcomes

    return <div>TODO: Implement dynamic fields</div>;
  };

  if (!isOpen) return null;

  return (
    <div className="task-form-overlay">
      <div className="task-form">
        <div className="task-form-header">
          <h2>{mode === 'create' ? 'Create New Task' : 'Edit Task'}</h2>
          <button onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* TODO: Implement form fields */}

          {/* Basic Fields */}
          <div className="form-group">
            <label>Title *</label>
            {/* TODO: Add title input with validation */}
            <input
              type="text"
              {...register('title', { required: true })}
              placeholder="Enter task title"
              required
            />
          </div>
          <div className="form-group">
            <label>Task Type *</label>
            {/* TODO: Add task type dropdown */}
            <select {...register('taskType', { required: true })} required>
              <option value="">Select type</option>
              {TASK_TYPES && TASK_TYPES.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Priority *</label>
            {/* TODO: Add priority dropdown */}
            <select {...register('priority', { required: true })} required>
              <option value="">Select priority</option>
              {PRIORITIES && PRIORITIES.map(priority => (
                <option key={priority} value={priority}>{priority}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Project</label>
            {/* TODO: Add project dropdown */}
            <select {...register('projectId')}>
              <option value="">Select project</option>
              {mockProjects && mockProjects.map(project => (
                <option key={project.id} value={project.id}>{project.name}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Assignee</label>
            {/* TODO: Add assignee dropdown (filtered by project) */}
            <select {...register('assigneeId')}>
              <option value="">Select assignee</option>
              {mockUsers && mockUsers.map(user => (
                <option key={user.id} value={user.id}>{user.name}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              {...register('description')}
              placeholder="Enter description"
              rows={3}
            />
          </div>
          <div className="form-group">
            <label>Due Date</label>
            <input
              type="date"
              {...register('dueDate')}
            />
          </div>
          {/* Dynamic Fields */}
          {renderDynamicFields()}
          {/* Subtasks */}
          <div className="form-group">
            <label>Subtasks</label>
            {/* TODO: Implement field array for subtasks */}
          </div>
          {/* Form Actions */}
          <div className="form-actions">
            <button type="button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" disabled={loading || !isValid}>
              {loading ? 'Saving...' : mode === 'create' ? 'Create Task' : 'Update Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;