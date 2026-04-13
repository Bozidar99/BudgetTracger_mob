import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTransaction, selectCategories } from '../store/budgetSlice'
import { useNavigate } from 'react-router-dom'
import { v4 as uuidv4 } from 'uuid'

export default function AddPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const categories = useSelector(selectCategories)

  const [type, setType] = useState('expense')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('food')
  const [note, setNote] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [error, setError] = useState('')

  const handleSubmit = () => {
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      setError('Please enter a valid amount')
      return
    }
    dispatch(addTransaction({
      id: uuidv4(),
      type,
      amount: Number(amount),
      category,
      note,
      date,
    }))
    navigate('/')
  }

  return (
    <div style={{ padding: '0 16px' }} className="slide-up">
      {/* Header */}
      <div style={{ padding: '52px 0 28px' }}>
        <p style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 4 }}>New entry</p>
        <h1 className="syne" style={{ fontSize: 26, fontWeight: 800 }}>Add Transaction</h1>
      </div>

      {/* Type toggle */}
      <div style={{
        display: 'flex', background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 16, padding: 4, marginBottom: 24,
      }}>
        {['expense', 'income'].map(t => (
          <button
            key={t}
            onClick={() => setType(t)}
            style={{
              flex: 1, padding: '12px',
              border: 'none', borderRadius: 12,
              fontFamily: 'Syne, sans-serif',
              fontSize: 14, fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.2s',
              background: type === t
                ? (t === 'expense' ? 'var(--red)' : 'var(--green)')
                : 'transparent',
              color: type === t ? '#fff' : 'var(--text2)',
            }}
          >
            {t === 'expense' ? '💸 Expense' : '💰 Income'}
          </button>
        ))}
      </div>

      {/* Amount */}
      <div style={{ marginBottom: 16 }}>
        <p style={{ color: 'var(--text2)', fontSize: 12, marginBottom: 8, paddingLeft: 4 }}>AMOUNT</p>
        <div style={{ position: 'relative' }}>
          <span style={{
            position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)',
            color: 'var(--text2)', fontSize: 18, fontFamily: 'Syne, sans-serif',
          }}>$</span>
          <input
            className="input-field"
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={e => { setAmount(e.target.value); setError('') }}
            style={{ paddingLeft: 36, fontSize: 22, fontFamily: 'Syne, sans-serif', fontWeight: 700 }}
          />
        </div>
        {error && <p style={{ color: 'var(--red)', fontSize: 12, marginTop: 6, paddingLeft: 4 }}>{error}</p>}
      </div>

      {/* Category */}
      <div style={{ marginBottom: 16 }}>
        <p style={{ color: 'var(--text2)', fontSize: 12, marginBottom: 10, paddingLeft: 4 }}>CATEGORY</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              style={{
                padding: '10px 8px',
                border: category === cat.id ? `2px solid ${cat.color}` : '1px solid var(--border)',
                borderRadius: 14,
                background: category === cat.id ? cat.color + '22' : 'var(--surface)',
                cursor: 'pointer',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                transition: 'all 0.15s',
              }}
            >
              <span style={{ fontSize: 22 }}>{cat.icon}</span>
              <span style={{
                fontSize: 10, color: category === cat.id ? cat.color : 'var(--text2)',
                fontWeight: category === cat.id ? 600 : 400,
              }}>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Note */}
      <div style={{ marginBottom: 16 }}>
        <p style={{ color: 'var(--text2)', fontSize: 12, marginBottom: 8, paddingLeft: 4 }}>NOTE (optional)</p>
        <input
          className="input-field"
          type="text"
          placeholder="e.g. Lunch at restaurant"
          value={note}
          onChange={e => setNote(e.target.value)}
        />
      </div>

      {/* Date */}
      <div style={{ marginBottom: 28 }}>
        <p style={{ color: 'var(--text2)', fontSize: 12, marginBottom: 8, paddingLeft: 4 }}>DATE</p>
        <input
          className="input-field"
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          style={{ colorScheme: 'dark' }}
        />
      </div>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        style={{
          width: '100%', padding: '18px',
          background: type === 'expense'
            ? 'linear-gradient(135deg, #ff6b6b, #ff4757)'
            : 'linear-gradient(135deg, #4ade80, #22c55e)',
          border: 'none', borderRadius: 18,
          color: '#fff', fontFamily: 'Syne, sans-serif',
          fontSize: 16, fontWeight: 700,
          cursor: 'pointer', transition: 'opacity 0.2s',
        }}
        onMouseDown={e => e.currentTarget.style.opacity = '0.85'}
        onMouseUp={e => e.currentTarget.style.opacity = '1'}
      >
        {type === 'expense' ? '💸 Save Expense' : '💰 Save Income'}
      </button>

      <div style={{ height: 16 }} />
    </div>
  )
}
