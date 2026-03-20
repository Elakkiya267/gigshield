import axios from 'axios'
const api = axios.create({ baseURL: '/api' })

export const registerWorker = (data) => api.post('/workers/register', data)
export const getRiskProfile = (city) => api.get(`/risk/${city}`)
export const calculatePremium = (data) => api.post('/premium/calculate', data)
export const createPolicy = (data) => api.post('/policies', data)
export const getWorkerPolicies = (id) => api.get(`/policies/worker/${id}`)
export const getWorkerClaims = (id) => api.get(`/claims/worker/${id}`)
export const simulateTrigger = (data) => api.post('/triggers/simulate', data)
export const getAnalytics = () => api.get('/analytics')
export const getAllClaims = () => api.get('/claims')
export const getAllPolicies = () => api.get('/policies')
