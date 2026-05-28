import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  currentBranch: JSON.parse(localStorage.getItem('currentBranch')) || null,
  branchesList: [],
}

const branchSlice = createSlice({
  name: 'branch',
  initialState,
  reducers: {
    setCurrentBranch: (state, action) => {
      state.currentBranch = action.payload
      localStorage.setItem('currentBranch', JSON.stringify(action.payload))
    },
    setBranchesList: (state, action) => {
      state.branchesList = action.payload
    },
    clearBranch: (state) => {
      state.currentBranch = null
      localStorage.removeItem('currentBranch')
    },
  },
})

export const { setCurrentBranch, setBranchesList, clearBranch } = branchSlice.actions
export default branchSlice.reducer