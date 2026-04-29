import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore.js';
import api from '../services/api.js';
import '../styles/dashboard.css';

function DashboardPage() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showNewProject, setShowNewProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectDesc, setNewProjectDesc] = useState('');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const { data } = await api.get('/projects');
      setProjects(data.projects);
    } catch (error) {
      console.error('Failed to load projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const createProject = async (e) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    try {
      await api.post('/projects', {
        name: newProjectName,
        description: newProjectDesc,
      });
      setNewProjectName('');
      setNewProjectDesc('');
      setShowNewProject(false);
      fetchProjects();
    } catch (error) {
      console.error('Failed to create project:', error);
    }
  };

  const deleteProject = async (id) => {
    if (!confirm('Delete this project? This cannot be undone.')) return;
    try {
      await api.delete(`/projects/${id}`);
      fetchProjects();
    } catch (error) {
      console.error('Failed to delete project:', error);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const isProfessional = user?.role === 'professional';

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="dashboard-header-left">
          <span className="dashboard-logo">⚡</span>
          <h1 className="dashboard-title">Model Builder</h1>
          <span className="dashboard-role-badge">
            {isProfessional ? '💼 Professional' : '🎓 Student'}
          </span>
        </div>
        <div className="dashboard-header-right">
          <span className="dashboard-user-name">{user?.profile?.displayName || user?.email}</span>
          <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
            Sign Out
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        <div className="dashboard-welcome slide-up">
          <h2>
            {isProfessional
              ? `Welcome back, ${user?.profile?.displayName || 'Engineer'}`
              : `Ready to learn, ${user?.profile?.displayName || 'Student'}?`
            }
          </h2>
          <p className="dashboard-welcome-sub">
            {isProfessional
              ? 'Your ML analysis dashboard. Create a project to start.'
              : 'Follow the guided pipeline to build your ML skills step by step.'
            }
          </p>
        </div>

        {/* Project Actions */}
        <div className="dashboard-actions">
          <button
            className="btn btn-primary"
            onClick={() => setShowNewProject(true)}
          >
            + New Project
          </button>
        </div>

        {/* New Project Form */}
        {showNewProject && (
          <div className="new-project-card glass-card fade-in">
            <form onSubmit={createProject}>
              <h3>Create New Project</h3>
              <div className="form-group">
                <label className="form-label" htmlFor="project-name">Project Name</label>
                <input
                  id="project-name"
                  className="form-input"
                  type="text"
                  placeholder="e.g., Customer Churn Prediction"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  required
                  autoFocus
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="project-desc">Description (optional)</label>
                <input
                  id="project-desc"
                  className="form-input"
                  type="text"
                  placeholder="Brief description of your ML task"
                  value={newProjectDesc}
                  onChange={(e) => setNewProjectDesc(e.target.value)}
                />
              </div>
              <div className="new-project-actions">
                <button className="btn btn-primary" type="submit">Create</button>
                <button
                  className="btn btn-ghost"
                  type="button"
                  onClick={() => setShowNewProject(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Projects Grid */}
        <div className="projects-grid">
          {loading ? (
            <div className="projects-loading">
              <div className="spinner" />
            </div>
          ) : projects.length === 0 ? (
            <div className="projects-empty glass-card">
              <span className="projects-empty-icon">📊</span>
              <h3>No projects yet</h3>
              <p>Create your first ML project to get started with the pipeline.</p>
            </div>
          ) : (
            projects.map((project) => (
              <div key={project._id} className="project-card glass-card">
                <div className="project-card-header">
                  <h3 className="project-card-title">{project.name}</h3>
                  <span className={`project-status project-status-${project.status}`}>
                    {project.status.replace('_', ' ')}
                  </span>
                </div>
                {project.description && (
                  <p className="project-card-desc">{project.description}</p>
                )}
                <div className="project-card-meta">
                  <span>Created {new Date(project.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="project-card-actions">
                  <button className="btn btn-secondary btn-sm">Open</button>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => deleteProject(project._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}

export default DashboardPage;
