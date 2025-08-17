import { useEffect, useState } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  const fetchFavs = async () => {
    try {
      const { data } = await api.get('/favorites');
      setFavorites(data.favorites);
    } catch (e) {
      toast.error('שגיאה בטעינת מועדפים');
    }
  };

  useEffect(() => { fetchFavs(); }, []);

  const remove = async (id) => {
    await api.delete(`/favorites/${id}`);
    await fetchFavs();
  };

  return (
    <div className="container">
      <h2>המועדפים שלי</h2>
      {favorites.length === 0 ? <p>אין פריטים מועדפים עדיין.</p> : (
        <div className="grid">
          {favorites.map(item => (
            <div key={item._id} className="card">
              <img src={item.imageUrl} alt={`תמונה של ${item.title}`} />
              <div className="card-body">
                <h3>{item.title}</h3>
                <p className="muted">{item.category} · ₪{item.price}</p>
                <p>{item.description}</p>
                <button className="btn btn-outline" onClick={() => remove(item._id)}>הסר מהמועדפים</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
