import { useState } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      const me = await api.get('/auth/me');
      setUser(me.data.user);
      toast.success('התחברת בהצלחה');
      navigate('/');
    } catch (e) {
      toast.error(e.response?.data?.error || 'שגיאה בהתחברות');
    }
  };

  return (
    <div className="container form-container">
      <h2>התחברות</h2>
      <form onSubmit={onSubmit} className="form">
        <label>אימייל</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        <label>סיסמה</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        <button className="btn">התחבר</button>
      </form>
      <p>אין לך חשבון? <Link to="/register">להרשמה</Link></p>
    </div>
  );
}
