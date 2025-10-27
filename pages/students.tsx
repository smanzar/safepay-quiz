import React, { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import { getStudents, createStudent, updateStudent, deleteStudent, Student } from '../lib/api'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions, IconButton, InputAdornment } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';

export default function StudentsPage(){
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('')
  const [open, setOpen] = useState(false)
  const [edit, setEdit] = useState<Student | null>(null)
  const [form, setForm] = useState({ name: '', age: '', gpa: '', sex: '', classroom: '', siblings: '' })

  const load = async ()=> {
    setLoading(true)
    try{
      const data = await getStudents()
      setStudents(data)
    }catch(e){ console.error(e) }
    setLoading(false)
  }

  useEffect(()=>{ load() }, [])

  const onOpenCreate = ()=>{ setEdit(null); setForm({name:'', age:'', gpa:'', sex: '', classroom: '', siblings: ''}); setOpen(true) }
  const onOpenEdit = (s:Student)=>{ setEdit(s); setForm({ name: s.name||'', age: s.age?.toString()||'', gpa: s.gpa?.toString()||'', sex: s.sex?.toString() || '', classroom: s.class?.toString() || '', siblings: s.siblings?.toString() || '', }); setOpen(true) }

  const onSubmit = async ()=> {
    const payload = { name: form.name, age: Number(form.age||0), gpa: form.gpa, sex: form.sex, class: Number(form.classroom || 0), siblings: Number(form.siblings || 0) }
    try{
      if(edit){
        await updateStudent(edit.id, payload)
      }else{
        await createStudent(payload)
      }
      setOpen(false)
      await load()
    }catch(e){ console.error(e) }
  }

  const onDelete = async (id:string)=> {
    if(!confirm('Delete student?')) return
    try{
      await deleteStudent(id)
      await load()
    }catch(e){ console.error(e) }
  }

  const filtered = students.filter(s=>{
    if(!filter) return true
    return Object.values(s).join(' ').toLowerCase().includes(filter.toLowerCase())
  })

  if(loading){
    return <Layout><div>Loading...</div></Layout>
  }
  return (
    <Layout>
      <h2 style={{fontSize: '1.75rem'}}>Students</h2>
      <div style={{display:'flex', gap:12, marginBottom:12}}>
        <TextField label="Search" value={filter} onChange={e=>setFilter(e.target.value)} 
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
        variant="outlined" sx={{width: '100%', maxWidth: '45%'}} />
      </div>
      <Paper sx={{boxShadow: 'none', border: '1px solid #ddd', borderRadius: 4, overflow: 'hidden', }}>
        <TableContainer sx={{border: 0}}>
          <Table>
            <TableHead sx={{background: '#f5f7fa'}}>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Age</TableCell>
                <TableCell>GPA</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((s, i)=>(
                <TableRow key={i} sx={{background: i%2===0 ? '#fff' : '#f9f9f9'}}>
                  <TableCell sx={{fontSize: '1rem', textTransform: 'capitalize'}}>{s.name}</TableCell>
                  <TableCell>{s.age}</TableCell>
                  <TableCell>{s.gpa}</TableCell>
                  <TableCell>
                    <IconButton size="small" onClick={()=>onOpenEdit(s)}><EditIcon fontSize="small" /></IconButton>
                    <IconButton size="small" color="error" onClick={()=>onDelete(s.uuid)}><DeleteIcon fontSize="small" /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length===0 && <TableRow><TableCell colSpan={4}>No students</TableCell></TableRow>}
            </TableBody>
          </Table>
          <div style={{display:'flex', justifyContent:'flex-end'}}>
            <Button sx={{m: 2, display: 'flex', alignItems: 'center', gap: 1, fontSize: '1rem', textTransform: 'capitalize', fontWeight: '400', lineHeight: 1, py: '12px', px: 3}} variant="contained" onClick={onOpenCreate}><AddIcon/> Add New Student</Button>
          </div>
        </TableContainer>
      </Paper>

      <Dialog open={open} onClose={()=>setOpen(false)}>
        <DialogTitle>{edit ? 'Edit Student' : 'Add Student'}</DialogTitle>
        <DialogContent sx={{display:'flex', flexDirection:'column', gap:2, minWidth:360}}>
          <TextField label="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
          <TextField label="Age" value={form.age} onChange={e=>setForm({...form, age:e.target.value})} />
          <TextField label="GPA" value={form.gpa} onChange={e=>setForm({...form, gpa:e.target.value})} />
          <TextField label="Sex" value={form.sex} onChange={e=>setForm({...form, sex:e.target.value})} />
          <TextField label="Class" value={form.classroom} onChange={e=>setForm({...form, classroom:e.target.value})} />
          <TextField label="Siblings"value={form.siblings} onChange={e=>setForm({...form, siblings:e.target.value})} />
        </DialogContent>
        <DialogActions>
          <Button onClick={()=>setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={onSubmit}>Save</Button>
        </DialogActions>
      </Dialog>
    </Layout>
  )
}
