import React, { useEffect, useState } from 'react';
import './Videos.css';
import { usePortfolio } from '../context/PortfolioContext';

const Videos = () => {
  const { portfolioData } = usePortfolio();
  const initial = (portfolioData && portfolioData.videos) ? portfolioData.videos : [];
  const [videos, setVideos] = useState(initial || []);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [selected, setSelected] = useState(null);
  const projects = (portfolioData && portfolioData.projects) ? portfolioData.projects : [];
  const videoCount = videos.length;
  const projectCount = projects.length;
  const activeSummary = videoCount ? `${videoCount} edit${videoCount > 1 ? 's' : ''}` : 'No edits yet';

  useEffect(() => {
    // Load saved metadata (blobs won't persist across reloads)
    try {
      const saved = JSON.parse(localStorage.getItem('uploadedVideos') || '[]');
      if (saved && saved.length) {
        setVideos(prev => [...saved, ...prev]);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  const handleFile = (e) => {
    const f = e.target.files && e.target.files[0];
    setFile(f || null);
  };

  const handleUpload = (e) => {
    e.preventDefault();
    if (!file) return alert('Choose a video file.');

    const url = URL.createObjectURL(file);
    const newVid = { id: Date.now(), title: title || file.name, desc, url, name: file.name };
    setVideos(v => [newVid, ...v]);

    // Save metadata so titles/descriptions persist; blob URLs won't persist across reloads
    try {
      const meta = JSON.parse(localStorage.getItem('uploadedVideos') || '[]');
      meta.unshift({ id: newVid.id, title: newVid.title, desc: newVid.desc, name: newVid.name });
      localStorage.setItem('uploadedVideos', JSON.stringify(meta));
    } catch (err) {
      // ignore
    }

    setFile(null); setTitle(''); setDesc('');
    // reset file input value
    const inp = document.getElementById('video-upload-input');
    if (inp) inp.value = '';
  };

  return (
    <section id="videos" className="section-container section-graded graded-animated" aria-label="Video portfolio">
      <div className="videos-inner stagger">
        <div className="video-dashboard-header reveal-up">
          <div>
            <span className="eyebrow">Video Editing</span>
            <h2 className="section-title interactive">My Video Editing Portfolio</h2>
            <p className="section-subtitle">Showcase your best edits with clear titles and project previews.</p>
          </div>
          <div className="video-metrics">
            <div className="dashboard-card">
              <span>{activeSummary}</span>
              <small>Uploaded edits</small>
            </div>
            <div className="dashboard-card">
              <span>{projectCount}</span>
              <small>Projects available</small>
            </div>
            <div className="dashboard-card">
              <span>Fast access</span>
              <small>Upload, preview, share</small>
            </div>
          </div>
        </div>

        <div className="video-projects reveal-up">
          <div className="video-projects-heading">
            <h3>Project Editing Preview</h3>
            <p>Choose a project and upload a polished edit that showcases your skills.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article key={project.title} className="project-card glass-card click-animate">
                <div className="project-card-top">
                  <span className="project-icon">🎬</span>
                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.technologies.join(' • ')}</p>
                  </div>
                </div>
                <p>{project.description}</p>
                <div className="project-actions">
                  <a href={project.demoLink || '#'} className="btn btn-small" target="_blank" rel="noreferrer">View Project</a>
                  <button type="button" className="btn btn-small secondary">Upload Edit</button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="videos-grid reveal-up">
          {videos.length === 0 && (
            <div className="video-empty glass-card">
              <h3>Start your first edit</h3>
              <p>Add your video editing demo here, then use the project cards above to associate your edit with a real project.</p>
            </div>
          )}
          {videos.map(v => (
            <div key={v.id} className="video-card glass-card click-animate" onClick={() => setSelected(v)}>
              <div className="video-thumb">
                <video src={v.url} muted preload="metadata" />
                <div className="play-overlay">▶</div>
              </div>
              <div className="video-meta">
                <strong>{v.title}</strong>
                <p>{v.desc || 'Project demo video'}</p>
              </div>
            </div>
          ))}
        </div>

        <form className="video-upload glass-card" onSubmit={handleUpload}>
          <div className="upload-form-header">
            <h3 className="interactive">Upload a Demo</h3>
            <p>Choose your finished video file and add a title + short description.</p>
          </div>
          <input id="video-upload-input" type="file" accept="video/*" onChange={handleFile} />
          <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <textarea placeholder="Short description" value={desc} onChange={(e) => setDesc(e.target.value)} />
          <button className="btn interactive" type="submit">Add Video</button>
        </form>

        {selected && (
          <div className="video-modal" onClick={() => setSelected(null)}>
            <div className="video-modal-inner" onClick={(e) => e.stopPropagation()}>
              <video src={selected.url} controls autoPlay style={{width:'100%'}} />
              <h4>{selected.title}</h4>
              <p>{selected.desc}</p>
              <button className="btn" onClick={() => setSelected(null)}>Close</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Videos;
