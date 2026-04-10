/* replace the whole icon import block */
import { useState } from 'react';
import Popup from 'reactjs-popup';
import { TaskEditModal } from './TaskEditModal';

import {
  HiOutlineDotsHorizontal,
} from 'react-icons/hi';
import { IoDuplicateSharp } from 'react-icons/io5';
import {
  MdOutlineDelete,
  MdOutlineLowPriority,
  MdOutlineCalendarMonth,
} from 'react-icons/md';
import { PiSubtitlesFill } from 'react-icons/pi';
import { IoPeopleCircleSharp } from 'react-icons/io5';


// If you opted for a separate TaskMenu, import that instead of the inline Popup
// import { TaskMenu } from './TaskMenu';
import 'reactjs-popup/dist/index.css';
import './taskCard.css';

export default function TaskCard({
  task,
  onDelete,     // (id) => void
  onDuplicate,  // (id) => void
  onEdit,       // (task) => void
  onRestore,    // (id) => void
  onPermanentDelete, // (id) => void
}) {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const isTrashCard = task.status === 'Trash';

  // ----- helpers -------------------------------------------------------------
  const statusIcon = {
    ToDo: <div className="todo-status-color" />,
    InProgress: <div className="inProgress-status-color" />,
    Completed: <div className="completed-status-color" />,
    Trash: <div className="trash-status-color" />,
  }[task.status] ?? <div className="todo-status-color" />;

  const statusText =
    task.status === 'Trash'
      ? 'Trash'
      : task.status === 'ToDo'
      ? 'To Do'
      : task.status === 'InProgress'
      ? 'In Progress'
      : 'Completed';

  // --------------------------------------------------------------

  return (
    <div className="task-items-card">
      {/* ----- 1. Menu / pop‑up ------------------------------------ */}
      <div className="task-card-dots">
        <div className="task-card-status-con">
          {statusIcon}
          <h1 className="task-status-head">{statusText}</h1>
        </div>

        <Popup
          trigger={
            <button className="task-head dots-button">
              <HiOutlineDotsHorizontal className="dots-icon" />
            </button>
          }
          position="bottom left"
        >
          {(close) => (
            <div className="task-dots-card">
              <div className="dup-con">
                {isTrashCard ? (
                  <>
                    <button className="task-dup-icon">
                      <IoDuplicateSharp />
                    </button>
                    <button
                      className="task-dot-button"
                      onClick={() => {
                        onRestore(task.id);
                        close();
                      }}
                    >
                      Restore
                    </button>
                  </>
                ) : (
                  <>
                    <button className="task-dup-icon">
                      <IoDuplicateSharp />
                    </button>
                    <button
                      className="task-dot-button"
                      onClick={() => {
                        onDuplicate(task.id);
                        close();
                      }}
                    >
                      Duplicate
                    </button>
                  </>
                )}
              </div>

              <div className="dup-con">
                <button className="task-delete-icon">
                  <MdOutlineDelete className="delete-icon-self" />
                </button>
                <button
                  className="task-dot-button"
                  onClick={() => {
                    if (isTrashCard) {
                      onPermanentDelete(task.id);
                    } else {
                      onDelete(task.id);
                    }
                    close();
                  }}
                >
                  {isTrashCard ? 'Delete Permanently' : 'Delete'}
                </button>
              </div>
            </div>
          )}
        </Popup>
      </div>

      {/* ----- 2. Content -------------------------------------------- */}
      <div className="task-card-icon-con">
        <h1 className="task-card-head">
          <MdOutlineLowPriority className="task-card-icon" />
        </h1>
        <h1 className="task-card-head">{task.priority}</h1>
      </div>

      <div className="task-card-icon-con">
        <h1 className="task-card-head">
          <PiSubtitlesFill className="task-card-icon" />
        </h1>
        <h1 className="task-card-head">{task.title}</h1>
      </div>

      <div className="task-card-icon-con">
        <h1 className="task-card-head">
          <IoPeopleCircleSharp className="task-card-icon" />
        </h1>
        <h1 className="task-card-head">{task.teamName}</h1>
      </div>

      <div className="task-card-icon-con">
        <h1 className="task-card-head">
          <MdOutlineCalendarMonth />
        </h1>
        <h1 className="task-card-head">{task.date}</h1>
      </div>

      {/* ----- 3. Edit modal ------------------------------------------ */}
      {!isTrashCard && (
        <div className="pop-edit-button">
          <TaskEditModal
            task={task}
            isOpen={isEditOpen}
            close={() => setIsEditOpen(false)}
            onSave={(updated) => {
              onEdit(updated);
              setIsEditOpen(false);
            }}
          />
          <button onClick={() => setIsEditOpen(true)} className="task-button">
            Edit Details
          </button>
        </div>
      )}
    </div>
  );
}
