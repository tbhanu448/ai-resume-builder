import { LogOut, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="topbar">
      <Link className="brand" to="/">
        <span className="brand-mark"><Sparkles size={20} /></span>
        <span>AI Resume Builder</span>
      </Link>
      <div className="topbar-actions">
        <span className="user-chip">{user?.name}</span>
        <button className="icon-button" onClick={logout} title="Log out" aria-label="Log out">
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}
