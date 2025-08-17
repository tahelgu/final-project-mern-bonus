import { useState } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const passwordHint = 'לפחות 8 תווים, אות גדולה, אות קטנה, מספר ותו מיוחד (!@#$%^&*()_-)';
const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-]).{8,}$/;

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      toast.error('הסיסמאות אינן תואמות');
      return;
    }
    if (!passRegex.test(password)) {
      toast.error(passwordHint);
      return;
    }
    try {
      const { data } = await api.post('/auth/register', { name, email, password });
      localStorage.setItem('token', data.token);
      toast.success('נרשמת בהצלחה');
      navigate('/');
    } catch (e) {
      toast.error(e.response?.data?.error || 'שגיאה בהרשמה');
    }
  };

  return (
    <div className="container form-container">
      <h2>הרשמה</h2>
      <form onSubmit={onSubmit} className="form">
        <label>שם מלא</label>
        <input value={name} onChange={e => setName(e.target.value)} required minLength={2} />
        <label>אימייל</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        <label>סיסמה</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder={passwordHint} />
        <label>אישור סיסמה</label>
        <input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} required />
        <button className="btn">הרשמה</button>
      </form>
    </div>
  );
}
