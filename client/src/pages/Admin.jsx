import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { toast } from 'react-toastify';

const emptyForm = { title: '', description: '', imageUrl: '', category: '', price: 0, stock: 0 };

export default function Admin() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const fetchItems = async () => {
    const { data } = await api.get('/items');
    setItems(data);
  };

  useEffect(() => { fetchItems(); }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/items/${editingId}`, form);
        toast.success('עודכן בהצלחה');
      } else {
        await api.post('/items', form);
        toast.success('נוצר בהצלחה');
      }
      setForm(emptyForm);
      setEditingId(null);
      await fetchItems();
    } catch (e) {
      toast.error(e.response?.data?.error || 'שגיאה בשמירה');
    }
  };

  const onEdit = (item) => {
    setForm({ title: item.title, description: item.description, imageUrl: item.imageUrl, category: item.category, price: item.price, stock: item.stock });
    setEditingId(item._id);
  };

  const onDelete = async (id) => {
    if (!confirm('למחוק פריט זה?')) return;
    await api.delete(`/items/${id}`);
    toast.success('נמחק');
    await fetchItems();
  };

  return (
    <div className="container">
      <h2>ניהול תכנים</h2>

      <div className="admin-links" style={{display:'flex', gap: '10px', marginBottom: 12}}>
        <Link to="/admin/users" className="btn btn-outline">ניהול משתמשים</Link>
        <Link to="/admin/favorites" className="btn btn-outline">סטטיסטיקת מועדפים</Link>
      </div>

      <form className="form" onSubmit={onSubmit}>
        <div className="grid-2">
          <div>
            <label>כותרת</label>
            <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required minLength={2} />
          </div>
          <div>
            <label>קטגוריה</label>
            <input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} required />
          </div>
          <div>
            <label>תמונה (URL)</label>
            <input value={form.imageUrl} onChange={e => setForm({ ...form, imageUrl: e.target.value })} required />
          </div>
          <div>
            <label>מחיר</label>
            <input type="number" min="0" value={form.price} onChange={e => setForm({ ...form, price: Number(e.target.value) })} />
          </div>
          <div>
            <label>מלאי</label>
            <input type="number" min="0" value={form.stock} onChange={e => setForm({ ...form, stock: Number(e.target.value) })} />
          </div>
        </div>
        <label>תיאור</label>
        <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required rows={4} />
        <button className="btn">{editingId ? 'עדכון' : 'יצירה'}</button>
        {editingId && <button className="btn btn-outline" type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}>ביטול עריכה</button>}
      </form>

      <table className="table">
        <thead>
          <tr>
            <th>תמונה</th><th>כותרת</th><th>קטגוריה</th><th>מחיר</th><th>מלאי</th><th>פעולות</th>
          </tr>
        </thead>
        <tbody>
          {items.map(i => (
            <tr key={i._id}>
              <td><img src={i.imageUrl} alt={`תמונה של ${i.title}`} className="thumb" /></td>
              <td>{i.title}</td>
              <td>{i.category}</td>
              <td>₪{i.price}</td>
              <td>{i.stock}</td>
              <td>
                <button className="btn" onClick={() => onEdit(i)}>עריכה</button>
                <button className="btn btn-outline" onClick={() => onDelete(i._id)}>מחיקה</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
