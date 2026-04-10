import { useState } from 'react';
import Popup from 'reactjs-popup';
import 'reactjs-popup/dist/index.css';
import './taskCard.css';

export default function TaskAddModal({ onSubmit }) {
  const [form, setForm] = useState({
    title: '',
    teamName: '',
    date: '',
    priority: '',
  });

  const onChangeField = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submitTask = (close) => {
    const { title, teamName, date, priority } = form;
    if (!title.trim() || !teamName.trim() || !date || !priority) {
      alert('Please fill all fields');
      return;
    }

    onSubmit({
      title: title.trim(),
      teamName: teamName.trim(),
      date,
      priority,
    }).then(() => {
      setForm({ title: '', teamName: '', date: '', priority: '' });
      close();
    });
  };

  return (
    <Popup
      modal
      trigger={<button className="task-button">+ Add Task</button>}
    >
      {(close) => (
        <div className="popup-container">
          <h1 className="tigger-head">Add Task</h1>

          <label htmlFor="taskTitle" className="trigger-label-ele">
            Task Title
          </label>
          <input
            id="taskTitle"
            name="title"
            className="trigger-input-ele"
            value={form.title}
            onChange={onChangeField}
          />

          <label htmlFor="teamName" className="trigger-label-ele">
            Assign Task To
          </label>
          <input
            id="teamName"
            name="teamName"
            className="trigger-input-ele"
            value={form.teamName}
            onChange={onChangeField}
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
                onChange={onChangeField}
              >
                <option value="">Select</option>
                <option value="Normal">Normal</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div className="trigger-input-con-ele">
              <label htmlFor="taskDate" className="trigger-label-ele">
                Task Date
              </label>
              <input
                id="taskDate"
                name="date"
                type="date"
                className="trigger-input-ele"
                value={form.date}
                onChange={onChangeField}
              />
            </div>
          </div>

          <div className="trigger-button-con">
            <button type="button" className="task-trigger-button" onClick={close}>
              Cancel
            </button>
            <button
              type="button"
              className="submit-trigger-button"
              onClick={() => submitTask(close)}
            >
              Submit
            </button>
          </div>
        </div>
      )}
    </Popup>
  );
}
