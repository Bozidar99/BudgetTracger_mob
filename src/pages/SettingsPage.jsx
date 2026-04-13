import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectBudget, setMonthlyBudget } from '../store/budgetSlice'

export default function SettingsPage() {
  const dispatch = useDispatch()
  const budget = useSelector(selectBudget)
  const [newBudget, setNewBudget] = useState(budget)
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    if (!newBudget || isNaN(newBudget) || Number(newBudget) <= 0) return
    dispatch(setMonthlyBudget(Number(newBudget)))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div style={{ padding: '0 16px' }} className="slide-up">
      <div style={{ padding: '52px 0 28px' }}>
        <p style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 4 }}>Preferences</p>
        <h1 className="syne" style={{ fontSize: 26, fontWeight: 800 }}>Settings</h1>
      </div>

      {/* Budget setting */}
      <div className="card" style={{ marginBottom: 16 }}>
        <p className="syne" style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Monthly Budget</p>
        <p style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 16 }}>
          Set your spending limit for each month
        </p>
        <div style={{ position: 'relative', marginBottom: 16 }}>
          <span style={{
            position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)',
            color: 'var(--text2)', fontSize: 18, fontFamily: 'Syne, sans-serif',
          }}>$</span>
          <input
            className="input-field"
            type="number"
            value={newBudget}
            onChange={e => setNewBudget(e.target.value)}
            style={{ paddingLeft: 36, fontSize: 20, fontFamily: 'Syne, sans-serif', fontWeight: 700 }}
          />
        </div>
        <button
          onClick={handleSave}
          style={{
            width: '100%', padding: '14px',
            background: saved ? 'var(--green)' : 'var(--accent)',
            border: 'none', borderRadius: 14,
            color: '#fff', fontFamily: 'Syne, sans-serif',
            fontSize: 15, fontWeight: 700, cursor: 'pointer',
            transition: 'background 0.3s',
          }}
        >
          {saved ? '✓ Saved!' : 'Save Budget'}
        </button>
      </div>

      {/* App info */}
      <div className="card" style={{ marginBottom: 16 }}>
        <p className="syne" style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>About</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { label: 'App', value: 'Budget Tracker' },
            { label: 'Version', value: '1.0.0' },
            { label: 'Built with', value: 'React + Redux + Vite' },
            { label: 'Author', value: 'Bozidar Bajovic' },
          ].map(row => (
            <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: 'var(--text2)', fontSize: 14 }}>{row.label}</span>
              <span style={{ fontSize: 14, fontWeight: 500 }}>{row.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Data note */}
      <div className="card" style={{ background: 'rgba(124,106,255,0.08)', border: '1px solid rgba(124,106,255,0.2)' }}>
        <p style={{ color: 'var(--accent)', fontSize: 13, lineHeight: 1.6 }}>
          💾 Your data is saved locally on your device. It will persist between sessions but will be cleared if you clear your browser data.
        </p>
      </div>

      <div style={{ height: 16 }} />
    </div>
  )
}
