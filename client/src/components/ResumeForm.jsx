import { Plus, Trash2 } from 'lucide-react';

function Field({ label, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input {...props} />
    </label>
  );
}

function TextArea({ label, ...props }) {
  return (
    <label className="field wide">
      <span>{label}</span>
      <textarea rows="4" {...props} />
    </label>
  );
}

export default function ResumeForm({ resume, setResume }) {
  function update(field, value) {
    setResume((current) => ({ ...current, [field]: value }));
  }

  function updateArray(section, index, field, value) {
    setResume((current) => ({
      ...current,
      [section]: current[section].map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      )
    }));
  }

  function addItem(section, item) {
    setResume((current) => ({ ...current, [section]: [...current[section], item] }));
  }

  function removeItem(section, index) {
    setResume((current) => ({
      ...current,
      [section]: current[section].filter((_, itemIndex) => itemIndex !== index)
    }));
  }

  return (
    <div className="form-stack">
      <section className="panel">
        <h2>Basics</h2>
        <div className="form-grid">
          <Field label="Resume title" value={resume.title} onChange={(event) => update('title', event.target.value)} />
          <Field label="Full name" value={resume.fullName} onChange={(event) => update('fullName', event.target.value)} />
          <Field label="Email" value={resume.email} onChange={(event) => update('email', event.target.value)} />
          <Field label="Phone" value={resume.phone} onChange={(event) => update('phone', event.target.value)} />
          <Field label="Location" value={resume.location} onChange={(event) => update('location', event.target.value)} />
          <Field label="Portfolio" value={resume.portfolio} onChange={(event) => update('portfolio', event.target.value)} />
          <Field label="Target role" value={resume.targetRole} onChange={(event) => update('targetRole', event.target.value)} />
          <Field
            label="Skills, comma-separated"
            value={(resume.skills || []).join(', ')}
            onChange={(event) => update('skills', event.target.value.split(',').map((skill) => skill.trim()))}
          />
          <TextArea label="Summary" value={resume.summary} onChange={(event) => update('summary', event.target.value)} />
        </div>
      </section>

      <DynamicSection
        title="Experience"
        section="experience"
        items={resume.experience}
        addLabel="Add experience"
        emptyItem={{ company: '', role: '', startDate: '', endDate: '', description: '' }}
        fields={[
          ['role', 'Role'],
          ['company', 'Company'],
          ['startDate', 'Start'],
          ['endDate', 'End'],
          ['description', 'Description', 'textarea']
        ]}
        updateArray={updateArray}
        addItem={addItem}
        removeItem={removeItem}
      />

      <DynamicSection
        title="Projects"
        section="projects"
        items={resume.projects}
        addLabel="Add project"
        emptyItem={{ name: '', description: '', link: '' }}
        fields={[
          ['name', 'Name'],
          ['link', 'Link'],
          ['description', 'Description', 'textarea']
        ]}
        updateArray={updateArray}
        addItem={addItem}
        removeItem={removeItem}
      />

      <DynamicSection
        title="Education"
        section="education"
        items={resume.education}
        addLabel="Add education"
        emptyItem={{ school: '', degree: '', startDate: '', endDate: '' }}
        fields={[
          ['degree', 'Degree'],
          ['school', 'School'],
          ['startDate', 'Start'],
          ['endDate', 'End']
        ]}
        updateArray={updateArray}
        addItem={addItem}
        removeItem={removeItem}
      />
    </div>
  );
}

function DynamicSection({ title, section, items, fields, emptyItem, addLabel, updateArray, addItem, removeItem }) {
  return (
    <section className="panel">
      <div className="panel-title">
        <h2>{title}</h2>
        <button className="secondary-button" onClick={() => addItem(section, emptyItem)}>
          <Plus size={16} />
          {addLabel}
        </button>
      </div>
      <div className="repeat-list">
        {items.map((item, index) => (
          <div className="repeat-item" key={`${section}-${index}`}>
            <button className="icon-button danger" onClick={() => removeItem(section, index)} title="Remove" aria-label="Remove">
              <Trash2 size={16} />
            </button>
            <div className="form-grid">
              {fields.map(([field, label, type]) =>
                type === 'textarea' ? (
                  <TextArea
                    key={field}
                    label={label}
                    value={item[field] || ''}
                    onChange={(event) => updateArray(section, index, field, event.target.value)}
                  />
                ) : (
                  <Field
                    key={field}
                    label={label}
                    value={item[field] || ''}
                    onChange={(event) => updateArray(section, index, field, event.target.value)}
                  />
                )
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
