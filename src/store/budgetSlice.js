import { createSlice } from '@reduxjs/toolkit'

const CATEGORIES = [
  { id: 'food', label: 'Food', color: '#FF6B6B', icon: '🍔' },
  { id: 'transport', label: 'Transport', color: '#4ECDC4', icon: '🚗' },
  { id: 'bills', label: 'Bills', color: '#FFE66D', icon: '📄' },
  { id: 'health', label: 'Health', color: '#A8E6CF', icon: '💊' },
  { id: 'shopping', label: 'Shopping', color: '#FF8B94', icon: '🛍️' },
  { id: 'entertainment', label: 'Fun', color: '#C7B8EA', icon: '🎮' },
  { id: 'other', label: 'Other', color: '#B8D4EA', icon: '💡' },
]

const loadState = () => {
  try {
    const saved = localStorage.getItem('budget-tracker-state')
    return saved ? JSON.parse(saved) : null
  } catch { return null }
}

const savedState = loadState()

const initialState = savedState || {
  transactions: [],
  monthlyBudget: 1500,
  categories: CATEGORIES,
}

const budgetSlice = createSlice({
  name: 'budget',
  initialState,
  reducers: {
    addTransaction: (state, action) => {
      state.transactions.unshift(action.payload)
      localStorage.setItem('budget-tracker-state', JSON.stringify(state))
    },
    deleteTransaction: (state, action) => {
      state.transactions = state.transactions.filter(t => t.id !== action.payload)
      localStorage.setItem('budget-tracker-state', JSON.stringify(state))
    },
    setMonthlyBudget: (state, action) => {
      state.monthlyBudget = action.payload
      localStorage.setItem('budget-tracker-state', JSON.stringify(state))
    },
  },
})

export const { addTransaction, deleteTransaction, setMonthlyBudget } = budgetSlice.actions
export const selectTransactions = s => s.budget.transactions
export const selectBudget = s => s.budget.monthlyBudget
export const selectCategories = s => s.budget.categories
export default budgetSlice.reducer
