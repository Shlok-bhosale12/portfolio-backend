import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from '../services/projectService'

const Projects = () => {
  const navigate = useNavigate()
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('newest')
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    technologies: '',
    liveUrl: '',
    githubUrl: '',
    featured: false,
  })

  useEffect(() => {
    loadProjects()
  }, [])

  const loadProjects = async () => {
    setLoading(true)
    try {
      const data = await getProjects()
      setProjects(data)
    } catch (err) {
      toast.error('Failed to load projects')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const data = {
        ...formData,
        technologies: formData.technologies.split(',').map((t) => t.trim()),
      }
      if (editingId) {
        await updateProject(editingId, data)
        toast.success('✅ Project updated!')
      } else {
        await createProject(data)
        toast.success('🎉 Project created!')
      }
      resetForm()
      loadProjects()
    } catch (err) {
      toast.error('Failed to save project')
    }
  }

  const handleEdit = (project) => {
    setEditingId(project._id)
    setFormData({
      title: project.title,
      description: project.description,
      image: project.image || '',
      technologies: project.technologies.join(', '),
      liveUrl: project.liveUrl || '',
      githubUrl: project.githubUrl || '',
      featured: project.featured || false,
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Delete this project?')) {
      try {
        await deleteProject(id)
        toast.success('🗑️ Project deleted!')
        loadProjects()
      } catch (err) {
        toast.error('Failed to delete')
      }
    }
  }

  const resetForm = () => {
    setFormData({
      title: '', description: '', image: '',
      technologies: '', liveUrl: '', githubUrl: '', featured: false,
    })
    setEditingId(null)
    setShowModal(false)
  }

  // 🔍 FILTER & SEARCH LOGIC
  const filteredProjects = projects
    .filter(p => {
      const matchesSearch = 
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.technologies?.some(t => t.toLowerCase().includes(search.toLowerCase()))
      
      const matchesFilter = 
        filter === 'all' ||
        (filter === 'featured' && p.featured) ||
        (filter === 'regular' && !p.featured)
      
      return matchesSearch && matchesFilter
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt)
      if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt)
      if (sortBy === 'name') return a.title.localeCompare(b.title)
      return 0
    })

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div>
          <button onClick={() => navigate('/dashboard')} style={styles.backBtn}>
            ← Back
          </button>
          <h1 style={styles.title}>💼 My Projects</h1>
          <p style={styles.subtitle}>
            {filteredProjects.length} of {projects.length} projects
          </p>
        </div>
        <button onClick={() => setShowModal(true)} style={styles.addBtn}>
          ➕ Add Project
        </button>
      </header>

      {/* 🔍 SEARCH & FILTERS */}
      <div style={styles.filterBar}>
        <input
          type="text"
          placeholder="🔍 Search by title, description, or tech..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchInput}
        />
        
        <select 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
          style={styles.select}
        >
          <option value="all">All Projects</option>
          <option value="featured">⭐ Featured Only</option>
          <option value="regular">Regular Only</option>
        </select>

        <select 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
          style={styles.select}
        >
          <option value="newest">📅 Newest First</option>
          <option value="oldest">📅 Oldest First</option>
          <option value="name">🔤 Name A-Z</option>
        </select>

        {(search || filter !== 'all') && (
          <button 
            onClick={() => { setSearch(''); setFilter('all') }}
            style={styles.clearBtn}
          >
            ✕ Clear
          </button>
        )}
      </div>

      {loading ? (
        <div style={styles.loadingContainer}>
          <div style={styles.spinner}></div>
          <p style={{color: '#888', marginTop: 20}}>Loading projects...</p>
        </div>
      ) : filteredProjects.length === 0 ? (
        <div style={styles.empty}>
          {projects.length === 0 ? (
            <>
              <h2>📭 No projects yet</h2>
              <p>Click "Add Project" to create your first one!</p>
            </>
          ) : (
            <>
              <h2>🔍 No matches found</h2>
              <p>Try adjusting your search or filters</p>
            </>
          )}
        </div>
      ) : (
        <div style={styles.grid}>
          {filteredProjects.map((project) => (
            <div key={project._id} style={styles.card}>
              {project.featured && <span style={styles.badge}>⭐ Featured</span>}
              <h3 style={styles.cardTitle}>{project.title}</h3>
              <p style={styles.cardDesc}>{project.description}</p>

              <div style={styles.techList}>
                {project.technologies.map((tech, i) => (
                  <span key={i} style={styles.techTag}>{tech}</span>
                ))}
              </div>

              <div style={styles.links}>
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" style={styles.link}>
                    🔗 Live
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" style={styles.link}>
                    💻 GitHub
                  </a>
                )}
              </div>

              <div style={styles.actions}>
                <button onClick={() => handleEdit(project)} style={styles.editBtn}>
                  ✏️ Edit
                </button>
                <button onClick={() => handleDelete(project._id)} style={styles.deleteBtn}>
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL */}
      {showModal && (
        <div style={styles.modalOverlay} onClick={resetForm}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h2 style={styles.modalTitle}>
              {editingId ? '✏️ Edit Project' : '➕ Add New Project'}
            </h2>

            <form onSubmit={handleSubmit} style={styles.form}>
              <input
                type="text"
                placeholder="Project Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                style={styles.input}
                required
              />

              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                style={{ ...styles.input, minHeight: '80px', resize: 'vertical' }}
                required
              />

              <input
                type="text"
                placeholder="Image URL (optional)"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                style={styles.input}
              />

              <input
                type="text"
                placeholder="Technologies (comma separated: React, Node, MongoDB)"
                value={formData.technologies}
                onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                style={styles.input}
                required
              />

              <input
                type="text"
                placeholder="Live URL (optional)"
                value={formData.liveUrl}
                onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                style={styles.input}
              />

              <input
                type="text"
                placeholder="GitHub URL (optional)"
                value={formData.githubUrl}
                onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                style={styles.input}
              />

              <label style={styles.checkbox}>
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                />
                ⭐ Mark as Featured
              </label>

              <div style={styles.modalActions}>
                <button type="button" onClick={resetForm} style={styles.cancelBtn}>
                  Cancel
                </button>
                <button type="submit" style={styles.saveBtn}>
                  {editingId ? '💾 Update' : '➕ Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

const styles = {
  container: { minHeight: '100vh', background: '#0f0f0f', padding: '32px', fontFamily: 'system-ui' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  backBtn: { background: 'transparent', border: '1px solid #333', color: '#888', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', marginBottom: '12px' },
  title: { color: '#fff', fontSize: '32px', margin: '0 0 6px 0' },
  subtitle: { color: '#888', margin: 0 },
  addBtn: { background: 'linear-gradient(135deg, #6c63ff, #3ecfcf)', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '10px', cursor: 'pointer', fontSize: '15px', fontWeight: '700' },
  filterBar: { display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' },
  searchInput: { flex: 1, minWidth: '200px', background: '#1a1a2e', border: '1px solid #2a2a3e', color: '#fff', padding: '12px 16px', borderRadius: '10px', fontSize: '14px', outline: 'none' },
  select: { background: '#1a1a2e', border: '1px solid #2a2a3e', color: '#fff', padding: '12px 16px', borderRadius: '10px', fontSize: '14px', outline: 'none', cursor: 'pointer' },
  clearBtn: { background: '#ff475720', color: '#ff4757', border: '1px solid #ff4757', padding: '12px 16px', borderRadius: '10px', cursor: 'pointer', fontWeight: '600' },
  loadingContainer: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px' },
  spinner: { width: '50px', height: '50px', border: '4px solid #2a2a3e', borderTop: '4px solid #6c63ff', borderRadius: '50%', animation: 'spin 1s linear infinite' },
  empty: { textAlign: 'center', color: '#666', padding: '60px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' },
  card: { background: '#1a1a2e', border: '1px solid #2a2a3e', borderRadius: '14px', padding: '24px', position: 'relative' },
  badge: { position: 'absolute', top: '16px', right: '16px', background: '#ffb84d', color: '#000', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '700' },
  cardTitle: { color: '#fff', fontSize: '20px', margin: '0 0 10px 0' },
  cardDesc: { color: '#aaa', fontSize: '14px', marginBottom: '16px', lineHeight: '1.5' },
  techList: { display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' },
  techTag: { background: '#6c63ff20', color: '#6c63ff', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: '600' },
  links: { display: 'flex', gap: '12px', marginBottom: '16px' },
  link: { color: '#3ecfcf', textDecoration: 'none', fontSize: '13px', fontWeight: '600' },
  actions: { display: 'flex', gap: '8px', borderTop: '1px solid #2a2a3e', paddingTop: '16px' },
  editBtn: { flex: 1, background: '#6c63ff20', color: '#6c63ff', border: 'none', padding: '8px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' },
  deleteBtn: { flex: 1, background: '#ff475720', color: '#ff4757', border: 'none', padding: '8px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' },
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modal: { background: '#1a1a2e', border: '1px solid #2a2a3e', borderRadius: '16px', padding: '32px', width: '90%', maxWidth: '500px', maxHeight: '90vh', overflow: 'auto' },
  modalTitle: { color: '#fff', margin: '0 0 24px 0' },
  form: { display: 'flex', flexDirection: 'column', gap: '14px' },
  input: { background: '#0f0f1e', border: '1px solid #2a2a3e', color: '#fff', padding: '12px 16px', borderRadius: '8px', fontSize: '14px', outline: 'none', fontFamily: 'inherit' },
  checkbox: { color: '#fff', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' },
  modalActions: { display: 'flex', gap: '12px', marginTop: '10px' },
  cancelBtn: { flex: 1, background: 'transparent', border: '1px solid #444', color: '#888', padding: '12px', borderRadius: '8px', cursor: 'pointer' },
  saveBtn: { flex: 2, background: 'linear-gradient(135deg, #6c63ff, #3ecfcf)', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700' },
}

export default Projects