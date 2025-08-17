import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaHeart, FaSignOutAlt } from 'react-icons/fa';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const onLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="brand">
          <img src="/src/assets/favicon.svg" alt="לוגו האתר" className="logo" />
          <span>My Shop App</span>
        </Link>

        <nav className="nav">
          <NavLink to="/" end>בית</NavLink>
          <NavLink to="/about">אודות</NavLink>
          {user?.role === 'admin' && <NavLink to="/admin">ניהול</NavLink>}
          {user?.role === 'admin' && <NavLink to="/admin/users">משתמשים</NavLink>}
          {user?.role === 'admin' && <NavLink to="/admin/favorites">מועדפים</NavLink>}
          <NavLink to="/favorites"><FaHeart style={{ verticalAlign: 'middle' }} /> מועדפים</NavLink>
        </nav>

        <div className="auth">
          {user ? (
            <>
              <Link to="/profile" className="hello" title="לפרופיל">
                {user.avatarUrl ? <img src={user.avatarUrl} alt="אווטאר" style={{width:28, height:28, borderRadius:'50%', objectFit:'cover', verticalAlign:'middle', marginInlineEnd:8}} /> : null}
                <span>{user.email}</span>
              </Link>
              <button className="btn" onClick={onLogout} title="התנתקות">
                <FaSignOutAlt />
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="btn">התחברות</NavLink>
              <NavLink to="/register" className="btn btn-outline">הרשמה</NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
