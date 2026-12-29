
import { useState } from 'react';
import { projects } from '../data';

export default function Projects() {
  const [q, setQ] = useState('');
  const [type, setType] = useState('All');
  const [status, setStatus] = useState('All');

  const statuses = [
    'All',
    'Completed',
    'In-Progress',
    'Planned',
    'Idea'
  ];

  const types = [
    'All',
    ...new Set(projects.map(p => p.type))
  ];

  const shown = projects.filter(p => {
    const matchesSearch =
      `${p.title} ${p.tech} ${p.text}`
        .toLowerCase()
        .includes(q.toLowerCase());

    const matchesType =
      type === 'All' || p.type === type;

    const matchesStatus =
      status === 'All' || p.status === status;

    return matchesSearch && matchesType && matchesStatus;
  });

  const statusClass = {
    'Completed': 'completed',
    'In-Progress': 'in-progress',
    'Planned': 'planned',
    'Idea': 'idea'
  };

  return (
    <section className="projects-section" id="projects">
      <div className="section-heading">
        <span className="section-label">MY WORK</span>
        <h2>My Projects</h2>
        <p>Explore my projects, experiments, and upcoming ideas.</p>
      </div>

      {/* Compact Filters */}
      <div className="project-filters">
        <input
          type="search"
          placeholder="Search projects..."
          value={q}
          onChange={e => setQ(e.target.value)}
          aria-label="Search projects"
        />

        <select
          value={type}
          onChange={e => setType(e.target.value)}
          aria-label="Filter by project type"
        >
          {types.map(t => (
            <option key={t} value={t}>
              {t === 'All' ? 'All Types' : t}
            </option>
          ))}
        </select>

        <select
          value={status}
          onChange={e => setStatus(e.target.value)}
          aria-label="Filter by project status"
        >
          {statuses.map(s => (
            <option key={s} value={s}>
              {s === 'All' ? 'All Statuses' : s}
            </option>
          ))}
        </select>
      </div>

      <p className="project-count">
        Showing {shown.length} of {projects.length} projects
      </p>

      {/* Projects */}
      <div className="projects-grid">
        {shown.map(p => (
          <article className="project-card" key={p.title}>
            <div className="project-card-top">
              <span className={`project-status ${statusClass[p.status] || ''}`}>
                {p.status}
              </span>
            </div>

            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <small>{p.tech}</small>

            <div className="project-card-footer">
              <a
                className="project-link"
                href={p.github || '#'}
                target={p.github ? '_blank' : undefined}
                rel={p.github ? 'noopener noreferrer' : undefined}
                onClick={e => {
                  if (!p.github) e.preventDefault();
                }}
              >
                View on GitHub ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
