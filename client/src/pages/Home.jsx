import { useEffect, useMemo, useState } from 'react';
import api from '../api/axios';
import ItemCard from '../components/ItemCard';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

export default function Home() {
  const [items, setItems] = useState([]);
  const [view, setView] = useState('grid'); // 'grid' | 'table'
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const { user } = useAuth();
  const [favIds, setFavIds] = useState([]);

  const categories = useMemo(() => ['','Health','Audio','Outdoors','Bags','Home','Sport'], []);

  const fetchItems = async () => {
    const { data } = await api.get(`/items`, { params: { q, category } });
    setItems(data);
  };

  const fetchFavs = async () => {
    if (!user) { setFavIds([]); return; }
    const { data } = await api.get('/favorites');
    setFavIds(data.favorites.map(f => f._id));
  };

  useEffect(() => { fetchItems(); }, []);
  useEffect(() => { fetchFavs(); }, [user]);

  const onSearch = async (e) => {
    e.preventDefault();
    await fetchItems();
  };

  const onToggleFav = async (id) => {
    try {
      if (!user) {
        toast.info('יש להתחבר כדי להוסיף למועדפים');
        return;
      }
      await api.post(`/favorites/${id}`);
      await fetchFavs();
      toast.success('עודכן מועדף');
    } catch (e) {
      toast.error('שגיאה בעדכון מועדפים');
    }
  };

  return (
    <div className="container">
      <section className="hero">
        <h1>ברוכים הבאים</h1>
        <p>גלו מוצרים ושמרו למועדפים – לאחר התחברות הנתונים נשמרים בבסיס הנתונים.</p>
      </section>

      <form className="filters" onSubmit={onSearch}>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="חיפוש מוצר..." />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          {categories.map(c => <option key={c} value={c}>{c || 'כל הקטגוריות'}</option>)}
        </select>
        <button className="btn">חיפוש</button>
        <div className="view-toggle">
          <button type="button" className={`btn ${view==='grid'?'':'btn-outline'}`} onClick={() => setView('grid')}>כרטיסיות</button>
          <button type="button" className={`btn ${view==='table'?'':'btn-outline'}`} onClick={() => setView('table')}>טבלה</button>
        </div>
      </form>

      {view === 'grid' ? (
        <div className="grid">
          {items.map(item => (
            <ItemCard key={item._id} item={item} isFav={favIds.includes(item._id)} onToggleFav={onToggleFav} />
          ))}
        </div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>תמונה</th><th>כותרת</th><th>קטגוריה</th><th>מחיר</th><th>פעולות</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item._id}>
                <td><img src={item.imageUrl} alt={`תמונה של ${item.title}`} className="thumb" /></td>
                <td>{item.title}</td>
                <td>{item.category}</td>
                <td>₪{item.price}</td>
                <td>
                  <button className="btn btn-outline" onClick={() => window.location.href=`/items/${item._id}`}>צפייה</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
