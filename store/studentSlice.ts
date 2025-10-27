import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type Student = {
  id: string
  name?: string
  age?: number
  sex?: string
  gpa?: number | string
  [k:string]: any
}

type State = {
  recentLookup: Student | null
}

const initialState: State = { recentLookup: null }

const slice = createSlice({
  name: 'students',
  initialState,
  reducers: {
    setRecentLookup(state, action: PayloadAction<Student | null>) {
      state.recentLookup = action.payload
    }
  }
})

export const { setRecentLookup } = slice.actions
export default slice.reducer
