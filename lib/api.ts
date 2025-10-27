import axios from 'axios'
const base = process.env.NEXT_PUBLIC_API_BASE || 'http://127.0.0.1:5000'
const client = axios.create({ baseURL: base, headers: { 'Content-Type': 'application/json' } })

export type Student = {
  id: string
  name?: string
  age?: number
  sex?: string
  gpa?: number | string
  [k:string]: any
}

export const getStudents = async (): Promise<Student[]> => {
  const res = await client.get('/students')
  return res.data
}

export const getStudent = async (id: string): Promise<Student> => {
  const res = await client.get(`/student/${id}`)
  return res.data
}

export const createStudent = async (payload: Partial<Student>) => {
  const res = await client.post('/student', payload)
  return res.data
}

export const updateStudent = async (id: string, payload: Partial<Student>) => {
  const res = await client.put(`/student/${id}`, payload)
  return res.data
}

export const deleteStudent = async (id: string) => {
  const res = await client.delete(`/student/${id}`)
  return res.data
}
