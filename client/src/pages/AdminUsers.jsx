import { useEffect, useState } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const { data } = await api.get('/admin/users');
    setUsers(data);
  };

  useEffect(() => { fetchUsers(); }, []);

  const onRole = async (id, role) => {
    await api.put(`/admin/users/${id}/role`, { role });
    toast.success('עודכן');
    await fetchUsers();
  };

  const onDelete = async (id) => {
    if (!confirm('למחוק משתמש זה?')) return;
    await api.delete(`/admin/users/${id}`);
    toast.success('נמחק');
    await fetchUsers();
  };

  return (
    <div className="container">
      <h2>ניהול משתמשים</h2>
      <table className="table">
        <thead>
          <tr><th>שם</th><th>אימייל</th><th>הרשאה</th><th>אווטאר</th><th>פעולות</th></tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <select value={u.role} onChange={e => onRole(u._id, e.target.value)}>
                  <option value="user">user</option>
                  <option value="admin">admin</option>
                </select>
              </td>
              <td>{u.avatarUrl ? <img src={u.avatarUrl} alt="avatar" className="thumb" /> : '-'}</td>
              <td><button className="btn btn-outline" onClick={() => onDelete(u._id)}>מחיקה</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
