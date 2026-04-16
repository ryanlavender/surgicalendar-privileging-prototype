import { useState } from 'react'
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom'
import MarketplacePage from './pages/provider/MarketplacePage'
import CredentialVaultPage from './pages/provider/CredentialVaultPage'
import MyRequestsPage from './pages/provider/MyRequestsPage'
import PrivilegeRequestsPage from './pages/facility/PrivilegeRequestsPage'

type Persona = 'provider' | 'facility'

function App() {
  const [persona, setPersona] = useState<Persona>('provider')
  const navigate = useNavigate()
  const location = useLocation()

  const switchPersona = (p: Persona) => {
    setPersona(p)
    if (p === 'provider') navigate('/provider/marketplace')
    else navigate('/facility/privilege-requests')
  }

  const isActive = (path: string) => location.pathname === path

  return (
    <div className="app-layout">
      {/* ─── Sidebar ─── */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="org-avatar">
            {persona === 'provider' ? 'SC' : 'SC'}
          </div>
          <div className="org-name">
            {persona === 'provider' ? 'Atlanta Orthopaedic\nPartners' : 'Saint Jude MC'}
          </div>
          <div className="org-role">
            {persona === 'provider' ? 'PROVIDER' : 'FACILITY'}
          </div>
        </div>

        <div className="persona-toggle">
          <button
            className={persona === 'provider' ? 'active' : ''}
            onClick={() => switchPersona('provider')}
          >
            Provider
          </button>
          <button
            className={persona === 'facility' ? 'active' : ''}
            onClick={() => switchPersona('facility')}
          >
            Facility
          </button>
        </div>

        {persona === 'provider' ? (
          <>
            <div className="sidebar-section">
              <div className="sidebar-section-label">Scheduling</div>
              <a
                className={`sidebar-link ${isActive('/provider/marketplace') ? 'active' : ''}`}
                onClick={() => navigate('/provider/marketplace')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
                </svg>
                Marketplace
              </a>
            </div>
            <div className="sidebar-section">
              <div className="sidebar-section-label">Credentials</div>
              <a
                className={`sidebar-link ${isActive('/provider/credential-vault') ? 'active' : ''}`}
                onClick={() => navigate('/provider/credential-vault')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                Credential Vault
              </a>
              <a
                className={`sidebar-link ${isActive('/provider/my-requests') ? 'active' : ''}`}
                onClick={() => navigate('/provider/my-requests')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                </svg>
                My Requests
              </a>
            </div>
          </>
        ) : (
          <>
            <div className="sidebar-section">
              <div className="sidebar-section-label">Administration</div>
              <a
                className={`sidebar-link ${isActive('/facility/privilege-requests') ? 'active' : ''}`}
                onClick={() => navigate('/facility/privilege-requests')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                Privilege Requests
              </a>
            </div>
          </>
        )}

        <div className="sidebar-user">
          <div className="avatar avatar-sm avatar-teal">
            {persona === 'provider' ? 'IO' : 'LP'}
          </div>
          <div className="user-info">
            <div className="user-name">
              {persona === 'provider' ? 'Dr. Onyekwelu' : 'Linda Patel'}
            </div>
            <div className="user-role">
              {persona === 'provider' ? 'Provider' : 'MSO Director'}
            </div>
          </div>
        </div>
        <div className="version-footer">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
          </svg>
          SurgiCalendar v2026.04
        </div>
      </aside>

      {/* ─── Main Content ─── */}
      <div className="main-content">
        <header className="top-header">
          <div className="search-bar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
            </svg>
            <input type="text" placeholder="Search patients, procedures..." />
            <span className="kbd">Ctrl+K</span>
          </div>
          <div className="header-right">
            <button className="btn-new-procedure">+ New Procedure</button>
            <span className="header-time">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            <div className="header-user">
              <div className="avatar avatar-sm avatar-teal">
                {persona === 'provider' ? 'IO' : 'LP'}
              </div>
              <span className="user-name">
                {persona === 'provider' ? 'Ikemefuna Onyekwelu' : 'Linda Patel'}
              </span>
            </div>
          </div>
        </header>

        <Routes>
          <Route path="/provider/marketplace" element={<MarketplacePage />} />
          <Route path="/provider/credential-vault" element={<CredentialVaultPage />} />
          <Route path="/provider/my-requests" element={<MyRequestsPage />} />
          <Route path="/facility/privilege-requests" element={<PrivilegeRequestsPage />} />
          <Route path="*" element={<Navigate to="/provider/marketplace" replace />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
