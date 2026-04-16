import { providerCredentials, facilityPrivileges } from '../../lib/mockData'

export default function CredentialVaultPage() {
  const getCredentialIcon = (credentialName: string) => {
    switch (credentialName) {
      case 'Board Certification':
        return (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M10 1l3 6h6l-5 4 2 6-6-4-6 4 2-6-5-4h6l3-6z" />
          </svg>
        )
      case 'State Medical License':
        return (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="2" y="2" width="16" height="16" rx="2" />
            <path d="M6 8l3 3 5-5" />
          </svg>
        )
      case 'DEA Registration':
        return (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="10" cy="10" r="8" />
            <path d="M8 10l2 2 4-4" />
          </svg>
        )
      case 'Certificate of Insurance':
        return (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M10 1l4 3v3c0 4-4 7-4 7s-4-3-4-7v-3l4-3z" />
            <path d="M8 10l2 2 4-4" />
          </svg>
        )
      default:
        return null
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'current':
        return 'Current'
      case 'expiring-soon':
        return 'Expiring Soon'
      case 'expired':
        return 'Expired'
      case 'missing':
        return 'Missing'
      default:
        return status
    }
  }

  const getPrivilegeStatusBadge = (status: string) => {
    if (status === 'Privileged') {
      return <span className="badge badge-green">Privileged</span>
    }
    if (status === 'Pending Review') {
      return <span className="badge badge-amber">Pending Review</span>
    }
    if (status === 'Temp Available (24hr)') {
      return <span className="badge badge-teal">⚡ Temp Available (24hr)</span>
    }
    if (status === 'Denied') {
      return <span className="badge badge-red">Denied</span>
    }
  }

  return (
    <div className="page-container">
      {/* Header with Upload Document button */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
        <div>
          <h1 className="page-title">My Credential Vault</h1>
          <p className="page-subtitle">Your digital passport for expedited facility access</p>
        </div>
        <button className="btn btn-primary">
          ⬆ Upload Document
        </button>
      </div>

      {/* Profile Header */}
      <div className="profile-header" style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '20px', marginBottom: '24px' }}>
        <div className="avatar avatar-teal avatar-lg">
          IO
        </div>
        <div className="profile-info">
          <h2>Ikemefuna Onyekwelu, MD</h2>
          <p className="specialty">Orthopaedic Surgery</p>
          <div className="profile-meta">
            <span>NPI: 1234567890</span>
            <span>🏢 Atlanta Orthopaedic Partners</span>
            <span>✉️ i.onyekwelu@surgicalpractice.com</span>
          </div>
        </div>
      </div>

      {/* Credentials Grid */}
      <div className="credential-grid">
        {providerCredentials.map((credential) => (
          <div key={credential.name} className="credential-card">
            <div>
              <div className="cred-name">
                <span style={{ color: '#0d9488' }}>
                  {getCredentialIcon(credential.name)}
                </span>
                {credential.name}
              </div>
              <div className="cred-detail">{credential.detail}</div>
              {credential.expires && (
                <div
                  className={`cred-expires ${credential.status === 'expiring-soon' ? 'expiring-soon' : ''}`}
                >
                  Expires: {credential.expires}
                </div>
              )}
            </div>
            <div className={`cred-status ${credential.status}`}>
              {getStatusText(credential.status)}
            </div>
          </div>
        ))}
      </div>

      {/* Facility Privileges Section */}
      <div style={{ marginTop: '32px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1e293b', marginBottom: '16px' }}>
          Facility Privileges
        </h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Facility</th>
              <th>Location</th>
              <th>Status</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            {facilityPrivileges.map((privilege, idx) => (
              <tr key={idx}>
                <td>{privilege.facility}</td>
                <td>{privilege.location}</td>
                <td>{getPrivilegeStatusBadge(privilege.status)}</td>
                <td>
                  {privilege.status === 'Temp Available (24hr)' ? (
                    <button className="btn btn-outline btn-sm">
                      Request Access
                    </button>
                  ) : (
                    privilege.type
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
