import { useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

export default function Profile() {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [file, setFile] = useState(null);

  const saveName = async (e) => {
    e.preventDefault();
    const { data } = await api.put('/users/me', { name });
    setUser(data.user);
    toast.success('עודכן');
  };

  const uploadAvatar = async (e) => {
    e.preventDefault();
    if (!file) return;
    const fd = new FormData();
    fd.append('avatar', file);
    const { data } = await api.post('/users/me/avatar', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    setUser(data.user);
    setFile(null);
    toast.success('הועלה');
  };

  return (
    <div className="container form-container">
      <h2>הפרופיל שלי</h2>
      <div style={{display:'flex', gap: 20, alignItems: 'center', marginBottom: 14}}>
        {user?.avatarUrl ? <img src={user.avatarUrl} alt="avatar" style={{width:72, height:72, borderRadius:'50%', objectFit:'cover'}} /> : <div style={{width:72, height:72, borderRadius:'50%', background:'#ddd'}} />}
        <div>{user?.email}</div>
      </div>

      <form className="form" onSubmit={saveName}>
        <label>שם</label>
        <input value={name} onChange={e => setName(e.target.value)} required />
        <button className="btn">עדכון שם</button>
      </form>

      <form className="form" onSubmit={uploadAvatar} style={{marginTop: 12}}>
        <label>אווטאר</label>
        <input type="file" accept="image/*" onChange={e => setFile(e.target.files?.[0] || null)} />
        <button className="btn" disabled={!file}>העלה תמונה</button>
      </form>
    </div>
  );
}
