import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Bot, Download, Save } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/client.js';
import Header from '../components/Header.jsx';
import ResumeForm from '../components/ResumeForm.jsx';
import ResumePreview from '../components/ResumePreview.jsx';

gsap.registerPlugin(ScrollTrigger);

const blankResume = {
  title: '',
  fullName: '',
  email: '',
  phone: '',
  location: '',
  portfolio: '',
  targetRole: '',
  summary: '',
  skills: [],
  experience: [],
  education: [],
  projects: []
};

export default function ResumeEditor() {
  const { id } = useParams();
  const editorRef = useRef(null);
  const previewRef = useRef(null);
  const [resume, setResume] = useState(blankResume);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchResume() {
      const { data } = await api.get(`/resumes/${id}`);
      setResume({ ...blankResume, ...data });
      setLoading(false);
    }
    fetchResume();
  }, [id]);

  useEffect(() => {
    if (!loading) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.page-heading',
          { opacity: 0, y: 26, filter: 'blur(10px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out' }
        );

        gsap.fromTo(
          '.panel',
          { opacity: 0, y: 34, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.form-stack',
              start: 'top 82%'
            }
          }
        );

        gsap.fromTo(
          '.resume-preview',
          { opacity: 0, x: 28, rotate: 1 },
          {
            opacity: 1,
            x: 0,
            rotate: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.preview-column',
              start: 'top 80%'
            }
          }
        );
      }, editorRef);

      return () => ctx.revert();
    }
  }, [loading]);

  async function saveResume() {
    setStatus('Saving...');
    const { data } = await api.put(`/resumes/${id}`, resume);
    setResume({ ...blankResume, ...data });
    setStatus('Saved');
    window.setTimeout(() => setStatus(''), 1600);
  }

  async function generateSummary() {
    setStatus('Generating summary...');
    const { data } = await api.post(`/resumes/${id}/generate-summary`);
    setResume({ ...blankResume, ...data.resume });
    setStatus('Summary generated');
    window.setTimeout(() => setStatus(''), 1600);
  }

  async function downloadResume() {
    if (!previewRef.current) return;

    setStatus('Preparing PDF...');
    const { default: html2pdf } = await import('html2pdf.js');
    const fileName = `${resume.fullName || resume.title || 'resume'}`.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();

    await html2pdf()
      .set({
        margin: 0.25,
        filename: `${fileName || 'resume'}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
      })
      .from(previewRef.current)
      .save();

    setStatus('Downloaded');
    window.setTimeout(() => setStatus(''), 1600);
  }

  if (loading) {
    return (
      <div className="app-shell">
        <Header />
        <main className="dashboard"><p className="muted">Loading editor...</p></main>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Header />
      <main className="editor-page" ref={editorRef}>
        <div className="page-heading compact">
          <div>
            <p className="eyebrow">Editor</p>
            <h1>{resume.title || 'Untitled resume'}</h1>
          </div>
          <div className="editor-actions">
            <span className="status-text">{status}</span>
            <button className="secondary-button" onClick={generateSummary}>
              <Bot size={18} />
              AI summary
            </button>
            <button className="secondary-button" onClick={downloadResume}>
              <Download size={18} />
              Download
            </button>
            <button className="primary-button" onClick={saveResume}>
              <Save size={18} />
              Save
            </button>
          </div>
        </div>
        <div className="editor-grid">
          <ResumeForm resume={resume} setResume={setResume} />
          <div className="preview-column">
            <div ref={previewRef}>
              <ResumePreview resume={resume} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
