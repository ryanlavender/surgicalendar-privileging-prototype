import { useState } from 'react'
import { privilegeRequests } from '../../lib/mockData'

type TabType = 'Pending' | 'Approved' | 'Denied' | 'All'

export default function PrivilegeRequestsPage() {
  const [activeTab, setActiveTab] = useState<TabType>('Pending')

  return (
    <div className="page-container">
      {/* Page Title */}
      <h1 className="page-title">Privilege Requests</h1>
      <p className="page-subtitle">Review and approve incoming temporary credentialing requests</p>

      {/* Stat Grid */}
      <div className="stat-grid">
        <div className="stat-card">
          <div className="label">Pending Requests</div>
          <div className="value">2</div>
        </div>
        <div className="stat-card">
          <div className="label">Approved (30d)</div>
          <div className="value">12</div>
          <div className="sub positive">3 this week</div>
        </div>
        <div className="stat-card">
          <div className="label">Avg Review Time</div>
          <div className="value">3.2h</div>
          <div className="sub positive">-0.5h</div>
        </div>
        <div className="stat-card">
          <div className="label">NPDB Clear Rate</div>
          <div className="value">98%</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        {(['Pending', 'Approved', 'Denied', 'All'] as TabType[]).map((tab) => (
          <button
            key={tab}
            className={`tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Request Cards */}
      {privilegeRequests.map((request, index) => (
        <div
          key={request.id}
          className={`request-card ${index === 0 ? 'card-urgent' : ''}`}
        >
          {/* Urgent Header */}
          {index === 0 && (
            <div className="urgent-header">
              <span style={{ color: 'var(--red-500)' }}>●</span>
              URGENT — SURGICAL BLOCK IMMINENT
            </div>
          )}

          {/* Card Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                className="avatar avatar-dark avatar-md"
                style={{
                  background: 'var(--navy-900)',
                  width: '44px',
                  height: '44px',
                  fontSize: '14px',
                }}
              >
                {request.providerInitials}
              </div>
              <div>
                <div
                  style={{
                    fontSize: '15px',
                    fontWeight: '600',
                    color: 'var(--gray-800)',
                    marginBottom: '2px',
                  }}
                >
                  {request.providerName}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '13px',
                  }}
                >
                  <span className="badge badge-amber">{request.status}</span>
                  <span style={{ color: 'var(--teal-600)', fontWeight: '500' }}>
                    {request.specialty}
                  </span>
                </div>
              </div>
            </div>

            {/* Countdown Timer */}
            <div className="countdown">
              <span>⏱</span>
              <span>
                {String(request.countdownHours).padStart(2, '0')}:
                {String(request.countdownMinutes).padStart(2, '0')}:
                {String(request.countdownSeconds).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Meta Row */}
          <div className="meta-row">
            <span className="meta-item">
              <span>📅</span>
              {request.date}
            </span>
            <span className="meta-item">
              <span>🕐</span>
              {request.timeRange}
            </span>
            <span className="meta-item">
              <span>🏥</span>
              {request.or}
            </span>
            <span className="meta-item" style={{ color: 'var(--teal-600)' }}>
              <span>✓</span>
              {request.credentialCount}/{request.credentialTotal} credentials
            </span>
          </div>

          {/* Credential Comparison Section */}
          <div
            style={{
              fontSize: '11px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              fontWeight: '600',
              color: 'var(--gray-500)',
              marginTop: '16px',
              marginBottom: '8px',
            }}
          >
            Credential Comparison
          </div>

          {/* Side-by-side Comparison Panel */}
          <div className="comparison">
            {/* Provider Column */}
            <div className="comparison-col provider">
              <h4>Provider</h4>
              {request.providerCredentials.map((cred, idx) => (
                <div key={idx} className="comparison-item">
                  <span style={{ color: cred.verified ? 'var(--green-600)' : 'var(--red-500)' }}>
                    {cred.verified ? '✓' : '✕'}
                  </span>
                  {cred.name}
                </div>
              ))}
            </div>

            {/* VS Center */}
            <div className="comparison-vs">vs</div>

            {/* Required Column */}
            <div className="comparison-col required">
              <h4>Required</h4>
              {request.facilityRequirements.map((req, idx) => (
                <div key={idx} className="comparison-item" style={{ color: 'var(--gray-500)' }}>
                  <span style={{ fontSize: '10px' }}>●</span>
                  {req.name}
                </div>
              ))}
            </div>
          </div>

          {/* Alert Banner */}
          {request.alerts.length > 0 && (
            <div className="alert-banner warning">
              <span>⚠️</span>
              <span>{request.alerts[0]}</span>
            </div>
          )}

          {/* Action Row */}
          <div className="action-row">
            <button
              className="btn btn-success btn-lg"
              style={{
                background: 'var(--green-600)',
                color: 'var(--white)',
              }}
            >
              <span>✓</span>
              Approve Temp Privileges (24h)
            </button>
            <button className="btn btn-outline btn-lg">
              <span>📄</span>
              Request Docs
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
