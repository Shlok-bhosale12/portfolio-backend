import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMessages, deleteMessage } from '../services/messageService'
import toast from 'react-hot-toast'

const Messages = () => {
  const navigate = useNavigate()
  const [messages, setMessages] = useState([])

  useEffect(() => { loadMessages() }, [])

  const loadMessages = async () => {
    try { setMessages(await getMessages()) } catch (err) { console.error(err) }
  }

 const handleDelete = async (id) => {
  if (window.confirm('Delete this message?')) {
    try {
      await deleteMessage(id)
      toast.success('🗑️ Message deleted!')
      loadMessages()
    } catch (err) {
      toast.error('Failed to delete')
    }
  }
}

  return (
    <div style={s.container}>
      <header style={s.header}>
        <button onClick={() => navigate('/dashboard')} style={s.backBtn}>← Back</button>
        <h1 style={s.title}>📩 Messages ({messages.length})</h1>
      </header>

      {messages.length === 0 ? (
        <p style={{ color: '#888', textAlign: 'center', padding: '60px' }}>No messages yet</p>
      ) : (
        <div style={s.list}>
          {messages.map((msg) => (
            <div key={msg._id} style={s.card}>
              <div style={s.cardHeader}>
                <div>
                  <h3 style={s.name}>{msg.name}</h3>
                  <a href={`mailto:${msg.email}`} style={s.email}>{msg.email}</a>
                </div>
                <button onClick={() => handleDelete(msg._id)} style={s.deleteBtn}>🗑️</button>
              </div>
              <p style={s.message}>{msg.message}</p>
              <span style={s.date}>{new Date(msg.createdAt).toLocaleString()}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

const s = {
  container: { minHeight: '100vh', background: '#0f0f0f', padding: '32px', fontFamily: 'system-ui' },
  header: { marginBottom: '32px' },
  backBtn: { background: 'transparent', border: '1px solid #333', color: '#888', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', marginBottom: '12px' },
  title: { color: '#fff', fontSize: '32px', margin: 0 },
  list: { display: 'flex', flexDirection: 'column', gap: '16px' },
  card: { background: '#1a1a2e', border: '1px solid #2a2a3e', borderRadius: '14px', padding: '20px' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' },
  name: { color: '#fff', margin: '0 0 4px 0' },
  email: { color: '#3ecfcf', textDecoration: 'none', fontSize: '14px' },
  deleteBtn: { background: '#ff475720', color: '#ff4757', border: 'none', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer' },
  message: { color: '#aaa', lineHeight: '1.6', marginBottom: '12px' },
  date: { color: '#666', fontSize: '12px' },
}

export default Messages