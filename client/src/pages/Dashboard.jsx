import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FileText, Plus, Trash2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/client.js';
import Header from '../components/Header.jsx';

gsap.registerPlugin(ScrollTrigger);

const starterResume = {
  title: 'Software Engineer Resume',
  fullName: '',
  email: '',
  phone: '',
  location: '',
  portfolio: '',
  targetRole: 'Software Engineer',
  summary: '',
  skills: ['React', 'Node.js', 'MongoDB'],
  experience: [],
  education: [],
  projects: []
};

export default function Dashboard() {
  const navigate = useNavigate();
  const gridRef = useRef(null);
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResumes();
  }, []);

  useEffect(() => {
    if (gridRef.current) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.page-heading',
          { opacity: 0, y: 24, filter: 'blur(8px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out' }
        );

        gsap.fromTo(
          gridRef.current.children,
          { opacity: 0, y: 28, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            stagger: 0.08,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 84%'
            }
          }
        );
      });

      return () => ctx.revert();
    }
  }, [resumes]);

  async function fetchResumes() {
    const { data } = await api.get('/resumes');
    setResumes(data);
    setLoading(false);
  }

  async function createResume() {
    const { data } = await api.post('/resumes', starterResume);
    navigate(`/resumes/${data._id}`);
  }

  async function deleteResume(id) {
    await api.delete(`/resumes/${id}`);
    setResumes((current) => current.filter((resume) => resume._id !== id));
  }

  return (
    <div className="app-shell">
      <Header />
      <main className="dashboard">
        <div className="page-heading">
          <div>
            <p className="eyebrow">Workspace</p>
            <h1>Your resumes</h1>
          </div>
          <button className="primary-button" onClick={createResume}>
            <Plus size={18} />
            New resume
          </button>
        </div>

        {loading ? <p className="muted">Loading resumes...</p> : (
          <div className="resume-grid" ref={gridRef}>
            {resumes.map((resume) => (
              <article className="resume-card" key={resume._id}>
                <FileText size={24} />
                <h2>{resume.title}</h2>
                <p>{resume.targetRole || 'No target role yet'}</p>
                <div className="card-actions">
                  <Link className="secondary-button" to={`/resumes/${resume._id}`}>Edit</Link>
                  <button className="icon-button danger" onClick={() => deleteResume(resume._id)} title="Delete" aria-label="Delete">
                    <Trash2 size={16} />
                  </button>
                </div>
              </article>
            ))}
            {!resumes.length && (
              <button className="empty-state" onClick={createResume}>
                <Plus size={22} />
                <span>Create your first resume</span>
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
