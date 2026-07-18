import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import './EditProfileModal.css';

const EditProfileModal = ({ isOpen, onClose }) => {
  const { portfolioData, updatePortfolioData } = usePortfolio();
  const [formData, setFormData] = useState(portfolioData);
  const [activeTab, setActiveTab] = useState('personalInfo');

  if (!isOpen) return null;

  // Basic object changes (Personal Info, Contact)
  const handleChange = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  // Image Upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleChange('personalInfo', 'photo', reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Array Changes (Skills, Education, Projects, Interests)
  const handleArrayChange = (section, index, field, value) => {
    setFormData((prev) => {
      const newArr = [...prev[section]];
      newArr[index] = { ...newArr[index], [field]: value };
      return { ...prev, [section]: newArr };
    });
  };

  const handleArrayAdd = (section, emptyObj) => {
    setFormData((prev) => ({
      ...prev,
      [section]: [...prev[section], emptyObj]
    }));
  };

  const handleArrayRemove = (section, index) => {
    setFormData((prev) => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }));
  };

  const handleSave = () => {
    updatePortfolioData(formData);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Edit Profile</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <div className="modal-body">
          <div className="tabs">
            <button className={activeTab === 'personalInfo' ? 'active' : ''} onClick={() => setActiveTab('personalInfo')}>Personal Info</button>
            <button className={activeTab === 'contact' ? 'active' : ''} onClick={() => setActiveTab('contact')}>Contact</button>
            <button className={activeTab === 'skills' ? 'active' : ''} onClick={() => setActiveTab('skills')}>Skills</button>
            <button className={activeTab === 'education' ? 'active' : ''} onClick={() => setActiveTab('education')}>Education</button>
            <button className={activeTab === 'projects' ? 'active' : ''} onClick={() => setActiveTab('projects')}>Projects</button>
            <button className={activeTab === 'interests' ? 'active' : ''} onClick={() => setActiveTab('interests')}>Interests</button>
          </div>

          <div className="tab-content">
            
            {/* PERSONAL INFO TAB */}
            {activeTab === 'personalInfo' && (
              <div className="form-section">
                <div className="form-group photo-upload-group">
                  <label>Profile Photo</label>
                  <div className="photo-preview-container">
                    {formData.personalInfo.photo ? (
                      <img src={formData.personalInfo.photo} alt="Preview" className="photo-preview" />
                    ) : (
                      <div className="photo-placeholder">{formData.personalInfo.initials || "ST"}</div>
                    )}
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="file-input" />
                  </div>
                </div>
                {Object.keys(formData.personalInfo).map((key) => {
                  if (key === 'photo') return null;
                  return (
                    <div className="form-group" key={key}>
                      <label>{key}</label>
                      {key.toLowerCase().includes('description') || key.toLowerCase().includes('intro') ? (
                        <textarea 
                          value={formData.personalInfo[key]} 
                          onChange={(e) => handleChange('personalInfo', key, e.target.value)}
                        />
                      ) : (
                        <input 
                          type="text" 
                          value={formData.personalInfo[key]} 
                          onChange={(e) => handleChange('personalInfo', key, e.target.value)}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* CONTACT TAB */}
            {activeTab === 'contact' && (
              <div className="form-section">
                {Object.keys(formData.contact).map((key) => (
                  <div className="form-group" key={key}>
                    <label>{key}</label>
                    <input 
                      type="text" 
                      value={formData.contact[key]} 
                      onChange={(e) => handleChange('contact', key, e.target.value)}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* SKILLS TAB */}
            {activeTab === 'skills' && (
              <div className="form-section">
                <p className="help-text">Separate skills with commas (e.g. HTML, CSS, React)</p>
                {formData.skillsCategories.map((item, index) => (
                  <div className="array-item-card" key={index}>
                    <button className="btn-delete" onClick={() => handleArrayRemove('skillsCategories', index)}>✕ Remove</button>
                    <div className="form-group">
                      <label>Category Title</label>
                      <input type="text" value={item.title} onChange={(e) => handleArrayChange('skillsCategories', index, 'title', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label>Icon</label>
                      <input type="text" value={item.icon} onChange={(e) => handleArrayChange('skillsCategories', index, 'icon', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label>Skills Array</label>
                      <input 
                        type="text" 
                        value={item.skills.join(', ')} 
                        onChange={(e) => handleArrayChange('skillsCategories', index, 'skills', e.target.value.split(',').map(s => s.trim()))} 
                      />
                    </div>
                  </div>
                ))}
                <button className="btn btn-secondary mt-10" onClick={() => handleArrayAdd('skillsCategories', { title: "New Category", skills: [], icon: "🛠️" })}>+ Add Skill Category</button>
              </div>
            )}

            {/* EDUCATION TAB */}
            {activeTab === 'education' && (
              <div className="form-section">
                {formData.educationHistory.map((item, index) => (
                  <div className="array-item-card" key={index}>
                    <button className="btn-delete" onClick={() => handleArrayRemove('educationHistory', index)}>✕ Remove</button>
                    <div className="form-group"><label>Degree</label><input type="text" value={item.degree} onChange={(e) => handleArrayChange('educationHistory', index, 'degree', e.target.value)} /></div>
                    <div className="form-group"><label>Field</label><input type="text" value={item.field} onChange={(e) => handleArrayChange('educationHistory', index, 'field', e.target.value)} /></div>
                    <div className="form-group"><label>Institution</label><input type="text" value={item.institution} onChange={(e) => handleArrayChange('educationHistory', index, 'institution', e.target.value)} /></div>
                    <div className="form-group"><label>Year</label><input type="text" value={item.year} onChange={(e) => handleArrayChange('educationHistory', index, 'year', e.target.value)} /></div>
                    <div className="form-group"><label>Description</label><textarea value={item.description} onChange={(e) => handleArrayChange('educationHistory', index, 'description', e.target.value)} /></div>
                  </div>
                ))}
                <button className="btn btn-secondary mt-10" onClick={() => handleArrayAdd('educationHistory', { degree: "New Degree", field: "", institution: "", year: "", description: "" })}>+ Add Education</button>
              </div>
            )}

            {/* PROJECTS TAB */}
            {activeTab === 'projects' && (
              <div className="form-section">
                 <p className="help-text">Separate technologies with commas (e.g. React, Node.js)</p>
                {formData.projects.map((item, index) => (
                  <div className="array-item-card" key={index}>
                    <button className="btn-delete" onClick={() => handleArrayRemove('projects', index)}>✕ Remove</button>
                    <div className="form-group"><label>Title</label><input type="text" value={item.title} onChange={(e) => handleArrayChange('projects', index, 'title', e.target.value)} /></div>
                    <div className="form-group"><label>Technologies</label><input type="text" value={item.technologies.join(', ')} onChange={(e) => handleArrayChange('projects', index, 'technologies', e.target.value.split(',').map(s => s.trim()))} /></div>
                    <div className="form-group"><label>GitHub Link</label><input type="text" value={item.githubLink} onChange={(e) => handleArrayChange('projects', index, 'githubLink', e.target.value)} /></div>
                    <div className="form-group"><label>Live Demo Link</label><input type="text" value={item.demoLink} onChange={(e) => handleArrayChange('projects', index, 'demoLink', e.target.value)} /></div>
                    <div className="form-group"><label>Description</label><textarea value={item.description} onChange={(e) => handleArrayChange('projects', index, 'description', e.target.value)} /></div>
                  </div>
                ))}
                <button className="btn btn-secondary mt-10" onClick={() => handleArrayAdd('projects', { title: "New Project", description: "", technologies: [], githubLink: "#", demoLink: "#" })}>+ Add Project</button>
              </div>
            )}

            {/* INTERESTS TAB */}
            {activeTab === 'interests' && (
              <div className="form-section">
                {formData.interests.map((item, index) => (
                  <div className="array-item-card" key={index}>
                    <button className="btn-delete" onClick={() => handleArrayRemove('interests', index)}>✕ Remove</button>
                    <div className="form-group"><label>Name</label><input type="text" value={item.name} onChange={(e) => handleArrayChange('interests', index, 'name', e.target.value)} /></div>
                    <div className="form-group"><label>Icon</label><input type="text" value={item.icon} onChange={(e) => handleArrayChange('interests', index, 'icon', e.target.value)} /></div>
                  </div>
                ))}
                <button className="btn btn-secondary mt-10" onClick={() => handleArrayAdd('interests', { name: "New Interest", icon: "🌟" })}>+ Add Interest</button>
              </div>
            )}

          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>Save Changes</button>
        </div>
      </div>
    </div>
  );
};

export default EditProfileModal;
