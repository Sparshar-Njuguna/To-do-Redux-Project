import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask } from '../redux/tasksSlice';

export default function Task({ task }) {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  return (
    <div>
      <input 
        type="checkbox" 
        checked={task.isDone} 
        onChange={() => dispatch(toggleTask(task.id))} 
      />
      {editMode ? (
        <>
          <input 
            value={newDesc} 
            onChange={(e) => setNewDesc(e.target.value)} 
          />
          <button onClick={() => {
            dispatch(editTask({ id: task.id, description: newDesc }));
            setEditMode(false);
          }}>Save</button>
        </>
      ) : (
        <>
          <span style={{ textDecoration: task.isDone ? 'line-through' : 'none' }}>
            {task.description}
          </span>
          <button onClick={() => setEditMode(true)}>Edit</button>
        </>
      )}
    </div>
  );
}