import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ProfileImage from '../components/ProfileImage'

const Settings = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [profileImg, setProfileImg] = useState(null)
  const [profile, setProfile] = useState({
    name: '', title: '', bio: '', email: '', phone: '', location: '',
    github: '', linkedin: '', twitter: '',
  })

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) setUser(JSON.parse(storedUser))
    const saved = localStorage.getItem(`profile_${storedUser ? JSON.parse(storedUser).id : ''}`)
    if (saved) setProfile(JSON.parse(saved))

    // Load saved profile image
    const savedImg = localStorage.getItem('profileImage')
    if (savedImg) setProfileImg(savedImg)
  }, [])

  const handleSave = (e) => {
    e.preventDefault()
    localStorage.setItem(`profile_${user.id}`, JSON.stringify(profile))
    alert('✅ Settings saved successfully!')
  }

  const handleImageUpload = (imageUrl) => {
    const fullUrl = `http://localhost:5000${imageUrl}`
    setProfileImg(fullUrl)
    localStorage.setItem('profileImage', fullUrl)
    alert('✅ Profile image updated successfully!')
  }

  return (
    <div style={s.container}>
      <header style={s.header}>
        <button onClick={() => navigate('/dashboard')} style={s.backBtn}>← Back</button>
        <h1 style={s.title}>⚙️ Settings</h1>
        <p style={s.subtitle}>Manage your portfolio profile</p>
      </header>

      <div style={s.grid}>
        {/* Profile Info */}
        <div style={s.card}>
          <h2 style={s.cardTitle}>👤 Profile Information</h2>
          <form onSubmit={handleSave} style={s.form}>
            <input placeholder="Full Name" value={profile.name} onChange={(e) => setProfile({...profile, name: e.target.value})} style={s.input} />
            <input placeholder="Professional Title (e.g. Full Stack Developer)" value={profile.title} onChange={(e) => setProfile({...profile, title: e.target.value})} style={s.input} />
            <textarea placeholder="Bio / About me" value={profile.bio} onChange={(e) => setProfile({...profile, bio: e.target.value})} style={{...s.input, minHeight: '100px'}} />
            <input placeholder="Email" value={profile.email} onChange={(e) => setProfile({...profile, email: e.target.value})} style={s.input} />
            <input placeholder="Phone" value={profile.phone} onChange={(e) => setProfile({...profile, phone: e.target.value})} style={s.input} />
            <input placeholder="Location" value={profile.location} onChange={(e) => setProfile({...profile, location: e.target.value})} style={s.input} />

            <h3 style={{color: '#fff', marginTop: '20px'}}>🌐 Social Links</h3>
            <input placeholder="GitHub URL" value={profile.github} onChange={(e) => setProfile({...profile, github: e.target.value})} style={s.input} />
            <input placeholder="LinkedIn URL" value={profile.linkedin} onChange={(e) => setProfile({...profile, linkedin: e.target.value})} style={s.input} />
            <input placeholder="Twitter URL" value={profile.twitter} onChange={(e) => setProfile({...profile, twitter: e.target.value})} style={s.input} />

            <button type="submit" style={s.saveBtn}>💾 Save Settings</button>
          </form>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* ✅ Profile Image Card */}
          <div style={s.card}>
            <h2 style={s.cardTitle}>🖼️ Profile Image</h2>

            {/* Current Image Preview */}
            <div style={s.avatarContainer}>
              {profileImg ? (
                <img
                  src={profileImg}
                  alt="Profile"
                  style={s.avatarImg}
                />
              ) : (
                <div style={s.avatarPlaceholder}>
                  {user?.username?.charAt(0).toUpperCase() || 'A'}
                </div>
              )}
              <div>
                <p style={{ color: '#fff', fontWeight: '600', margin: '0 0 4px 0' }}>
                  {user?.username || 'Admin'}
                </p>
                <p style={{ color: '#888', fontSize: '13px', margin: 0 }}>
                  Click below to change your photo
                </p>
              </div>
            </div>

            {/* Upload Component */}
            <div style={{ marginTop: '16px' }}>
              <ProfileImage onUpload={handleImageUpload} />
            </div>
          </div>

          {/* Account Info */}
          <div style={s.card}>
            <h2 style={s.cardTitle}>🔐 Account</h2>
            <div style={s.infoItem}>
              <span style={s.infoLabel}>Username</span>
              <span style={s.infoValue}>{user?.username}</span>
            </div>
            <div style={s.infoItem}>
              <span style={s.infoLabel}>Email</span>
              <span style={s.infoValue}>{user?.email}</span>
            </div>
            <div style={s.infoItem}>
              <span style={s.infoLabel}>Role</span>
              <span style={s.infoValue}>Admin</span>
            </div>

            <h2 style={{...s.cardTitle, marginTop: '30px'}}>🎨 Preferences</h2>
            <div style={s.infoItem}>
              <span style={s.infoLabel}>Theme</span>
              <span style={s.infoValue}>Dark Mode 🌙</span>
            </div>
            <div style={s.infoItem}>
              <span style={s.infoLabel}>Language</span>
              <span style={s.infoValue}>English</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

const s = {
  container: { minHeight: '100vh', background: '#0f0f0f', padding: '32px', fontFamily: 'system-ui' },
  header: { marginBottom: '32px' },
  backBtn: { background: 'transparent', border: '1px solid #333', color: '#888', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', marginBottom: '12px' },
  title: { color: '#fff', fontSize: '32px', margin: '0 0 6px 0' },
  subtitle: { color: '#888', margin: 0 },
  grid: { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' },
  card: { background: '#1a1a2e', border: '1px solid #2a2a3e', borderRadius: '14px', padding: '24px' },
  cardTitle: { color: '#fff', margin: '0 0 20px 0' },
  form: { display: 'flex', flexDirection: 'column', gap: '12px' },
  input: { background: '#0f0f1e', border: '1px solid #2a2a3e', color: '#fff', padding: '12px', borderRadius: '8px', fontSize: '14px', outline: 'none', fontFamily: 'inherit' },
  saveBtn: { background: 'linear-gradient(135deg, #6c63ff, #3ecfcf)', color: '#fff', border: 'none', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700', marginTop: '10px' },
  infoItem: { display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #2a2a3e' },
  infoLabel: { color: '#888' },
  infoValue: { color: '#fff', fontWeight: '600' },
  avatarContainer: { display: 'flex', alignItems: 'center', gap: '16px' },
  avatarImg: { width: '70px', height: '70px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #6c63ff' },
  avatarPlaceholder: { width: '70px', height: '70px', borderRadius: '50%', background: 'linear-gradient(135deg, #6c63ff, #3ecfcf)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '28px', fontWeight: '700', flexShrink: 0 },
}

export default Settings