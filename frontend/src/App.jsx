import { useEffect, useState } from 'react'
import api from './api'

function App() {
  const [courses, setCourses] = useState([])
  const [formData, setFormData] = useState({ name: '', start_date: '', end_date: ''})

  useEffect(() => {
    api.get('/courses').then(res => setCourses(res.data))
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    api.post('/courses', { course: formData }).then(res => {
      setCourses([...courses, res.data])
      setFormData({ name: '', start_date: '', end_date: '' })
    })
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>V-Lab</h1>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '5px', marginBottom: '20px' }}>
        <input placeholder="Nome" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
        <input type="date" value={formData.start_date} onChange={e => setFormData({...formData, start_date: e.target.value})} required />
        <input type="date" value={formData.end_date} onChange={e => setFormData({...formData, end_date: e.target.value})} required />
        <button type="submit">Add</button>
      </form>

      {courses.map(c => (
        <div key={c.id} style={{ border: '1px solid #ddd', margin: '5px 0', padding: '10px' }}>
          <strong>{c.name}</strong> ({c.start_date} - {c.end_date})
        </div>
      ))}
    </div>
  )
}

export default App