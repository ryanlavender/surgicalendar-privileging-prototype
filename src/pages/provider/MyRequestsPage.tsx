import { myRequests } from '../../lib/mockData'

export default function MyRequestsPage() {
  return (
    <div className="page-container">
      {/* Page Title */}
      <h1 className="page-title">My Privilege Requests</h1>
      <p className="page-subtitle">Track your active and past credentialing requests</p>

      {/* Request Cards */}
      {myRequests.map((request) => (
        <div key={request.id} className="request-card">
          {/* Header Row */}
          <div className="request-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  fontSize: '14px',
                  fontWeight: '700',
                  color: 'var(--teal-600)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span style={{ fontSize: '16px' }}>●</span>
                {request.id}
              </div>
              <span className="badge badge-teal">{request.status}</span>
            </div>

            {/* Countdown Timer */}
            <div className="countdown">
              <span>⏱</span>
              <span>{request.countdown}</span>
            </div>
          </div>

          {/* Card Body */}
          <div className="request-card-body">
            {/* Meta Grid */}
            <div className="meta-grid">
              <div>
                <div className="meta-label">Facility</div>
                <div className="meta-value">{request.facility}</div>
              </div>
              <div>
                <div className="meta-label">Block</div>
                <div className="meta-value">{request.block}</div>
              </div>
              <div>
                <div className="meta-label">Submitted</div>
                <div className="meta-value">{request.submittedDate}</div>
              </div>
            </div>

            {/* Badge Row */}
            <div className="badge-row">
              {request.badges.map((badge, idx) => (
                <span key={idx} className="badge badge-green">
                  <span>✓</span>
                  {badge}
                </span>
              ))}
            </div>

            {/* Alert Banner */}
            {request.alert && (
              <div className="alert-banner warning">
                <span>⚠️</span>
                <span>{request.alert}</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
