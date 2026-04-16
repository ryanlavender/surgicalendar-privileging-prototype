import { useState } from 'react'
import { marketplaceFacilities } from '../../lib/mockData'

type FilterType = 'All' | 'ASC' | 'Hospital' | 'Outpatient'

export default function MarketplacePage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All')
  const [searchQuery, setSearchQuery] = useState('')

  // Filter facilities based on active filter and search query
  const filteredFacilities = marketplaceFacilities.filter((facility) => {
    // Filter by type
    if (activeFilter !== 'All') {
      const facilityTypeMap: Record<string, FilterType> = {
        'Ambulatory Surgical Center': 'ASC',
        Hospital: 'Hospital',
        Outpatient: 'Outpatient',
      }
      if (facilityTypeMap[facility.type] !== activeFilter) {
        return false
      }
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      const matchesSearch =
        facility.name.toLowerCase().includes(query) ||
        facility.city.toLowerCase().includes(query) ||
        facility.state.toLowerCase().includes(query)
      if (!matchesSearch) {
        return false
      }
    }

    return true
  })

  const getInitials = (name: string): string => {
    return name
      .split(' ')
      .map((word) => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const getStatusBadge = (status: string) => {
    if (status === 'in-network') {
      return <span className="badge badge-green">In Network</span>
    }
    if (status === 'expedite') {
      return (
        <span className="badge badge-teal">
          ⚡ Temp Available (24hr)
        </span>
      )
    }
    if (status === 'pending') {
      return <span className="badge badge-gray">Pending</span>
    }
  }

  const getActionButton = (status: string) => {
    if (status === 'in-network') {
      return (
        <button className="btn btn-outline">
          Request Block
        </button>
      )
    }
    if (status === 'expedite') {
      return (
        <button className="btn btn-primary">
          ⚡ Request + Expedite
        </button>
      )
    }
    return null
  }

  return (
    <div className="page-container">
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h1 className="page-title">Marketplace</h1>
        <p className="page-subtitle">{filteredFacilities.length} available blocks</p>
      </div>

      {/* Search bar */}
      <div className="search-bar" style={{ marginBottom: '16px' }}>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="6" cy="6" r="4" />
          <path d="M10 10l4 4" />
        </svg>
        <input
          type="text"
          placeholder="Search facilities, city, state, zip..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Filter pills */}
      <div className="filter-pills">
        {(['All', 'ASC', 'Hospital', 'Outpatient'] as FilterType[]).map((filter) => (
          <button
            key={filter}
            className={`pill ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Legend */}
      <div className="legend" style={{ marginBottom: '20px' }}>
        <div className="legend-item">
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '12px',
              color: '#16a34a',
            }}
          >
            ✓
          </span>
          In Network
        </div>
        <div className="legend-item">
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '12px',
              color: '#f59e0b',
            }}
          >
            ⚡
          </span>
          Temp Available (24hr)
        </div>
        <div className="legend-item">
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '12px',
              color: '#64748b',
            }}
          >
            ◐
          </span>
          Pending
        </div>
      </div>

      {/* Facility cards */}
      <div>
        {filteredFacilities.map((facility) => (
          <div key={facility.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
              {/* Left: Avatar and facility info */}
              <div style={{ display: 'flex', gap: '12px', flex: 1 }}>
                <div className="avatar avatar-dark avatar-md">
                  {getInitials(facility.name)}
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '2px' }}>
                    {facility.name}
                  </div>
                  <div style={{ color: '#0d9488', fontSize: '13px', fontWeight: '500', marginBottom: '4px' }}>
                    {facility.type}
                  </div>
                  <div style={{ fontSize: '13px', color: '#64748b' }}>
                    {facility.city}, {facility.state}
                  </div>

                  {/* Meta row */}
                  <div className="meta-row" style={{ marginTop: '8px' }}>
                    <div className="meta-item">
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <rect x="2" y="3" width="12" height="11" rx="1" />
                        <path d="M5 0v6M11 0v6" />
                      </svg>
                      {facility.date}
                    </div>
                    <div className="meta-item">
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <circle cx="8" cy="8" r="6" />
                        <path d="M8 4v4h3" />
                      </svg>
                      {facility.timeRange}
                    </div>
                    <div className="meta-item">
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <rect x="2" y="4" width="3" height="9" />
                        <rect x="6" y="2" width="3" height="11" />
                        <rect x="10" y="5" width="3" height="8" />
                      </svg>
                      {facility.or}
                    </div>
                    <div className="meta-item">
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M2 8h12M8 2v12" />
                        <circle cx="8" cy="8" r="6" />
                      </svg>
                      {facility.days}
                    </div>
                  </div>

                  {/* Tags */}
                  <div style={{ marginTop: '8px' }}>
                    {facility.specialties.map((specialty) => (
                      <span key={specialty} className="tag tag-gray">
                        {specialty}
                      </span>
                    ))}
                    {facility.equipment.map((equip) => (
                      <span key={equip} className="tag tag-teal">
                        {equip}
                      </span>
                    ))}
                  </div>

                  {/* Call and Email buttons */}
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    <button className="btn btn-outline btn-sm">
                      📞 Call
                    </button>
                    <button className="btn btn-outline btn-sm">
                      ✉️ Email
                    </button>
                  </div>
                </div>
              </div>

              {/* Right: Status and action button */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px', minWidth: '160px' }}>
                {getStatusBadge(facility.status)}
                {getActionButton(facility.status)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
