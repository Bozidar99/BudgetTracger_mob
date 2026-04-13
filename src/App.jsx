import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { HiHome, HiPlus, HiChartBar, HiCog } from 'react-icons/hi'

export default function App() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const nav = [
    { path: '/', icon: <HiHome />, label: 'Home' },
    { path: '/add', icon: <HiPlus />, label: 'Add' },
    { path: '/stats', icon: <HiChartBar />, label: 'Stats' },
    { path: '/settings', icon: <HiCog />, label: 'Settings' },
  ]

  return (
    <div className="app-shell">
      <div className="page-content">
        <Outlet />
      </div>

      <nav className="bottom-nav">
        {nav.map(item => (
          <button
            key={item.path}
            className={`nav-btn ${pathname === item.path ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            {item.path === '/add' ? (
              <span style={{
                background: pathname === '/add' ? 'var(--accent)' : 'var(--surface2)',
                border: '1px solid var(--border)',
                borderRadius: '50%',
                width: 48,
                height: 48,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 24,
                color: pathname === '/add' ? '#fff' : 'var(--text2)',
                marginBottom: 2,
                transition: 'all 0.2s',
              }}>
                {item.icon}
              </span>
            ) : (
              item.icon
            )}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
