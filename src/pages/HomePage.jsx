import { useSelector, useDispatch } from 'react-redux'
import { selectTransactions, selectBudget, selectCategories, deleteTransaction } from '../store/budgetSlice'
import { HiTrash } from 'react-icons/hi'
import { useNavigate } from 'react-router-dom'

export default function HomePage() {
  const transactions = useSelector(selectTransactions)
  const budget = useSelector(selectBudget)
  const categories = useSelector(selectCategories)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const now = new Date()
  const thisMonth = transactions.filter(t => {
    const d = new Date(t.date)
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
  })

  const totalSpent = thisMonth.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
  const totalIncome = thisMonth.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const balance = totalIncome - totalSpent
  const budgetUsed = Math.min((totalSpent / budget) * 100, 100)

  const getCat = id => categories.find(c => c.id === id) || categories[categories.length - 1]

  const monthName = now.toLocaleString('default', { month: 'long', year: 'numeric' })

  return (
    <div style={{ padding: '0 16px' }} className="slide-up">
      {/* Header */}
      <div style={{ padding: '52px 0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <p style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 4 }}>{monthName}</p>
          <h1 className="syne" style={{ fontSize: 26, fontWeight: 800 }}>My Budget</h1>
        </div>
        <div style={{
          width: 42, height: 42, borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18, fontWeight: 700, color: '#fff',
          fontFamily: 'Syne, sans-serif'
        }}>B</div>
      </div>

      {/* Balance card */}
      <div className="card" style={{
        background: 'linear-gradient(135deg, #1a1730 0%, #0f1a2e 100%)',
        border: '1px solid #2a2a4a',
        marginBottom: 16,
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -30, right: -30,
          width: 140, height: 140, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,106,255,0.15) 0%, transparent 70%)',
        }} />
        <p style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 8 }}>Available balance</p>
        <p className="amount-big" style={{
          fontSize: 44,
          color: balance >= 0 ? 'var(--text)' : 'var(--red)',
        }}>
          {balance < 0 ? '-' : ''}${Math.abs(balance).toFixed(2)}
        </p>

        <div style={{ display: 'flex', gap: 24, marginTop: 20 }}>
          <div>
            <p style={{ color: 'var(--text2)', fontSize: 11, marginBottom: 4 }}>INCOME</p>
            <p style={{ color: 'var(--green)', fontWeight: 600, fontSize: 16 }}>+${totalIncome.toFixed(2)}</p>
          </div>
          <div>
            <p style={{ color: 'var(--text2)', fontSize: 11, marginBottom: 4 }}>SPENT</p>
            <p style={{ color: 'var(--red)', fontWeight: 600, fontSize: 16 }}>-${totalSpent.toFixed(2)}</p>
          </div>
        </div>

        {/* Budget progress */}
        <div style={{ marginTop: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <p style={{ color: 'var(--text2)', fontSize: 12 }}>Monthly budget</p>
            <p style={{ color: 'var(--text2)', fontSize: 12 }}>${totalSpent.toFixed(0)} / ${budget}</p>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{
              width: `${budgetUsed}%`,
              background: budgetUsed > 85
                ? 'linear-gradient(90deg, var(--accent), var(--red))'
                : 'linear-gradient(90deg, var(--accent), var(--accent2))',
            }} />
          </div>
        </div>
      </div>

      {/* Quick add */}
      <button
        onClick={() => navigate('/add')}
        style={{
          width: '100%', padding: '16px',
          background: 'var(--accent)', border: 'none',
          borderRadius: 16, color: '#fff',
          fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 700,
          cursor: 'pointer', marginBottom: 24,
          transition: 'opacity 0.2s',
        }}
        onMouseDown={e => e.currentTarget.style.opacity = '0.85'}
        onMouseUp={e => e.currentTarget.style.opacity = '1'}
      >
        + Add Transaction
      </button>

      {/* Transactions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2 className="syne" style={{ fontSize: 18, fontWeight: 700 }}>Recent</h2>
        <span style={{ color: 'var(--text2)', fontSize: 13 }}>{transactions.length} total</span>
      </div>

      {transactions.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text2)' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>💸</div>
          <p style={{ fontFamily: 'Syne, sans-serif', fontSize: 16, fontWeight: 600, marginBottom: 8 }}>No transactions yet</p>
          <p style={{ fontSize: 14 }}>Tap + Add to get started</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {transactions.map((t, i) => {
            const cat = getCat(t.category)
            return (
              <div
                key={t.id}
                className="card fade-in"
                style={{
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  animationDelay: `${i * 0.04}s`,
                }}
              >
                <div style={{
                  width: 44, height: 44, borderRadius: 14,
                  background: cat.color + '22',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20, flexShrink: 0,
                }}>
                  {cat.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 500, fontSize: 15, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {t.note || cat.label}
                  </p>
                  <p style={{ color: 'var(--text2)', fontSize: 12, marginTop: 2 }}>
                    {cat.label} · {new Date(t.date).toLocaleDateString()}
                  </p>
                </div>
                <p style={{
                  fontFamily: 'Syne, sans-serif',
                  fontWeight: 700,
                  fontSize: 16,
                  color: t.type === 'income' ? 'var(--green)' : 'var(--red)',
                  flexShrink: 0,
                }}>
                  {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                </p>
                <button
                  onClick={() => dispatch(deleteTransaction(t.id))}
                  style={{
                    background: 'none', border: 'none',
                    color: 'var(--text2)', cursor: 'pointer',
                    padding: 4, fontSize: 16, flexShrink: 0,
                  }}
                >
                  <HiTrash />
                </button>
              </div>
            )
          })}
        </div>
      )}

      <div style={{ height: 16 }} />
    </div>
  )
}
