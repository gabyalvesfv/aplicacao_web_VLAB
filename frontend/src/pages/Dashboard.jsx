import { useEffect, useState } from 'react'
import api from '../api'

export default function Dashboard() { 
  const [courses, setCourses] = useState([])
  const [formData, setFormData] = useState({ name: '', description: '', start_date: '', end_date: ''})
  const [lessonData, setLessonData] = useState({}); 
  
  const [editingCourse, setEditingCourse] = useState(null);
  const [editingLesson, setEditingLesson] = useState(null);

  // recuperação dos dados de usuário logados
  const currentUserId = localStorage.getItem('userId') ? parseInt(localStorage.getItem('userId')) : null;
  const currentUserName = localStorage.getItem('userName') || "Usuário";

  useEffect(() => {
    // carrega  os cursos e as aulas associadas
    api.get('/courses').then(res => setCourses(res.data))
  }, [])

  // atualiza estado do curso
  const updateCourseInState = (id, field, value) => {
    setCourses(courses.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const handleSubmit = (e) => {
    e.preventDefault()
    api.post('/courses', { course: formData }).then(res => {
      const newCourse = { ...res.data, lessons: [], creator: { id: currentUserId, name: currentUserName } };
      setCourses([newCourse, ...courses])
      setFormData({ name: '', description: '', start_date: '', end_date: '' })
    }).catch(() => alert("Erro ao criar curso. Verifique os campos."));
  }

  // parte dos cursos
  const handleUpdateCourse = (id) => {
    const course = courses.find(c => c.id === id);
    api.put(`/courses/${id}`, { 
      course: { 
        name: course.name,
        description: course.description,
        start_date: course.start_date,
        end_date: course.end_date
      } 
    })
    .then(() => {
      setEditingCourse(null);
      alert("Curso atualizado!");
    })
    .catch(() => alert("Erro ao salvar alterações no curso."));
  };

  const handleDelete = (id) => {
    if(!confirm("Deseja excluir este curso?")) return;
    api.delete(`/courses/${id}`).then(() => {
      setCourses(courses.filter(c => c.id !== id))
    })
  }

  // parte das aulas
  const handleAddLesson = (courseId) => {
    const data = lessonData[courseId] || {};
    
    if (!data.title) return alert("Título da aula é obrigatório");

    // evita campos vazios
    const payload = {
      lesson: {
        title: data.title,
        video_url: data.video_url || "",
        status: data.status || "draft"
      }
    };

    api.post(`/courses/${courseId}/lessons`, payload)
      .then(res => {
        setCourses(courses.map(c => 
          c.id === courseId ? { ...c, lessons: [...(c.lessons || []), res.data] } : c
        ));
        setLessonData({ ...lessonData, [courseId]: { title: '', video_url: '', status: 'draft' } });
      })
      .catch(err => {
        console.error("Erro ao postar aula:", err.response?.data);
        alert("Erro ao salvar aula no servidor.");
      });
  };

  const handleUpdateLesson = (courseId, lessonId) => {
    const course = courses.find(c => c.id === courseId);
    const lesson = course.lessons.find(l => l.id === lessonId);

    if (lesson.video_url && !lesson.video_url.startsWith('http')) {
      return alert("A URL deve começar com http:// ou https://");
    }

    api.put(`/courses/${courseId}/lessons/${lessonId}`, { 
      lesson: { title: lesson.title, video_url: lesson.video_url, status: lesson.status } 
    })
    .then(() => {
      setEditingLesson(null);
    })
    .catch(() => alert("Erro ao salvar aula."));
  };

  
  const handleDeleteLesson = (courseId, lessonId) => {
    if(!confirm("Remover aula?")) return;
    api.delete(`/courses/${courseId}/lessons/${lessonId}`).then(() => {
      setCourses(courses.map(c => c.id === courseId ? { ...c, lessons: c.lessons.filter(l => l.id !== lessonId) } : c));
    });
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  const updateLessonInState = (courseId, lessonId, field, value) => {
    setCourses(prevCourses => prevCourses.map(c => {
      if (c.id === courseId) {
        return {
          ...c,
          lessons: c.lessons.map(l => l.id === lessonId ? { ...l, [field]: value } : l)
        };
      }
      return c;
    }));
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1 style={{ margin: 0 }}>V-Lab Platform</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <span>Olá, <strong>{currentUserName}</strong></span>
          <button onClick={handleLogout} style={logoutButtonStyle}>Sair</button>
        </div>
      </div>

      <div style={formCardStyle}>
        <h2 style={{ marginTop: 0, fontSize: '18px' }}>Criar Novo Curso</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input placeholder="Nome do Curso" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} style={inputStyle} required />
            <input type="date" value={formData.start_date} onChange={e => setFormData({...formData, start_date: e.target.value})} style={inputStyle} required />
            <input type="date" value={formData.end_date} onChange={e => setFormData({...formData, end_date: e.target.value})} style={inputStyle} required />
          </div>
          <textarea 
            placeholder="Descrição do curso..." 
            value={formData.description} 
            onChange={e => setFormData({...formData, description: e.target.value})} 
            style={{ ...inputStyle, minHeight: '60px' }} 
          />
          <button type="submit" style={buttonStyle}>Criar Curso</button>
        </form>
      </div>

      <div style={{ display: 'grid', gap: '25px' }}>
        {courses.map(c => {
          const isOwner = c.creator?.id === currentUserId || c.creator_id === currentUserId;
          return (
            <div key={c.id} style={{ ...cardStyle, borderTop: isOwner ? '5px solid #3b82f6' : '5px solid #cbd5e1' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  {editingCourse === c.id ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Nome do Curso:</label>
                        <input 
                          value={c.name} 
                          onChange={e => updateCourseInState(c.id, 'name', e.target.value)} 
                          style={inputStyle} 
                        />
                        
                        <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Descrição:</label>
                        <textarea 
                          value={c.description || ''} 
                          onChange={e => updateCourseInState(c.id, 'description', e.target.value)} 
                          style={{ ...inputStyle, minHeight: '80px' }} 
                        />
                        
                        <div style={{ display: 'flex', gap: '10px' }}>
                          <div style={{ flex: 1 }}>
                            <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Data Início:</label>
                            <input 
                              type="date" 
                              value={c.start_date || ''} 
                              onChange={e => updateCourseInState(c.id, 'start_date', e.target.value)} 
                              style={{ ...inputStyle, width: '100%' }} 
                            />
                          </div>
                          <div style={{ flex: 1 }}>
                            <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Data Fim:</label>
                            <input 
                              type="date" 
                              value={c.end_date || ''} 
                              onChange={e => updateCourseInState(c.id, 'end_date', e.target.value)} 
                              style={{ ...inputStyle, width: '100%' }} 
                            />
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '10px', marginTop: '5px' }}>
                          <button onClick={() => handleUpdateCourse(c.id)} style={saveSmallButtonStyle}>
                            Confirmar Alterações
                          </button>
                          <button onClick={() => setEditingCourse(null)} style={{ ...saveSmallButtonStyle, background: '#94a3b8' }}>
                            Cancelar
                          </button>
                        </div>
                    </div>
                  ) : (
                    <>
                      <h2 style={{ margin: 0 }}>{c.name}</h2>
                      <p style={{ color: '#475569', fontSize: '14px', margin: '10px 0' }}>{c.description || "Sem descrição"}</p>
                    </>
                  )}
                  <div style={{ fontSize: '12px', color: '#64748b' }}>
                    Professor: <strong>{isOwner ? "Você" : (c.creator?.name || `ID #${c.creator_id}`)}</strong> | 📅 {c.start_date} - {c.end_date}
                  </div>
                </div>

                {isOwner && (
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={() => setEditingCourse(editingCourse === c.id ? null : c.id)} style={editButtonStyle}>
                      {editingCourse === c.id ? 'Cancelar' : '✏️ Editar'}
                    </button>
                    <button onClick={() => handleDelete(c.id)} style={deleteButtonStyle}>Excluir</button>
                  </div>
                )}
              </div>

              <hr style={{ margin: '20px 0', border: '0', borderTop: '1px solid #f1f5f9' }} />

              <div>
                <h4 style={{ fontSize: '15px', color: '#475569', marginBottom: '10px' }}>Aulas do Curso</h4>
                {c.lessons?.map(lesson => (
                  <div key={lesson.id} style={lessonItemStyle}>
                    {editingLesson === lesson.id ? (
                      <div style={{ display: 'flex', gap: '10px', width: '100%' }}>
                        <input 
                          value={lesson.title} 
                          onChange={e => updateLessonInState(c.id, lesson.id, 'title', e.target.value)} 
                          style={lessonInputStyle} 
                        />
                        <input 
                          value={lesson.video_url || ''} 
                          placeholder="URL do Vídeo"
                          onChange={e => updateLessonInState(c.id, lesson.id, 'video_url', e.target.value)} 
                          style={lessonInputStyle} 
                        />
                        <select 
                          value={lesson.status} 
                          onChange={e => updateLessonInState(c.id, lesson.id, 'status', e.target.value)}
                          style={lessonInputStyle}
                        >
                          <option value="draft">Rascunho</option>
                          <option value="published">Publicado</option>
                        </select>
                        <button onClick={() => handleUpdateLesson(c.id, lesson.id)} style={saveSmallButtonStyle}>Salvar</button>
                        <button onClick={() => setEditingLesson(null)} style={{...saveSmallButtonStyle, background: '#64748b'}}>Cancelar</button>
                      </div>
                    ) : (
                      <>
                        <span>
                          • <strong>{lesson.title}</strong>
                          {lesson.video_url && <a href={lesson.video_url} target="_blank" rel="noreferrer" style={{ marginLeft: '10px' }}>🎬 Ver Vídeo</a>}
                          <span style={statusBadgeStyle(lesson.status)}>{lesson.status}</span>
                        </span>
                        {isOwner && (
                          <div style={{ display: 'flex', gap: '10px' }}>
                            <button onClick={() => setEditingLesson(lesson.id)} style={actionTextStyle}>Editar</button>
                            <button onClick={() => handleDeleteLesson(c.id, lesson.id)} style={{ ...actionTextStyle, color: '#ef4444' }}>Remover</button>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                ))}
              </div>

              {isOwner && (
                <div style={lessonFormContainerStyle}>
                  <h4 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>Nova Aula</h4>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <input placeholder="Título" value={lessonData[c.id]?.title || ''} onChange={e => setLessonData({ ...lessonData, [c.id]: { ...lessonData[c.id], title: e.target.value } })} style={{ ...lessonInputStyle, flex: 2 }} />
                    <input placeholder="URL Vídeo" value={lessonData[c.id]?.video_url || ''} onChange={e => setLessonData({ ...lessonData, [c.id]: { ...lessonData[c.id], video_url: e.target.value } })} style={{ ...lessonInputStyle, flex: 2 }} />
                    <select 
                      value={lessonData[c.id]?.status || 'draft'} 
                      onChange={e => setLessonData({ ...lessonData, [c.id]: { ...lessonData[c.id], status: e.target.value } })}
                      style={{...lessonInputStyle, flex: 1}}
                    >
                      <option value="draft">Rascunho</option>
                      <option value="published">Publicado</option>
                    </select>
                    <button onClick={() => handleAddLesson(c.id)} style={addLessonButtonStyle}>Salvar</button>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ESTILOS (Mantidos e Otimizados)
const containerStyle = { background: '#f1f5f9', minHeight: '100vh', padding: '40px', fontFamily: 'system-ui, sans-serif' };
const headerStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' };
const formCardStyle = { background: 'white', padding: '25px', borderRadius: '12px', marginBottom: '30px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' };
const cardStyle = { background: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' };
const inputStyle = { padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' };
const buttonStyle = { padding: '12px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };
const logoutButtonStyle = { padding: '8px 16px', background: '#f1f5f9', color: '#475569', border: '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer' };
const editButtonStyle = { background: '#f59e0b', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' };
const saveSmallButtonStyle = { background: '#10b981', color: 'white', border: 'none', padding: '5px 12px', borderRadius: '6px', cursor: 'pointer' };
const deleteButtonStyle = { background: '#fee2e2', color: '#ef4444', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' };
const lessonItemStyle = { display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#f8fafc', borderRadius: '8px', marginBottom: '8px', border: '1px solid #e2e8f0' };
const actionTextStyle = { background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' };
const lessonFormContainerStyle = { marginTop: '20px', padding: '15px', background: '#f8fafc', borderRadius: '10px', border: '1px dashed #cbd5e1' };
const lessonInputStyle = { padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', background: 'white', fontSize: '13px' };
const addLessonButtonStyle = { background: '#10b981', color: 'white', border: 'none', borderRadius: '6px', padding: '8px 20px', cursor: 'pointer', fontWeight: 'bold' };
const statusBadgeStyle = (status) => ({
  marginLeft: '10px', padding: '2px 8px', borderRadius: '10px', fontSize: '10px', textTransform: 'uppercase',
  background: status === 'published' ? '#dcfce7' : '#f1f5f9', color: status === 'published' ? '#166534' : '#64748b', fontWeight: 'bold'
});