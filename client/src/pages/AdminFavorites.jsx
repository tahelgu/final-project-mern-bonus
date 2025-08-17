import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function AdminFavorites() {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    (async () => {
      const { data } = await api.get('/admin/favorites-stats');
      setStats(data);
    })();
  }, []);

  return (
    <div className="container">
      <h2>סטטיסטיקת מועדפים</h2>
      <table className="table">
        <thead>
          <tr><th>תמונה</th><th>כותרת</th><th>קטגוריה</th><th>מלאי</th><th>פייבוריטים</th></tr>
        </thead>
        <tbody>
          {stats.map(s => (
            <tr key={s._id}>
              <td><img src={s.imageUrl} alt={`תמונה של ${s.title}`} className="thumb" /></td>
              <td>{s.title}</td>
              <td>{s.category}</td>
              <td>{s.stock}</td>
              <td>{s.favoriteCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
