import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSkills, createSkill, updateSkill, deleteSkill } from '../services/skillService'
import toast from 'react-hot-toast'

const Skills = () => {
  const navigate = useNavigate()
  const [skills, setSkills] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({ name: '', category: 'Frontend', level: 50, icon: '⚡' })

  useEffect(() => { loadSkills() }, [])

  const loadSkills = async () => {
    try { setSkills(await getSkills()) } catch (err) { console.error(err) }
  }

 const handleSubmit = async (e) => {
  e.preventDefault()
  try {
    if (editingId) {
      await updateSkill(editingId, formData)
      toast.success('✅ Skill updated!')
    } else {
      await createSkill(formData)
      toast.success('🎉 Skill added!')
    }
    resetForm()
    loadSkills()
  } catch (err) {
    toast.error('Failed to save skill')
  }
}

  const handleEdit = (s) => {
    setEditingId(s._id)
    setFormData({ name: s.name, category: s.category, level: s.level, icon: s.icon })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
  if (window.confirm('Delete this skill?')) {
    try {
      await deleteSkill(id)
      toast.success('🗑️ Skill deleted!')
      loadSkills()
    } catch (err) {
      toast.error('Failed to delete')
    }
  }
}

  const resetForm = () => {
    setFormData({ name: '', category: 'Frontend', level: 50, icon: '⚡' })
    setEditingId(null)
    setShowModal(false)
  }

  return (
    <div style={s.container}>
      <header style={s.header}>
        <div>
          <button onClick={() => navigate('/dashboard')} style={s.backBtn}>← Back</button>
          <h1 style={s.title}>🛠️ My Skills</h1>
          <p style={s.subtitle}>{skills.length} skills</p>
        </div>
        <button onClick={() => setShowModal(true)} style={s.addBtn}>➕ Add Skill</button>
      </header>

      <div style={s.grid}>
        {skills.map((skill) => (
          <div key={skill._id} style={s.card}>
            <div style={s.cardHeader}>
              <span style={s.icon}>{skill.icon}</span>
              <div>
                <h3 style={s.cardTitle}>{skill.name}</h3>
                <span style={s.category}>{skill.category}</span>
              </div>
            </div>
            <div style={s.progressBg}>
              <div style={{ ...s.progressBar, width: `${skill.level}%` }}></div>
            </div>
            <p style={s.level}>{skill.level}%</p>
            <div style={s.actions}>
              <button onClick={() => handleEdit(skill)} style={s.editBtn}>✏️ Edit</button>
              <button onClick={() => handleDelete(skill._id)} style={s.deleteBtn}>🗑️ Delete</button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div style={s.overlay} onClick={resetForm}>
          <div style={s.modal} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ color: '#fff', marginTop: 0 }}>{editingId ? '✏️ Edit' : '➕ Add'} Skill</h2>
            <form onSubmit={handleSubmit} style={s.form}>
              <input placeholder="Skill Name (e.g. React)" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} style={s.input} required />
              <input placeholder="Icon (emoji)" value={formData.icon} onChange={(e) => setFormData({...formData, icon: e.target.value})} style={s.input} />
              <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} style={s.input}>
                <option>Frontend</option>
                <option>Backend</option>
                <option>Database</option>
                <option>Tools</option>
                <option>Other</option>
              </select>
              <label style={{ color: '#fff' }}>Level: {formData.level}%</label>
              <input type="range" min="0" max="100" value={formData.level} onChange={(e) => setFormData({...formData, level: parseInt(e.target.value)})} />
              <div style={{ display: 'flex', gap: '12px' }}>
                <button type="button" onClick={resetForm} style={s.cancelBtn}>Cancel</button>
                <button type="submit" style={s.saveBtn}>{editingId ? '💾 Update' : '➕ Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

const s = {
  container: { minHeight: '100vh', background: '#0f0f0f', padding: '32px', fontFamily: 'system-ui' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' },
  backBtn: { background: 'transparent', border: '1px solid #333', color: '#888', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', marginBottom: '12px' },
  title: { color: '#fff', fontSize: '32px', margin: '0 0 6px 0' },
  subtitle: { color: '#888', margin: 0 },
  addBtn: { background: 'linear-gradient(135deg, #6c63ff, #3ecfcf)', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '10px', cursor: 'pointer', fontWeight: '700' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' },
  card: { background: '#1a1a2e', border: '1px solid #2a2a3e', borderRadius: '14px', padding: '20px' },
  cardHeader: { display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '16px' },
  icon: { fontSize: '32px' },
  cardTitle: { color: '#fff', margin: '0 0 4px 0', fontSize: '18px' },
  category: { color: '#6c63ff', fontSize: '12px', fontWeight: '600' },
  progressBg: { background: '#0f0f1e', height: '8px', borderRadius: '4px', overflow: 'hidden', marginBottom: '8px' },
  progressBar: { background: 'linear-gradient(90deg, #6c63ff, #3ecfcf)', height: '100%', borderRadius: '4px' },
  level: { color: '#aaa', textAlign: 'right', margin: '0 0 16px 0', fontSize: '13px' },
  actions: { display: 'flex', gap: '8px' },
  editBtn: { flex: 1, background: '#6c63ff20', color: '#6c63ff', border: 'none', padding: '8px', borderRadius: '8px', cursor: 'pointer' },
  deleteBtn: { flex: 1, background: '#ff475720', color: '#ff4757', border: 'none', padding: '8px', borderRadius: '8px', cursor: 'pointer' },
  overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modal: { background: '#1a1a2e', borderRadius: '16px', padding: '32px', width: '90%', maxWidth: '450px' },
  form: { display: 'flex', flexDirection: 'column', gap: '12px' },
  input: { background: '#0f0f1e', border: '1px solid #2a2a3e', color: '#fff', padding: '12px', borderRadius: '8px', fontSize: '14px', outline: 'none' },
  cancelBtn: { flex: 1, background: 'transparent', border: '1px solid #444', color: '#888', padding: '12px', borderRadius: '8px', cursor: 'pointer' },
  saveBtn: { flex: 2, background: 'linear-gradient(135deg, #6c63ff, #3ecfcf)', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700' },
}

export default Skills