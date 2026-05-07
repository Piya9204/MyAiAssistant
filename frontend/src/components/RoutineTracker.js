import React, { useState, useEffect } from 'react';
import { FiPlus, FiCheck, FiX } from 'react-icons/fi';
import './RoutineTracker.css';

/**
 * RoutineTracker Component
 * 
 * This component allows users to:
 * - Add daily routine tasks
 * - Mark tasks as complete
 * - Track their progress over time
 * - View their routine history
 */
const RoutineTracker = () => {
  const [routines, setRoutines] = useState([]);
  const [newRoutine, setNewRoutine] = useState('');
  const [today, setToday] = useState(new Date().toDateString());

  // Load routines from localStorage on component mount
  useEffect(() => {
    const savedRoutines = localStorage.getItem('routines');
    if (savedRoutines) {
      try {
        setRoutines(JSON.parse(savedRoutines));
      } catch (error) {
        console.error('Error loading routines:', error);
      }
    }
  }, []);

  // Save routines to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('routines', JSON.stringify(routines));
  }, [routines]);

  const handleAddRoutine = (e) => {
    e.preventDefault();
    if (!newRoutine.trim()) return;

    const routine = {
      id: Date.now(),
      text: newRoutine.trim(),
      completed: false,
      date: today,
      createdAt: new Date().toISOString(),
    };

    setRoutines((prev) => [...prev, routine]);
    setNewRoutine('');
  };

  const handleToggleComplete = (id) => {
    setRoutines((prev) =>
      prev.map((routine) =>
        routine.id === id
          ? { ...routine, completed: !routine.completed }
          : routine
      )
    );
  };

  const handleDeleteRoutine = (id) => {
    setRoutines((prev) => prev.filter((routine) => routine.id !== id));
  };

  // Filter routines for today
  const todayRoutines = routines.filter((routine) => routine.date === today);
  const completedCount = todayRoutines.filter((r) => r.completed).length;
  const totalCount = todayRoutines.length;
  const progressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="routine-container">
      <div className="routine-header">
        <h2>Daily Routine Tracker</h2>
        <p>Track your daily habits and stay consistent with your goals</p>
      </div>

      <div className="routine-stats">
        <div className="stat-card">
          <div className="stat-value">{completedCount}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{totalCount}</div>
          <div className="stat-label">Total Tasks</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{Math.round(progressPercentage)}%</div>
          <div className="stat-label">Progress</div>
        </div>
      </div>

      <div className="progress-bar-container">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      <form onSubmit={handleAddRoutine} className="add-routine-form">
        <input
          type="text"
          value={newRoutine}
          onChange={(e) => setNewRoutine(e.target.value)}
          placeholder="Add a new routine task (e.g., Morning workout, Read for 30 min)"
          className="routine-input"
        />
        <button type="submit" className="add-button">
          <FiPlus /> Add Task
        </button>
      </form>

      <div className="routine-list">
        <h3 className="routine-list-title">Today's Tasks ({today})</h3>
        {todayRoutines.length === 0 ? (
          <div className="empty-state">
            <p>No tasks for today. Add one to get started!</p>
          </div>
        ) : (
          <div className="routine-items">
            {todayRoutines.map((routine) => (
              <div
                key={routine.id}
                className={`routine-item ${routine.completed ? 'completed' : ''}`}
              >
                <button
                  className="complete-button"
                  onClick={() => handleToggleComplete(routine.id)}
                  title={routine.completed ? 'Mark as incomplete' : 'Mark as complete'}
                >
                  <FiCheck />
                </button>
                <span className="routine-text">{routine.text}</span>
                <button
                  className="delete-button"
                  onClick={() => handleDeleteRoutine(routine.id)}
                  title="Delete task"
                >
                  <FiX />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RoutineTracker;


