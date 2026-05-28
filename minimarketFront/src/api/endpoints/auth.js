import axiosClient from '../axiosClient'

export const authAPI = {
  login: (credentials) => axiosClient.post('/auth/login', credentials),
  me: () => axiosClient.get('/auth/me'),
  changePassword: (data) => axiosClient.put('/auth/change-password', data),
  refreshToken: () => axiosClient.post('/auth/refresh-token'),
}