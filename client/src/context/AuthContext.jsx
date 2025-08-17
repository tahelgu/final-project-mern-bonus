import { createContext, useContext, useEffect, useRef, useState } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

const FOUR_HOURS = 4 * 60 * 60 * 1000;

function parseJwt (token) {
  try {
    const base = token.split('.')[1];
    const json = atob(base);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const lastActivityRef = useRef(Date.now());
  const expiryTimeoutRef = useRef(null);
  const activityIntervalRef = useRef(null);

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    if (expiryTimeoutRef.current) clearTimeout(expiryTimeoutRef.current);
    if (activityIntervalRef.current) clearInterval(activityIntervalRef.current);
  };

  const scheduleExpiryLogout = () => {
    const token = localStorage.getItem('token');
    if (!token) return;
    const payload = parseJwt(token);
    if (!payload?.exp) return;
    const ms = payload.exp * 1000 - Date.now();
    if (expiryTimeoutRef.current) clearTimeout(expiryTimeoutRef.current);
    expiryTimeoutRef.current = setTimeout(() => logout(), Math.max(ms, 0));
  };

  const startInactivityWatcher = () => {
    const onActivity = () => { lastActivityRef.current = Date.now(); };
    ['click','mousemove','keydown','scroll','touchstart'].forEach(ev => {
      window.addEventListener(ev, onActivity);
    });
    activityIntervalRef.current = setInterval(() => {
      if (Date.now() - lastActivityRef.current > FOUR_HOURS) {
        logout();
      }
    }, 60 * 1000); // check every minute
  };

  const verify = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      const { data } = await api.get('/auth/me');
      setUser(data.user);
      scheduleExpiryLogout();
      startInactivityWatcher();
    } catch (e) {
      localStorage.removeItem('token');
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { verify(); }, []);

  const value = { user, setUser, logout, loading };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
