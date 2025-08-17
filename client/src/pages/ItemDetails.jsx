import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { toast } from 'react-toastify';

export default function ItemDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    const fetchOne = async () => {
      try{
        const { data } = await api.get(`/items/${id}`);
        setItem(data);
      } catch (e) {
        toast.error('שגיאה בטעינת הפריט');
      }
    };
    fetchOne();
  }, [id]);

  if (!item) return null;
  const out = item.stock === 0;

  return (
    <div className="container">
      <div className="details">
        <img src={item.imageUrl} alt={`תמונה של ${item.title}`} />
        <div>
          <h2>{item.title}</h2>
          <p className="muted">{item.category} · ₪{item.price} · {out ? 'אזל מהמלאי' : `מלאי: ${item.stock}`}</p>
          <p>{item.description}</p>
        </div>
      </div>
    </div>
  );
}
