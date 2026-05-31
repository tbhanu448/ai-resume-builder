import gsap from 'gsap';
import { ArrowRight, CheckCircle2, FileText, LockKeyhole, Sparkles, Wand2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { token, login, register } = useAuth();
  const navigate = useNavigate();
  const pageRef = useRef(null);
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

      timeline
        .fromTo('.brand.large', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5 })
        .fromTo('.hero-pill', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55 }, '-=0.25')
        .fromTo('.auth-hero h1', { opacity: 0, y: 42, filter: 'blur(14px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9 }, '-=0.2')
        .fromTo('.auth-hero p', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.45')
        .fromTo('.hero-stat', { opacity: 0, y: 22, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, stagger: 0.08, duration: 0.55 }, '-=0.25')
        .fromTo('.resume-glass', { opacity: 0, y: 44, rotateX: 8, scale: 0.96 }, { opacity: 1, y: 0, rotateX: 0, scale: 1, duration: 0.85 }, '-=0.55')
        .fromTo('.auth-panel', { opacity: 0, x: 46, scale: 0.96, filter: 'blur(10px)' }, { opacity: 1, x: 0, scale: 1, filter: 'blur(0px)', duration: 0.8 }, '-=0.75');

      gsap.to('.resume-glass', {
        y: -10,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  if (token) return <Navigate to="/" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        await register(form.name, form.email, form.password);
      }
      navigate('/');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page" ref={pageRef}>
      <div className="auth-grid-bg" aria-hidden="true" />
      <section className="auth-hero">
        <div className="hero-copy">
          <div className="brand large">
            <span className="brand-mark"><Sparkles size={24} /></span>
            <span>AI Resume Builder</span>
          </div>
          <div className="hero-pill">
            <Wand2 size={16} />
            <span>AI-powered resume studio</span>
          </div>
          <h1>Land sharper. Look premium. Move faster.</h1>
          <p>Build focused resumes with smart summaries, polished sections, instant previews, and secure cloud storage.</p>
          <div className="hero-stats">
            <div className="hero-stat">
              <strong>3x</strong>
              <span>faster drafting</span>
            </div>
            <div className="hero-stat">
              <strong>ATS</strong>
              <span>friendly output</span>
            </div>
            <div className="hero-stat">
              <strong>PDF</strong>
              <span>download ready</span>
            </div>
          </div>
        </div>

        <div className="resume-glass" aria-hidden="true">
          <div className="resume-glass-head">
            <div>
              <span className="mock-dot" />
              <span className="mock-dot" />
              <span className="mock-dot" />
            </div>
            <span>Live Preview</span>
          </div>
          <div className="mock-profile">
            <FileText size={26} />
            <div>
              <strong>Product Designer</strong>
              <span>AI-optimized summary</span>
            </div>
          </div>
          <div className="mock-lines">
            <span />
            <span />
            <span />
          </div>
          <div className="mock-score">
            <CheckCircle2 size={18} />
            <span>Resume strength 94%</span>
          </div>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-panel-head">
          <div>
            <span className="auth-kicker">Welcome back</span>
            <h2>{mode === 'login' ? 'Sign in to your studio' : 'Create your workspace'}</h2>
          </div>
          <span className="secure-badge"><LockKeyhole size={15} /> Secure</span>
        </div>
        <div className="tabs" role="tablist">
          <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Login</button>
          <button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>Register</button>
        </div>
        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <label className="field">
              <span>Name</span>
              <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
            </label>
          )}
          <label className="field">
            <span>Email</span>
            <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          </label>
          <label className="field">
            <span>Password</span>
            <input type="password" minLength="6" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required />
          </label>
          {error && <p className="error-text">{error}</p>}
          <button className="primary-button full" disabled={loading}>
            {loading ? 'Working...' : mode === 'login' ? 'Login' : 'Create account'}
            <ArrowRight size={18} />
          </button>
        </form>
      </section>
    </main>
  );
}
