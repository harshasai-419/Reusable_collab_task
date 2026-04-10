/* src/components/TaskCommon/TaskEditModal.jsx */
import { useState, useEffect } from 'react';
import Popup from 'reactjs-popup';
import 'reactjs-popup/dist/index.css';
import './taskCard.css';

export function TaskEditModal({ task, isOpen, close, onSave }) {
  const [form, setForm] = useState({
    title: '',
    teamName: '',
    date: '',
    priority: '',
    status: '',
  });

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title,
        teamName: task.teamName,
        date: task.date,
        priority: task.priority,
        status: task.status,
      });
    }
  }, [task]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => onSave({ ...task, ...form });

  if (!isOpen) return null;                      // Popup mounts only when open

  return (
    <Popup open closeOnDocumentClick onClose={close} modal>
      <div className="popup-container">
        <h1 className="tigger-head">Edit Task Details</h1>

        <label htmlFor="taskTitle" className="trigger-label-ele">
          Task Title
        </label>
        <input
          id="taskTitle"
          name="title"
          className="trigger-input-ele"
          value={form.title}
          onChange={handleChange}
        />

        <label htmlFor="teamName" className="trigger-label-ele">
          Assign Task To:
        </label>
        <input
          id="teamName"
          name="teamName"
          className="trigger-input-ele"
          value={form.teamName}
          onChange={handleChange}
        />

        <div className="tigger-input-con">
          <div className="trigger-input-con-ele">
            <label htmlFor="priority" className="trigger-label-ele">
              Priority Level
            </label>
            <select
              id="priority"
              name="priority"
              className="trigger-input-ele"
              value={form.priority}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="Normal">Normal</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="trigger-input-con-ele">
            <label htmlFor="date" className="trigger-label-ele">
              Task Date
            </label>
            <input
              id="date"
              name="date"
              type="date"
              className="trigger-input-ele"
              value={form.date}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="trigger-input-con-ele">
          <label htmlFor="status" className="trigger-label-ele">
            Status Level
          </label>
          <select
            id="status"
            name="status"
            className="trigger-input-ele"
            value={form.status}
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option value="ToDo">To Do</option>
            <option value="InProgress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="trigger-button-con">
          <button type="button" className="task-trigger-button" onClick={close}>
            Cancel
          </button>
          <button type="button" className="submit-trigger-button" onClick={handleSubmit}>
            Submit
          </button>
        </div>
      </div>
    </Popup>
  );
}