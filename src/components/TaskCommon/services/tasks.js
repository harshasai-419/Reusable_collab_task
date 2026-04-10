/* src/components/TaskCommon/services/tasks.js */
const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export async function getTasksByStatus(status) {
  if (String(status).toLowerCase() === 'trash') {
    const trashRes = await fetch(`${BASE}/trash`, { cache: 'no-store' });
    if (!trashRes.ok) throw new Error('Failed to fetch trash tasks');
    return trashRes.json();
  }

  const res = await fetch(`${BASE}/getTasks`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch tasks');
  const allTasks = await res.json();

  if (status === 'All') return allTasks;
  return allTasks.filter((task) => task.status === status);
}

export async function deleteTask(id) {
  const res = await fetch(`${BASE}/delete`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ taskId: id }),
  });
  if (!res.ok) throw new Error('Delete failed');
  return res.json();
}

export async function duplicateTask(id) {
  const res = await fetch(`${BASE}/duplicate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ taskId: id }),
  });
  if (!res.ok) throw new Error('Duplicate failed');
  return res.json();
}

export async function updateTask(id, data) {
  const res = await fetch(`${BASE}/editTask`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...data, taskId: id }),
  });
  if (!res.ok) throw new Error('Update failed');
  return res.json();
}

export async function addTask(data) {
  const res = await fetch(`${BASE}/addTask`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Add failed');
  return res.json();
}

export async function restoreTask(id) {
  const res = await fetch(`${BASE}/restoreTask`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ trashId: id }),
  });
  if (!res.ok) throw new Error('Restore failed');
  return res.json();
}

export async function deleteTaskPermanently(id) {
  const res = await fetch(`${BASE}/TrashTask`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ trashId: id }),
  });
  if (!res.ok) throw new Error('Permanent delete failed');
  return res.json();
}

export async function getTeams() {
  const res = await fetch(`${BASE}/getTeam`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch teams');
  return res.json();
}

export async function addTeam(data) {
  const res = await fetch(`${BASE}/addTeam`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create team');
  return res.json();
}

export async function deleteTeam(teamLead) {
  const res = await fetch(`${BASE}/deleteTeam?teamLead=${encodeURIComponent(teamLead)}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete team');
  return res.json();
}
