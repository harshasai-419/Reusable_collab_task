import './DashLeftIndex.css';
import { MdDashboard } from 'react-icons/md';
import { FaTasks, FaTrash } from 'react-icons/fa';
import { GrInProgress } from 'react-icons/gr';
import { RiCalendarTodoLine, RiTeamFill } from 'react-icons/ri';
import { IoMdSettings } from 'react-icons/io';
import { SiTicktick } from 'react-icons/si';
import { Link } from 'react-router-dom';

const taskMenuItems = [
  { key: 'dashboard', label: 'Dashboard', path: '/', icon: <MdDashboard /> },
  { key: 'All', label: 'Tasks', path: '/tasks', icon: <FaTasks /> },
  { key: 'Completed', label: 'Completed', path: '/completed', icon: <SiTicktick /> },
  { key: 'InProgress', label: 'In Progress', path: '/inprogress', icon: <GrInProgress /> },
  { key: 'ToDo', label: 'To Do', path: '/todo', icon: <RiCalendarTodoLine /> },
  { key: 'Trash', label: 'Trash', path: '/trash', icon: <FaTrash /> },
];

const topPages = [{ key: 'team', label: 'Teams', path: '/team', icon: <RiTeamFill /> }];
const bottomPages = [{ key: 'settings', label: 'Settings', path: '/settings', icon: <IoMdSettings /> }];

const DashboardLeftcon = ({ select = 'All', toggleTask = () => {} }) => {
  const renderLink = ({ key, label, path, icon }, isTaskItem = false) => {
    const isSelected = select === key;
    const wrapperClass = isSelected ? 'select-dash-left-icon' : 'dash-left-icon';
    const itemClass = isSelected ? 'select-left-link-item' : 'left-link-item';
    const handleClick = () => {
      if (isTaskItem && key !== 'dashboard') {
        toggleTask(key);
      }
    };

    return (
      <Link key={`${label}-${key}`} className={wrapperClass} to={path} onClick={handleClick}>
        <span className={itemClass}>{icon}</span>
        <span className={itemClass}>{label}</span>
      </Link>
    );
  };

  return (
    <div className="dash-left-con">
      <div className="dash-left-top">
        {taskMenuItems.map((item) => renderLink(item, true))}
        {topPages.map((item) => renderLink(item))}
      </div>
      <div className="dash-left-bottom">
        {bottomPages.map((item) => renderLink(item))}
      </div>
    </div>
  );
};

export default DashboardLeftcon;
