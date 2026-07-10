import API from './api'

// Get all projects
export const getProjects = async () => {
  const response = await API.get('/projects')
  return response.data
}

// Get single project
export const getProject = async (id) => {
  const response = await API.get(`/projects/${id}`)
  return response.data
}

// Create project
export const createProject = async (data) => {
  const response = await API.post('/projects', data)
  return response.data
}

// Update project
export const updateProject = async (id, data) => {
  const response = await API.put(`/projects/${id}`, data)
  return response.data
}

// Delete project
export const deleteProject = async (id) => {
  const response = await API.delete(`/projects/${id}`)
  return response.data
}