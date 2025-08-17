import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { toast } from 'react-toastify';

const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-]).{8,}$/;

export default function ResetPassword() {
  const { token } = useParams();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const nav = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) return toast.error('הסיסמאות אינן תואמות');
    if (!passRegex.test(password)) return toast.error('הסיסמה לא עומדת בקריטריונים');
    try {
      await api.post('/auth/reset', { token, password });
      toast.success('סיסמה עודכנה, ניתן להתחבר');
      nav('/login');
    } catch (e) {
      toast.error(e.response?.data?.error || 'שגיאה באיפוס');
    }
  };

  return (
    <div className="container form-container">
      <h2>קביעת סיסמה חדשה</h2>
      <form className="form" onSubmit={onSubmit}>
        <label>סיסמה חדשה</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <label>אישור סיסמה</label>
        <input type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} required />
        <button className="btn">עדכון סיסמה</button>
      </form>
    </div>
  );
}
