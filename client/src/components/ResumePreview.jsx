export default function ResumePreview({ resume }) {
  const experience = resume.experience || [];
  const education = resume.education || [];
  const projects = resume.projects || [];

  return (
    <article className="resume-preview">
      <header className="resume-head">
        <h2>{resume.fullName || 'Your Name'}</h2>
        <p>{resume.targetRole || 'Target Role'}</p>
        <div>
          {[resume.email, resume.phone, resume.location, resume.portfolio].filter(Boolean).join(' | ')}
        </div>
      </header>

      <section>
        <h3>Summary</h3>
        <p>{resume.summary || 'Generate or write a concise professional summary.'}</p>
      </section>

      <section>
        <h3>Skills</h3>
        <p>{(resume.skills || []).filter(Boolean).join(' | ') || 'Add skills to strengthen keyword matching.'}</p>
      </section>

      <section>
        <h3>Experience</h3>
        {experience.length ? experience.map((item, index) => (
          <div className="preview-item" key={`${item.company}-${index}`}>
            <strong>{item.role || 'Role'}{item.company ? `, ${item.company}` : ''}</strong>
            <span>{[item.startDate, item.endDate].filter(Boolean).join(' - ')}</span>
            <p>{item.description}</p>
          </div>
        )) : <p>Add work experience to fill this section.</p>}
      </section>

      <section>
        <h3>Projects</h3>
        {projects.filter((item) => item.name || item.description).map((item, index) => (
          <div className="preview-item" key={`${item.name}-${index}`}>
            <strong>{item.name}</strong>
            <span>{item.link}</span>
            <p>{item.description}</p>
          </div>
        ))}
      </section>

      <section>
        <h3>Education</h3>
        {education.length ? education.map((item, index) => (
          <div className="preview-item" key={`${item.school}-${index}`}>
            <strong>{item.degree || 'Degree'}{item.school ? `, ${item.school}` : ''}</strong>
            <span>{[item.startDate, item.endDate].filter(Boolean).join(' - ')}</span>
          </div>
        )) : <p>Add education history to fill this section.</p>}
      </section>
    </article>
  );
}
