import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getProjects } from '../services/projectService'
import { getSkills } from '../services/skillService'
import { getMessages } from '../services/messageService'

const Dashboard = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [activeMenu, setActiveMenu] = useState('dashboard')
  const [counts, setCounts] = useState({ projects: 0, skills: 0, messages: 0 })
  const [recent, setRecent] = useState([])
  const [allData, setAllData] = useState({ projects: [], skills: [], messages: [] })
  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState('all')

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) setUser(JSON.parse(storedUser))
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [projects, skills, messages] = await Promise.all([
        getProjects(),
        getSkills(),
        getMessages().catch(() => []),
      ])
      setAllData({ projects, skills, messages })
      setCounts({
        projects: projects.length,
        skills: skills.length,
        messages: messages.length,
      })
      const activities = []
      projects.slice(0, 2).forEach(p => activities.push({ text: 'Project: ' + p.title, time: new Date(p.createdAt).toLocaleDateString(), color: '#6c63ff' }))
      skills.slice(0, 2).forEach(s => activities.push({ text: 'Skill: ' + s.name, time: new Date(s.createdAt).toLocaleDateString(), color: '#3ecfcf' }))
      messages.slice(0, 2).forEach(m => activities.push({ text: 'Message from ' + m.name, time: new Date(m.createdAt).toLocaleDateString(), color: '#ff6b9d' }))
      setRecent(activities.slice(0, 5))
    } catch (err) { console.error(err) }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  const handleMenuClick = (id) => {
    setActiveMenu(id)
    if (id === 'dashboard') navigate('/dashboard')
    if (id === 'projects') navigate('/projects')
    if (id === 'skills') navigate('/skills')
    if (id === 'messages') navigate('/messages')
    if (id === 'settings') navigate('/settings')
  }

  const s = search.toLowerCase()
  const filteredProjects = search && (filterType === 'all' || filterType === 'projects')
    ? allData.projects.filter(p => 
        p.title.toLowerCase().includes(s) ||
        p.description.toLowerCase().includes(s))
    : []
  
  const filteredSkills = search && (filterType === 'all' || filterType === 'skills')
    ? allData.skills.filter(sk => sk.name.toLowerCase().includes(s))
    : []
  
  const filteredMessages = search && (filterType === 'all' || filterType === 'messages')
    ? allData.messages.filter(m => 
        m.name.toLowerCase().includes(s) ||
        m.message.toLowerCase().includes(s))
    : []

  const totalResults = filteredProjects.length + filteredSkills.length + filteredMessages.length

  const stats = [
    { label: 'Total Projects', value: counts.projects, icon: '💼', color: '#6c63ff' },
    { label: 'Skills', value: counts.skills, icon: '🛠️', color: '#3ecfcf' },
    { label: 'Messages', value: counts.messages, icon: '📩', color: '#ff6b9d' },
    { label: 'Total Items', value: counts.projects + counts.skills, icon: '📊', color: '#ffb84d' },
  ]

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'projects', label: 'Projects', icon: '💼' },
    { id: 'skills', label: 'Skills', icon: '🛠️' },
    { id: 'messages', label: 'Messages', icon: '📩' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ]

  return (
    <div style={styles.container}>
      <aside style={styles.sidebar}>
        <div style={styles.logo}><h2 style={styles.logoText}>🚀 Admin</h2></div>
        <nav style={styles.nav}>
          {menuItems.map((item) => (
            <div key={item.id} onClick={() => handleMenuClick(item.id)}
              style={{ ...styles.menuItem, ...(activeMenu === item.id ? styles.menuItemActive : {}) }}>
              <span style={styles.menuIcon}>{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </nav>
        <button onClick={handleLogout} style={styles.logoutBtn}>🚪 Logout</button>
      </aside>

      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <h1 style={styles.welcome}>Welcome back, {user?.username || 'Admin'}! 👋</h1>
            <p style={styles.subtitle}>Live dashboard with search</p>
          </div>
          <div style={styles.avatar}>{user?.username?.charAt(0).toUpperCase() || 'A'}</div>
        </header>

        <div style={styles.searchBar}>
          <input
            type="text"
            placeholder="🔍 Search projects, skills, messages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.searchInput}
          />
          <select 
            value={filterType} 
            onChange={(e) => setFilterType(e.target.value)}
            style={styles.filterSelect}
          >
            <option value="all">🌐 All</option>
            <option value="projects">💼 Projects</option>
            <option value="skills">🛠️ Skills</option>
            <option value="messages">📩 Messages</option>
          </select>
          {search && (
            <button onClick={() => setSearch('')} style={styles.clearBtn}>
              ✕ Clear
            </button>
          )}
        </div>

        {search && (
          <p style={styles.resultCount}>
            Found <b>{totalResults}</b> result{totalResults !== 1 ? 's' : ''}
          </p>
        )}

        {search && totalResults > 0 && (
          <div style={styles.resultsSection}>
            {filteredProjects.length > 0 && (
              <div style={styles.resultBlock}>
                <h3 style={styles.resultHeader}>💼 Projects ({filteredProjects.length})</h3>
                <div style={styles.resultGrid}>
                  {filteredProjects.map(p => (
                    <div key={p._id} style={styles.resultCard} onClick={() => navigate('/projects')}>
                      <h4 style={styles.resultTitle}>{p.title}</h4>
                      <p style={styles.resultDesc}>{p.description.substring(0, 80)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {filteredSkills.length > 0 && (
              <div style={styles.resultBlock}>
                <h3 style={styles.resultHeader}>🛠️ Skills ({filteredSkills.length})</h3>
                <div style={styles.resultGrid}>
                  {filteredSkills.map(sk => (
                    <div key={sk._id} style={styles.resultCard} onClick={() => navigate('/skills')}>
                      <h4 style={styles.resultTitle}>{sk.icon} {sk.name}</h4>
                      <p style={styles.resultDesc}>{sk.category} - {sk.level}%</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {filteredMessages.length > 0 && (
              <div style={styles.resultBlock}>
                <h3 style={styles.resultHeader}>📩 Messages ({filteredMessages.length})</h3>
                <div style={styles.resultGrid}>
                  {filteredMessages.map(m => (
                    <div key={m._id} style={styles.resultCard} onClick={() => navigate('/messages')}>
                      <h4 style={styles.resultTitle}>{m.name}</h4>
                      <p style={styles.resultDesc}>{m.message.substring(0, 60)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {search && totalResults === 0 && (
          <div style={styles.noResults}>
            <h2>🔍 No results found</h2>
            <p>Try different keywords</p>
          </div>
        )}

        {!search && (
          <>
            <div style={styles.statsGrid}>
              {stats.map((stat, i) => (
                <div key={i} style={styles.statCard}>
                  <div style={{ ...styles.statIcon, background: stat.color + '20' }}>
                    <span style={{ fontSize: '28px' }}>{stat.icon}</span>
                  </div>
                  <div>
                    <p style={styles.statLabel}>{stat.label}</p>
                    <h2 style={styles.statValue}>{stat.value}</h2>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.contentGrid}>
              <div style={styles.card}>
                <h3 style={styles.cardTitle}>📈 Recent Activity</h3>
                <div style={styles.activityList}>
                  {recent.length === 0 ? (
                    <p style={{ color: '#666' }}>No activity yet</p>
                  ) : recent.map((act, i) => (
                    <div key={i} style={styles.activityItem}>
                      <span style={{ ...styles.activityDot, background: act.color }}></span>
                      <div>
                        <p style={styles.activityText}>{act.text}</p>
                        <span style={styles.activityTime}>{act.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={styles.card}>
                <h3 style={styles.cardTitle}>⚡ Quick Actions</h3>
                <div style={styles.actionsGrid}>
                  <button style={styles.actionBtn} onClick={() => navigate('/projects')}>➕ Add Project</button>
                  <button style={styles.actionBtn} onClick={() => navigate('/skills')}>🛠️ Add Skill</button>
                  <button style={styles.actionBtn} onClick={() => navigate('/analytics')}>📊 Analytics</button>
                  <button style={styles.actionBtn} onClick={() => window.open('/preview', '_blank')}>👁️ Preview</button>
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  )
}

const styles = {
  container: { display: 'flex', minHeight: '100vh', background: '#0f0f0f', fontFamily: 'system-ui' },
  sidebar: { width: '260px', background: '#1a1a2e', borderRight: '1px solid #2a2a3e', padding: '24px', display: 'flex', flexDirection: 'column' },
  logo: { marginBottom: '40px' },
  logoText: { color: '#fff', fontSize: '24px', margin: 0 },
  nav: { flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' },
  menuItem: { display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '10px', color: '#888', cursor: 'pointer', fontSize: '15px', fontWeight: '500' },
  menuItemActive: { background: 'linear-gradient(135deg, #6c63ff, #3ecfcf)', color: '#fff' },
  menuIcon: { fontSize: '20px' },
  logoutBtn: { background: 'transparent', border: '1px solid #ff4757', color: '#ff4757', padding: '12px', borderRadius: '10px', cursor: 'pointer', fontWeight: '600' },
  main: { flex: 1, padding: '32px', overflow: 'auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  welcome: { color: '#fff', fontSize: '28px', margin: '0 0 6px 0' },
  subtitle: { color: '#888', margin: 0 },
  avatar: { width: '50px', height: '50px', borderRadius: '50%', background: 'linear-gradient(135deg, #6c63ff, #3ecfcf)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '20px', fontWeight: '700' },
  searchBar: { display: 'flex', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' },
  searchInput: { flex: 1, minWidth: '250px', background: '#1a1a2e', border: '1px solid #2a2a3e', color: '#fff', padding: '14px 18px', borderRadius: '12px', fontSize: '15px', outline: 'none' },
  filterSelect: { background: '#1a1a2e', border: '1px solid #2a2a3e', color: '#fff', padding: '14px 18px', borderRadius: '12px', fontSize: '14px', outline: 'none', cursor: 'pointer' },
  clearBtn: { background: '#ff475720', color: '#ff4757', border: '1px solid #ff4757', padding: '14px 18px', borderRadius: '12px', cursor: 'pointer', fontWeight: '600' },
  resultCount: { color: '#888', marginBottom: '16px', fontSize: '14px' },
  resultsSection: { marginBottom: '24px' },
  resultBlock: { marginBottom: '24px' },
  resultHeader: { color: '#fff', marginBottom: '16px', fontSize: '18px' },
  resultGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' },
  resultCard: { background: '#1a1a2e', border: '1px solid #2a2a3e', borderRadius: '12px', padding: '16px', cursor: 'pointer' },
  resultTitle: { color: '#fff', margin: '0 0 6px 0', fontSize: '15px' },
  resultDesc: { color: '#888', margin: 0, fontSize: '13px' },
  noResults: { textAlign: 'center', padding: '80px 20px', color: '#666' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '32px' },
  statCard: { background: '#1a1a2e', border: '1px solid #2a2a3e', borderRadius: '14px', padding: '24px', display: 'flex', alignItems: 'center', gap: '16px' },
  statIcon: { width: '60px', height: '60px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  statLabel: { color: '#888', fontSize: '13px', margin: '0 0 4px 0' },
  statValue: { color: '#fff', fontSize: '26px', margin: 0, fontWeight: '700' },
  contentGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' },
  card: { background: '#1a1a2e', border: '1px solid #2a2a3e', borderRadius: '14px', padding: '24px' },
  cardTitle: { color: '#fff', fontSize: '18px', margin: '0 0 20px 0' },
  activityList: { display: 'flex', flexDirection: 'column', gap: '12px' },
  activityItem: { display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: '#0f0f1e', borderRadius: '10px' },
  activityDot: { width: '10px', height: '10px', borderRadius: '50%', flexShrink: 0 },
  activityText: { color: '#fff', margin: 0, fontSize: '14px' },
  activityTime: { color: '#666', fontSize: '12px' },
  actionsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' },
  actionBtn: { background: '#0f0f1e', border: '1px solid #2a2a3e', color: '#fff', padding: '16px', borderRadius: '10px', cursor: 'pointer', fontWeight: '600' },
}

export default Dashboard