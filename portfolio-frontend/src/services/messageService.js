import API from './api'

export const getMessages = async () => (await API.get('/messages')).data
export const deleteMessage = async (id) => (await API.delete(`/messages/${id}`)).data