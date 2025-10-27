import React from 'react'
import { Card, CardContent, Typography, Avatar, Box } from '@mui/material'
import Person3Icon from '@mui/icons-material/Person3';

export interface StudentCardProps {
  name: string | undefined;
  age: number | undefined;
  gpa: string | number | undefined;
  class: number | undefined;
  siblings: number | undefined;
  sex: string | undefined;
}

export default function StudentCard({name, age, gpa, siblings, class: studentClass, sex}: StudentCardProps){
  const stringAvatar = (name:any) => {
      if(name) {
        return `${name.split(' ')[0][0].toUpperCase()}`
      } else {
        return ''
      }
    }
  return (
    <Card sx={{width: '100%' ,maxWidth: 460, borderRadius: '12px', boxShadow: 'none', backgroundColor: '#FEF7FF'}}>
      <CardContent sx={{p: 0}}>
        <Box sx={{display: 'flex', alignItems: 'center', gap: 2, p: 2}}>
          <Avatar sx={{background: '#EADDFF', color: '#4F378A', fontWeight: '600'}}>{stringAvatar(name)}</Avatar>
          <Typography variant="h6">{name}</Typography>
        </Box>
        <Box sx={{height: '120px', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#F6EDFF'}}> 
          <Person3Icon sx={{width: '110px', height: '110px'}} />
        </Box>
        <Box sx={{display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 0, p: 2, pb: 0}}>
          <Box sx={{display: 'flex', alignItems: 'center', gap: 2, p: 1, justifyContent: 'space-between', width: '100%'}}>
            <p style={{margin: 0, flex: 1}}><strong>Age:</strong> {age}</p>
            <p style={{margin: 0, flex: 1}}><strong>GPA:</strong> {gpa}</p>
          </Box>
          <Box sx={{display: 'flex', alignItems: 'center', gap: 2, p:1, justifyContent: 'space-between', width: '100%'}}>
            <p style={{margin: 0, flex: 1}}><strong>Class:</strong> {studentClass}</p>
            <p style={{margin: 0, flex: 1, textTransform: 'capitalize'}}><strong>Sex:</strong> {sex}</p>
          </Box>
          <Box sx={{display: 'flex', alignItems: 'center', gap: 2, p: 1, justifyContent: 'space-between', width: '100%'}}>
            <p style={{margin: 0, flex: 1}}><strong>Siblings:</strong> {siblings}</p>
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}