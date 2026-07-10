import { useState, useEffect } from 'react'
import { getProjects } from '../services/projectService'
import { getSkills } from '../services/skillService'

const Preview = () => {
  const [projects, setProjects] = useState([])
  const [skills, setSkills] = useState([])
  const [profile, setProfile] = useState({})

  useEffect(() => {
    const load = async () => {
      setProjects(await getProjects())
      setSkills(await getSkills())
      const saved = localStorage.getItem('profile')
      if (saved) setProfile(JSON.parse(saved))
    }
    load()
  }, [])

  return (
    <div style={s.container}>
      {/* HERO */}
      <section style={s.hero}>
        <div style={s.heroContent}>
          <div style={s.avatar}>{(profile.name || 'U').charAt(0).toUpperCase()}</div>
          <h1 style={s.heroTitle}>Hi, I'm {profile.name || 'Your Name'} 👋</h1>
          <p style={s.heroSubtitle}>{profile.title || 'Full Stack Developer'}</p>
          <p style={s.bio}>{profile.bio || 'Welcome to my portfolio. I build amazing web applications!'}</p>
          <div style={s.socialLinks}>
            {profile.github && <a href={profile.github} target="_blank" rel="noreferrer" style={s.socialBtn}>💻 GitHub</a>}
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" style={s.socialBtn}>💼 LinkedIn</a>}
            {profile.twitter && <a href={profile.twitter} target="_blank" rel="noreferrer" style={s.socialBtn}>🐦 Twitter</a>}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section style={s.section}>
        <h2 style={s.sectionTitle}>💼 My Projects</h2>
        <div style={s.projectGrid}>
          {projects.map((p) => (
            <div key={p._id} style={s.projectCard}>
              {p.featured && <span style={s.badge}>⭐ Featured</span>}
              <h3 style={s.projectTitle}>{p.title}</h3>
              <p style={s.projectDesc}>{p.description}</p>
              <div style={s.techList}>
                {p.technologies?.map((t, i) => <span key={i} style={s.tech}>{t}</span>)}
              </div>
              <div style={s.links}>
                {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" style={s.linkBtn}>🔗 Live</a>}
                {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" style={s.linkBtn}>💻 Code</a>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section style={s.section}>
        <h2 style={s.sectionTitle}>🛠️ My Skills</h2>
        <div style={s.skillGrid}>
          {skills.map((skill) => (
            <div key={skill._id} style={s.skillCard}>
              <div style={s.skillTop}>
                <span style={{fontSize: '32px'}}>{skill.icon}</span>
                <div>
                  <h3 style={{color: '#fff', margin: 0}}>{skill.name}</h3>
                  <span style={{color: '#6c63ff', fontSize: '12px'}}>{skill.category}</span>
                </div>
              </div>
              <div style={s.progressBg}>
                <div style={{...s.progressBar, width: `${skill.level}%`}}></div>
              </div>
              <p style={{color: '#888', textAlign: 'right', margin: '8px 0 0 0', fontSize: '13px'}}>{skill.level}%</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section style={s.contact}>
        <h2 style={s.sectionTitle}>📬 Get In Touch</h2>
        <div style={s.contactInfo}>
          {profile.email && <p style={s.contactItem}>📧 {profile.email}</p>}
          {profile.phone && <p style={s.contactItem}>📱 {profile.phone}</p>}
          {profile.location && <p style={s.contactItem}>📍 {profile.location}</p>}
        </div>
      </section>

      <footer style={s.footer}>
        <p>© 2025 {profile.name || 'Portfolio'}. Built with React & Node.js</p>
      </footer>
    </div>
  )
}

const s = {
  container: { background: '#0f0f0f', color: '#fff', minHeight: '100vh', fontFamily: 'system-ui' },
  hero: { padding: '80px 32px', textAlign: 'center', background: 'linear-gradient(135deg, #1a1a2e, #0f0f0f)' },
  heroContent: { maxWidth: '800px', margin: '0 auto' },
  avatar: { width: '120px', height: '120px', borderRadius: '50%', background: 'linear-gradient(135deg, #6c63ff, #3ecfcf)', margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px', fontWeight: '700' },
  heroTitle: { fontSize: '48px', margin: '0 0 12px 0' },
  heroSubtitle: { fontSize: '24px', color: '#3ecfcf', margin: '0 0 20px 0' },
  bio: { fontSize: '16px', color: '#aaa', maxWidth: '600px', margin: '0 auto 32px', lineHeight: '1.6' },
  socialLinks: { display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' },
  socialBtn: { background: '#1a1a2e', color: '#fff', padding: '12px 24px', borderRadius: '10px', textDecoration: 'none', border: '1px solid #2a2a3e', fontWeight: '600' },
  section: { padding: '60px 32px', maxWidth: '1200px', margin: '0 auto' },
  sectionTitle: { fontSize: '36px', textAlign: 'center', marginBottom: '40px' },
  projectGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' },
  projectCard: { background: '#1a1a2e', border: '1px solid #2a2a3e', borderRadius: '14px', padding: '24px', position: 'relative' },
  badge: { position: 'absolute', top: '16px', right: '16px', background: '#ffb84d', color: '#000', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '700' },
  projectTitle: { margin: '0 0 12px 0', fontSize: '20px' },
  projectDesc: { color: '#aaa', marginBottom: '16px', lineHeight: '1.5' },
  techList: { display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' },
  tech: { background: '#6c63ff20', color: '#6c63ff', padding: '4px 10px', borderRadius: '6px', fontSize: '12px' },
  links: { display: 'flex', gap: '12px' },
  linkBtn: { background: 'linear-gradient(135deg, #6c63ff, #3ecfcf)', color: '#fff', padding: '8px 16px', borderRadius: '8px', textDecoration: 'none', fontSize: '13px', fontWeight: '600' },
  skillGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' },
  skillCard: { background: '#1a1a2e', border: '1px solid #2a2a3e', borderRadius: '14px', padding: '20px' },
  skillTop: { display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '16px' },
  progressBg: { background: '#0f0f1e', height: '8px', borderRadius: '4px', overflow: 'hidden' },
  progressBar: { background: 'linear-gradient(90deg, #6c63ff, #3ecfcf)', height: '100%' },
  contact: { padding: '60px 32px', textAlign: 'center', background: 'linear-gradient(135deg, #1a1a2e, #0f0f0f)' },
  contactInfo: { maxWidth: '600px', margin: '0 auto' },
  contactItem: { fontSize: '18px', color: '#aaa', margin: '12px 0' },
  footer: { padding: '24px', textAlign: 'center', color: '#666', borderTop: '1px solid #2a2a3e' },
}

export default Preview