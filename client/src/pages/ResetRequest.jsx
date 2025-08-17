import { useState } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';

export default function ResetRequest() {
  const [email, setEmail] = useState('');
  const onSubmit = async (e) => {
    e.preventDefault();
    await api.post('/auth/forgot', { email });
    toast.success('אם המייל קיים, נשלחה הודעה עם קישור לאיפוס');
  };
  return (
    <div className="container form-container">
      <h2>איפוס סיסמה</h2>
      <form className="form" onSubmit={onSubmit}>
        <label>אימייל</label>
        <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <button className="btn">שלח קישור</button>
      </form>
    </div>
  );
}
