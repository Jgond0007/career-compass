import { useState, useRef, useEffect } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { useAuth } from '../context/AuthContext';
import { useSearchParams } from 'react-router-dom';

const initialData = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  summary: '',
  education: [{ institution: '', degree: '', year: '' }],
  experience: [{ company: '', role: '', duration: '', description: '' }],
  skills: '',
};

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Resume() {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const resumeIdFromUrl = searchParams.get('id');

  const [data, setData] = useState(initialData);
  const [savedResumeId, setSavedResumeId] = useState(null);
  const [saveStatus, setSaveStatus] = useState('');
  const previewRef = useRef(null);

  useEffect(() => {
    if (!resumeIdFromUrl) return;

    async function loadResume() {
      try {
        const res = await fetch(`${API_URL}/resumes/${resumeIdFromUrl}`, {
          credentials: 'include',
        });
        if (!res.ok) throw new Error('Could not load resume');
        const result = await res.json();
        const r = result.resume;

        setData({
          fullName: r.fullName || '',
          email: r.email || '',
          phone: r.phone || '',
          location: r.location || '',
          summary: r.summary || '',
          education: r.education?.length ? r.education : initialData.education,
          experience: r.experience?.length ? r.experience : initialData.experience,
          skills: r.skills || '',
        });
        setSavedResumeId(r._id);
      } catch (err) {
        console.error(err);
      }
    }
    loadResume();
  }, [resumeIdFromUrl]);

  function updateField(field, value) {
    setData((prev) => ({ ...prev, [field]: value }));
  }

  function updateListItem(section, index, field, value) {
    setData((prev) => {
      const updated = [...prev[section]];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, [section]: updated };
    });
  }

  function addListItem(section, template) {
    setData((prev) => ({ ...prev, [section]: [...prev[section], template] }));
  }

  function removeListItem(section, index) {
    setData((prev) => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index),
    }));
  }

  async function exportPDF() {
    const element = previewRef.current;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');

    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${data.fullName || 'resume'}.pdf`);
  }

  async function saveResume() {
    if (!user) {
      setSaveStatus('Please log in to save your resume.');
      return;
    }

    setSaveStatus('Saving...');
    try {
      const payload = {
        title: data.fullName ? `${data.fullName}'s Resume` : 'Untitled resume',
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        location: data.location,
        summary: data.summary,
        education: data.education,
        experience: data.experience,
        skills: data.skills,
      };

      const url = savedResumeId
        ? `${API_URL}/resumes/${savedResumeId}`
        : `${API_URL}/resumes`;
      const method = savedResumeId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('Failed to save resume');
      const result = await res.json();

      if (!savedResumeId) {
        setSavedResumeId(result.resume._id);
      }
      setSaveStatus('Saved!');
      setTimeout(() => setSaveStatus(''), 2000);
    } catch (err) {
      setSaveStatus('Could not save. Try again.');
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <p className="text-ember text-sm font-medium uppercase tracking-wide mb-3">Build</p>
      <h1 className="font-display text-4xl text-ink mb-8">Resume builder</h1>

      <div className="grid lg:grid-cols-2 gap-10">
        {/* FORM */}
        <div className="space-y-8">
          {/* Personal info */}
          <section className="border border-line rounded-card p-5 bg-paper-raised">
            <h2 className="font-display text-lg text-ink mb-4">Personal info</h2>
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="Full name"
                value={data.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                className="col-span-2 px-3 py-2 border border-line rounded-card text-sm bg-paper"
              />
              <input
                placeholder="Email"
                value={data.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="px-3 py-2 border border-line rounded-card text-sm bg-paper"
              />
              <input
                placeholder="Phone"
                value={data.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                className="px-3 py-2 border border-line rounded-card text-sm bg-paper"
              />
              <input
                placeholder="Location"
                value={data.location}
                onChange={(e) => updateField('location', e.target.value)}
                className="col-span-2 px-3 py-2 border border-line rounded-card text-sm bg-paper"
              />
            </div>
            <textarea
              placeholder="Short professional summary"
              value={data.summary}
              onChange={(e) => updateField('summary', e.target.value)}
              rows={3}
              className="w-full mt-3 px-3 py-2 border border-line rounded-card text-sm bg-paper resize-none"
            />
          </section>

          {/* Education */}
          <section className="border border-line rounded-card p-5 bg-paper-raised">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg text-ink">Education</h2>
              <button
                onClick={() =>
                  addListItem('education', { institution: '', degree: '', year: '' })
                }
                className="text-xs text-ember hover:text-ember-deep font-medium"
              >
                + Add
              </button>
            </div>
            {data.education.map((edu, i) => (
              <div key={i} className="grid grid-cols-2 gap-3 mb-3 pb-3 border-b border-line last:border-0 last:pb-0 last:mb-0">
                <input
                  placeholder="Institution"
                  value={edu.institution}
                  onChange={(e) => updateListItem('education', i, 'institution', e.target.value)}
                  className="col-span-2 px-3 py-2 border border-line rounded-card text-sm bg-paper"
                />
                <input
                  placeholder="Degree"
                  value={edu.degree}
                  onChange={(e) => updateListItem('education', i, 'degree', e.target.value)}
                  className="px-3 py-2 border border-line rounded-card text-sm bg-paper"
                />
                <div className="flex gap-2">
                  <input
                    placeholder="Year (e.g. 2023-2027)"
                    value={edu.year}
                    onChange={(e) => updateListItem('education', i, 'year', e.target.value)}
                    className="flex-1 px-3 py-2 border border-line rounded-card text-sm bg-paper"
                  />
                  {data.education.length > 1 && (
                    <button
                      onClick={() => removeListItem('education', i)}
                      className="text-slate hover:text-ink text-xs px-2"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            ))}
          </section>

          {/* Experience */}
          <section className="border border-line rounded-card p-5 bg-paper-raised">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg text-ink">Experience / Projects</h2>
              <button
                onClick={() =>
                  addListItem('experience', { company: '', role: '', duration: '', description: '' })
                }
                className="text-xs text-ember hover:text-ember-deep font-medium"
              >
                + Add
              </button>
            </div>
            {data.experience.map((exp, i) => (
              <div key={i} className="grid grid-cols-2 gap-3 mb-3 pb-3 border-b border-line last:border-0 last:pb-0 last:mb-0">
                <input
                  placeholder="Company / Project name"
                  value={exp.company}
                  onChange={(e) => updateListItem('experience', i, 'company', e.target.value)}
                  className="px-3 py-2 border border-line rounded-card text-sm bg-paper"
                />
                <input
                  placeholder="Role"
                  value={exp.role}
                  onChange={(e) => updateListItem('experience', i, 'role', e.target.value)}
                  className="px-3 py-2 border border-line rounded-card text-sm bg-paper"
                />
                <input
                  placeholder="Duration (e.g. Jan 2026 – present)"
                  value={exp.duration}
                  onChange={(e) => updateListItem('experience', i, 'duration', e.target.value)}
                  className="col-span-2 px-3 py-2 border border-line rounded-card text-sm bg-paper"
                />
                <textarea
                  placeholder="Description"
                  value={exp.description}
                  onChange={(e) => updateListItem('experience', i, 'description', e.target.value)}
                  rows={2}
                  className="col-span-2 px-3 py-2 border border-line rounded-card text-sm bg-paper resize-none"
                />
                {data.experience.length > 1 && (
                  <button
                    onClick={() => removeListItem('experience', i)}
                    className="col-span-2 text-slate hover:text-ink text-xs text-left"
                  >
                    Remove this entry
                  </button>
                )}
              </div>
            ))}
          </section>

          {/* Skills */}
          <section className="border border-line rounded-card p-5 bg-paper-raised">
            <h2 className="font-display text-lg text-ink mb-4">Skills</h2>
            <input
              placeholder="Comma-separated, e.g. React, Node.js, MongoDB"
              value={data.skills}
              onChange={(e) => updateField('skills', e.target.value)}
              className="w-full px-3 py-2 border border-line rounded-card text-sm bg-paper"
            />
          </section>

          <div className="flex items-center gap-4">
            <button
              onClick={exportPDF}
              className="px-6 py-3 rounded-card bg-navy text-paper font-medium hover:bg-navy-deep transition-colors"
            >
              Export as PDF
            </button>
            <button
              onClick={saveResume}
              className="px-6 py-3 rounded-card border border-line text-ink font-medium hover:border-slate transition-colors"
            >
              {savedResumeId ? 'Update saved resume' : 'Save resume'}
            </button>
            {saveStatus && (
              <span className="text-sm text-slate">{saveStatus}</span>
            )}
          </div>
        </div>

        {/* LIVE PREVIEW */}
        <div className="lg:sticky lg:top-6 lg:self-start">
          <p className="text-xs text-slate uppercase tracking-wide mb-3">Live preview</p>
          <div
            ref={previewRef}
            className="p-10"
            style={{
              fontFamily: 'Inter, sans-serif',
              minHeight: '600px',
              backgroundColor: '#ffffff',
              color: '#16243D',
              border: '1px solid #DDD8CC',
            }}
          >
            <h1 className="text-2xl font-bold mb-1">{data.fullName || 'Your Name'}</h1>
            <p className="text-xs mb-4" style={{ color: '#6b7280' }}>
              {[data.email, data.phone, data.location].filter(Boolean).join(' · ') ||
                'email · phone · location'}
            </p>

            {data.summary && (
              <p className="text-sm mb-4 leading-relaxed">{data.summary}</p>
            )}

            {data.education.some((e) => e.institution) && (
              <div className="mb-4">
                <h2 className="text-sm font-bold uppercase tracking-wide pb-1 mb-2" style={{ borderBottom: '1px solid #d1d5db' }}>
                  Education
                </h2>
                {data.education.map(
                  (edu, i) =>
                    edu.institution && (
                      <div key={i} className="flex justify-between text-sm mb-1">
                        <span>
                          {edu.institution}
                          {edu.degree && ` — ${edu.degree}`}
                        </span>
                        <span style={{ color: '#6b7280' }}>{edu.year}</span>
                      </div>
                    )
                )}
              </div>
            )}

            {data.experience.some((e) => e.company) && (
              <div className="mb-4">
                <h2 className="text-sm font-bold uppercase tracking-wide pb-1 mb-2" style={{ borderBottom: '1px solid #d1d5db' }}>
                  Experience / Projects
                </h2>
                {data.experience.map(
                  (exp, i) =>
                    exp.company && (
                      <div key={i} className="mb-3">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">
                            {exp.role} {exp.role && exp.company && '·'} {exp.company}
                          </span>
                          <span style={{ color: '#6b7280' }}>{exp.duration}</span>
                        </div>
                        {exp.description && (
                          <p className="text-xs mt-1" style={{ color: '#374151' }}>{exp.description}</p>
                        )}
                      </div>
                    )
                )}
              </div>
            )}

            {data.skills && (
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wide pb-1 mb-2" style={{ borderBottom: '1px solid #d1d5db' }}>
                  Skills
                </h2>
                <p className="text-sm">{data.skills}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}