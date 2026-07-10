import { useState } from 'react'
import axios from 'axios'

const ProfileImage = ({ onUpload }) => {
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImage(file)
      setPreview(URL.createObjectURL(file))
    }
  }

  const handleUpload = async () => {
    if (!image) return setMessage('Please select an image first')

    const formData = new FormData()
    formData.append('profileImage', image)

    try {
      setLoading(true)

      // ✅ Send token so backend knows which user to update
      const token = localStorage.getItem('token')

      const res = await axios.post(
        'http://localhost:5000/api/auth/upload-profile',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${token}`
          }
        }
      )

      // ✅ Save to localStorage too for quick access
      const fullUrl = `http://localhost:5000${res.data.imageUrl}`
      localStorage.setItem('profileImage', fullUrl)

      // ✅ Update user object in localStorage
      const storedUser = localStorage.getItem('user')
      if (storedUser) {
        const user = JSON.parse(storedUser)
        user.profileImage = fullUrl
        localStorage.setItem('user', JSON.stringify(user))
      }

      setMessage('✅ Uploaded!')
      if (onUpload) onUpload(res.data.imageUrl)

    } catch (error) {
      setMessage('❌ Upload failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {preview && (
        <img
          src={preview}
          alt="Preview"
          style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', marginBottom: '10px' }}
        />
      )}

      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        id="profileImageInput"
        style={{ display: 'none' }}
      />

      <label htmlFor="profileImageInput" style={{
        display: 'block', background: '#6c63ff', color: '#fff',
        padding: '8px', borderRadius: '8px', cursor: 'pointer',
        textAlign: 'center', marginBottom: '8px'
      }}>
        Choose Image
      </label>

      <button
        onClick={handleUpload}
        disabled={loading}
        style={{
          width: '100%', background: '#3ecfcf', color: '#fff',
          border: 'none', padding: '8px', borderRadius: '8px', cursor: 'pointer'
        }}
      >
        {loading ? 'Uploading...' : 'Save'}
      </button>

      {message && <p style={{ color: '#fff', fontSize: '12px', marginTop: '8px' }}>{message}</p>}
    </div>
  )
}

export default ProfileImage