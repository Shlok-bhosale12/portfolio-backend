import API from './api'

export const getSkills = async () => (await API.get('/skills')).data
export const createSkill = async (data) => (await API.post('/skills', data)).data
export const updateSkill = async (id, data) => (await API.put(`/skills/${id}`, data)).data
export const deleteSkill = async (id) => (await API.delete(`/skills/${id}`)).data