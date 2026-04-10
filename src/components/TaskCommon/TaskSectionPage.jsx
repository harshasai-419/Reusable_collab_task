import { useContext, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import Popup from 'reactjs-popup';
import { MdDeleteOutline } from 'react-icons/md';
import DashboardHeader from '../DashboardHeader';
import DashboardLeftcon from '../DashboardLeftCon';
import SelectContext from '../../context/SelectContext';
import TaskList from './TaskList';
import TaskAddModal from './TaskAddModal';
import { addTask, addTeam, deleteTeam, getTeams } from './services/tasks';
import '../Dashboard/dashboardIndex.css';
import './taskCard.css';

const TaskSectionPage = ({ status, select, sectionType = 'task' }) => {
  const { setStatus, toggleTask } = useContext(SelectContext);
  const [refreshKey, setRefreshKey] = useState(0);
  const [teams, setTeams] = useState([]);
  const [teamForm, setTeamForm] = useState({ teamName: '', teamLead: '' });
  const [isLoadingTeams, setIsLoadingTeams] = useState(sectionType === 'team');
  const [teamError, setTeamError] = useState('');

  useEffect(() => {
    setStatus(status);
  }, [setStatus, status]);

  useEffect(() => {
    if (sectionType !== 'team') {
      return undefined;
    }

    const loadTeams = async () => {
      try {
        setIsLoadingTeams(true);
        setTeamError('');
        const teamList = await getTeams();
        setTeams(Array.isArray(teamList) ? teamList : []);
      } catch (error) {
        setTeamError('Unable to load teams');
      } finally {
        setIsLoadingTeams(false);
      }
    };

    loadTeams();
    return undefined;
  }, [sectionType, refreshKey]);

  const handleTaskAdd = async (taskData) => {
    await addTask(taskData);
    setRefreshKey((prev) => prev + 1);
  };

  const onChangeTeamField = (event) => {
    const { name, value } = event.target;
    setTeamForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleTeamAdd = async (close) => {
    const teamName = teamForm.teamName.trim();
    const teamLead = teamForm.teamLead.trim();

    if (!teamName || !teamLead) {
      setTeamError('Enter both team name and team lead');
      return;
    }

    try {
      setTeamError('');
      const updatedTeams = await addTeam({ teamName, teamLead });
      setTeams(Array.isArray(updatedTeams) ? updatedTeams : []);
      setTeamForm({ teamName: '', teamLead: '' });
      close();
    } catch (error) {
      setTeamError('Unable to create team');
    }
  };

  const handleTeamDelete = async (teamLead) => {
    try {
      setTeamError('');
      const updatedTeams = await deleteTeam(teamLead);
      setTeams(Array.isArray(updatedTeams) ? updatedTeams : []);
    } catch (error) {
      setTeamError('Unable to delete team');
    }
  };

  if (Cookies.get('jwt_token') === undefined) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="dash-total-con">
      <DashboardHeader />
      <div className="dash-containers">
        <DashboardLeftcon select={select} toggleTask={toggleTask || setStatus} />
        <div className="total-dash-right-con task-section-right-con">
          {sectionType === 'task' && status === 'All' && (
            <div className="task-section-header">
              <h1 className="task-section-title">Tasks</h1>
              <TaskAddModal onSubmit={handleTaskAdd} />
            </div>
          )}

          {sectionType === 'team' && (
            <>
              <div className="task-section-header">
                <h1 className="task-section-title">Teams</h1>
                <Popup
                  modal
                  trigger={<button className="task-button">+ Create Team</button>}
                >
                  {(close) => (
                    <div className="popup-container">
                      <h1 className="tigger-head">Create Team</h1>

                      <label htmlFor="teamName" className="trigger-label-ele">
                        Team Name
                      </label>
                      <input
                        id="teamName"
                        name="teamName"
                        className="trigger-input-ele"
                        value={teamForm.teamName}
                        onChange={onChangeTeamField}
                      />

                      <label htmlFor="teamLead" className="trigger-label-ele">
                        Team Lead
                      </label>
                      <input
                        id="teamLead"
                        name="teamLead"
                        className="trigger-input-ele"
                        value={teamForm.teamLead}
                        onChange={onChangeTeamField}
                      />

                      {teamError && <p className="team-feedback">{teamError}</p>}

                      <div className="trigger-button-con">
                        <button
                          type="button"
                          className="task-trigger-button"
                          onClick={() => {
                            setTeamError('');
                            close();
                          }}
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="submit-trigger-button"
                          onClick={() => handleTeamAdd(close)}
                        >
                          Create
                        </button>
                      </div>
                    </div>
                  )}
                </Popup>
              </div>

              {teamError && !isLoadingTeams && <p className="team-feedback team-page-error">{teamError}</p>}

              {isLoadingTeams ? (
                <div className="team-empty-state">
                  <p className="team-empty-copy">Loading teams...</p>
                </div>
              ) : teams.length === 0 ? (
                <div className="team-empty-state">
                  <p className="team-empty-copy">No teams created yet</p>
                </div>
              ) : (
                <div className="task-items-con">
                  {teams.map((team) => (
                    <div key={`${team.teamName}-${team.teamLead}`} className="task-items-card team-card">
                      <div className="team-card-copy">
                        <h2 className="team-card-name">{team.teamName}</h2>
                        <p className="team-card-label">Team Lead</p>
                        <p className="team-card-lead">{team.teamLead}</p>
                      </div>

                      <button
                        type="button"
                        className="team-delete-button"
                        onClick={() => handleTeamDelete(team.teamLead)}
                      >
                        <MdDeleteOutline />
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {sectionType === 'task' && <TaskList status={status} refreshKey={refreshKey} />}
        </div>
      </div>
    </div>
  );
};

export default TaskSectionPage;
