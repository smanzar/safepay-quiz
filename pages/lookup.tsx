import React, { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import { getStudent, getStudents } from '../lib/api'
import { useDispatch, useSelector } from 'react-redux'
import { setRecentLookup, Student } from '../store/studentSlice'
import { RootState } from '../store'
import { TextField, Button, Box } from '@mui/material'
import StudentCard from '../components/StudentCard'

export default function LookupPage(){
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(false)
  const [id, setId] = useState('')
  const dispatch = useDispatch()
  const recent = useSelector((s:RootState)=>s.students.recentLookup) as Student | null

  const onLookup = async ()=>{
    try{
      const res = await getStudent(id)
      dispatch(setRecentLookup(res))
    }catch(e){ console.error(e) }
  }

  const loadStudent = async ()=> {
    setLoading(true)
    try{
      const data = await getStudents()
      const sorted = [...data].sort(
        (a, b) => new Date(b.uuid).getTime() - new Date(a.uuid).getTime()
      );
      setStudents(sorted)
    }catch(e){ console.error(e) }
    setLoading(false)
  }

  useEffect(()=>{
    if(recent && recent.uuid){
    } else {
      loadStudent()
    }
  }, [])

  if(loading){
    return <Layout><div>Loading...</div></Layout>
  }

  return (
    <Layout>
      <h2>Lookup</h2>
      <div style={{display:'flex', gap:8, alignItems:'center', marginBottom: 35}}>
        <TextField label="Student UUID" value={id} onChange={e=>setId(e.target.value)} sx={{width: '100%', maxWidth: '45%'}} />
        <Button sx={{py: '14px', px: 3, textTransform: 'capitalize', fontSize: '1rem', fontWeight: 400}} variant="contained" onClick={onLookup}>Lookup</Button>
      </div>
      <Box>
      {recent ? (
        <StudentCard name={recent.name} age={recent.age} gpa={recent.gpa} class={recent.class} sex={recent.sex} siblings={recent.siblings} />
      ) : <Box sx={{display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: 3, flexWrap: 'wrap', color: '#777'}}>
        {
          students.map((s)=>(
            <StudentCard name={s.name} age={s.age} gpa={s.gpa} class={s.class} sex={s.sex} siblings={s.siblings} />
          ))
        }

      </Box>}
      </Box>
    </Layout>
  )
}