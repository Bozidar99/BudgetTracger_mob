import { useSelector } from 'react-redux'
import { selectTransactions, selectCategories } from '../store/budgetSlice'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

export default function StatsPage() {
  const transactions = useSelector(selectTransactions)
  const categories = useSelector(selectCategories)

  const now = new Date()
  const expenses = transactions.filter(t => {
    const d = new Date(t.date)
    return t.type === 'expense' &&
      d.getMonth() === now.getMonth() &&
      d.getFullYear() === now.getFullYear()
  })

  // By category
  const byCat = categories.map(cat => {
    const total = expenses.filter(t => t.category === cat.id).reduce((s, t) => s + t.amount, 0)
    return { name: cat.label, value: total, color: cat.color, icon: cat.icon }
  }).filter(c => c.value > 0)

  // Last 7 days
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    const dayExpenses = transactions.filter(t => {
      const td = new Date(t.date)
      return t.type === 'expense' &&
        td.toDateString() === d.toDateString()
    }).reduce((s, t) => s + t.amount, 0)
    return {
      day: d.toLocaleDateString('default', { weekday: 'short' }),
      amount: dayExpenses,
    }
  })

  const totalSpent = expenses.reduce((s, t) => s + t.amount, 0)
  const avgPerDay = totalSpent / (now.getDate() || 1)

  return (
    <div style={{ padding: '0 16px' }} className="slide-up">
      <div style={{ padding: '52px 0 24px' }}>
        <p style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 4 }}>This month</p>
        <h1 className="syne" style={{ fontSize: 26, fontWeight: 800 }}>Statistics</h1>
      </div>

      {/* Summary pills */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
        <div className="card" style={{ padding: '16px' }}>
          <p style={{ color: 'var(--text2)', fontSize: 11, marginBottom: 6 }}>TOTAL SPENT</p>
          <p className="syne" style={{ fontSize: 22, fontWeight: 800, color: 'var(--red)' }}>
            ${totalSpent.toFixed(2)}
          </p>
        </div>
        <div className="card" style={{ padding: '16px' }}>
          <p style={{ color: 'var(--text2)', fontSize: 11, marginBottom: 6 }}>AVG / DAY</p>
          <p className="syne" style={{ fontSize: 22, fontWeight: 800, color: 'var(--accent)' }}>
            ${avgPerDay.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Bar chart - last 7 days */}
      <div className="card" style={{ marginBottom: 20 }}>
        <p className="syne" style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Last 7 Days</p>
        {last7.some(d => d.amount > 0) ? (
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={last7} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3a" />
              <XAxis dataKey="day" tick={{ fill: '#8888aa', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8888aa', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#13131a', border: '1px solid #2a2a3a', borderRadius: 10, color: '#f0f0f8' }}
                formatter={v => [`$${v.toFixed(2)}`, 'Spent']}
              />
              <Bar dataKey="amount" fill="var(--accent)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p style={{ color: 'var(--text2)', textAlign: 'center', padding: '32px 0', fontSize: 14 }}>No data yet</p>
        )}
      </div>

      {/* Pie chart by category */}
      <div className="card" style={{ marginBottom: 20 }}>
        <p className="syne" style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>By Category</p>
        {byCat.length > 0 ? (
          <>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={byCat} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  {byCat.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: '#13131a', border: '1px solid #2a2a3a', borderRadius: 10, color: '#f0f0f8' }}
                  formatter={v => [`$${v.toFixed(2)}`]}
                />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
              {byCat.map((cat, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: cat.color, flexShrink: 0 }} />
                    <span style={{ fontSize: 14 }}>{cat.icon} {cat.name}</span>
                  </div>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>${cat.value.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p style={{ color: 'var(--text2)', textAlign: 'center', padding: '32px 0', fontSize: 14 }}>No expenses this month</p>
        )}
      </div>

      <div style={{ height: 16 }} />
    </div>
  )
}
