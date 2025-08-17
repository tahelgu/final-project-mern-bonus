import { Link } from 'react-router-dom';
import { FaRegStar, FaStar } from 'react-icons/fa';

export default function ItemCard({ item, isFav, onToggleFav }) {
  const out = item.stock === 0;
  return (
    <div className="card">
      <img src={item.imageUrl} alt={`תמונה של ${item.title}`} />
      <div className="card-body">
        <h3>{item.title}</h3>
        <p className="muted">{item.category} · ₪{item.price} · {out ? 'אזל מהמלאי' : `מלאי: ${item.stock}`}</p>
        <p>{item.description}</p>
        <div className="card-actions">
          <Link to={`/items/${item._id}`} className="btn">צפייה</Link>
          <button className={`btn ${isFav ? 'btn-fav' : 'btn-outline'}`} onClick={() => onToggleFav(item._id)} disabled={out}>
            {isFav ? <><FaStar /> מועדף</> : <><FaRegStar /> הוסף למועדפים</>}
          </button>
        </div>
      </div>
    </div>
  );
}
