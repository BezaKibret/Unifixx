import { useState } from 'react';
import './AdminDashboard.css';

const initialReports = [
  {
    id: 'UF-001',
    title: 'Broken classroom light',
    category: 'Electricity',
    location: 'Block A - Room 102',
    priority: 'High',
    status: 'In Progress',
    date: 'Nov 25, 2026',
    description: 'The classroom light is not working properly.',
  },
     
  {
    id: 'UF-002',
    title: 'Water leakage in dormitory',
     category: 'Water Supply',
    location: 'Male Dormitory',
    priority: 'Medium',
    status: 'Submitted',
    date: 'Nov 24, 2026',
    description: 'Water is leaking from the dormitory bathroom pipe.',
  },
  
  
  {
    id: 'UF-003',
    title: 'Damaged classroom desk',
    category: 'Classroom',
    location: 'Block B - Room 204',
    priority: 'Low',
    status: 'Resolved',
    date: 'Nov 20, 2026',
    description: 'One classroom desk is damaged.',
  },

];

const menuItems = ['Overview', 'All Reports'];

const statusOptions = [
  'Submitted',
  'Under Review',
  'In Progress',
  'Resolved',
  'Closed',
];

function AdminDashboard() {
  const [activePage, setActivePage] = useState('Overview');

  const [reports, setReports] = useState(() => {
    try {
      const savedReports = JSON.parse(
        localStorage.getItem('unifixReports') || '[]'
      );

      return [...initialReports, ...savedReports];
    } catch (error) {
      console.error('Could not load reports:', error);
      return initialReports;
    }
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedReport, setSelectedReport] = useState(null);

  const totalReports = reports.length;

  const pendingReports = reports.filter(
    (report) =>
      report.status === 'Submitted' ||
      report.status === 'Under Review'
  ).length;

  const inProgressReports = reports.filter(
    (report) => report.status === 'In Progress'
  ).length;

  const resolvedReports = reports.filter(
    (report) =>
      report.status === 'Resolved' ||
      report.status === 'Closed'
  ).length;

  const filteredReports = reports.filter((report) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      report.title.toLowerCase().includes(search) ||
      report.id.toLowerCase().includes(search) ||
      report.category.toLowerCase().includes(search);


    const matchesStatus =
      statusFilter === 'All' ||
      report.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  function updateReportStatus(reportId, newStatus) {
    const updatedReports = reports.map((report) =>
      report.id === reportId
        ? { ...report, status: newStatus }
        : report
    );

    setReports(updatedReports);

    const publicReports = updatedReports.filter(
      (report) =>
        !['UF-001', 'UF-002', 'UF-003'].includes(report.id)
    );

    localStorage.setItem(
      'unifixReports',
      JSON.stringify(publicReports)
    );
    setSelectedReport((previousReport) =>
      previousReport && previousReport.id === reportId
        ? { ...previousReport, status: newStatus }
        : previousReport
    );
  }

  function getStatusClass(status) {
    return status.toLowerCase().replaceAll(' ', '-');
  }

  return (
    <div className="admin-dashboard">

     
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="admin-brand-icon">U</span>
          <div>
            <h2>UniFix</h2>
            <small>ADMIN PORTAL</small>
          </div>
        </div>

        <p className="admin-menu-heading">MAIN MENU</p>

        <nav className="admin-menu">
          {menuItems.map((item) => (
            <button
              key={item}
              className={
                activePage === item
                  ? 'admin-menu-item active'
                  : 'admin-menu-item'
              }
              onClick={() => {
                setActivePage(item);
                setSelectedReport(null);
              }}
            >
              <span>{item === 'Overview' ? 'O' : 'oo'}</span>
              {item}
            </button>
          ))}
        </nav>

        <div className="admin-sidebar-bottom">
          <a href="/">← Back to Website</a>
          <p>Injibara University</p>
        </div>
      </aside>

   
      <main className="admin-main">
        
        <header className="admin-header">
          <div>
            <h1>{activePage}</h1>
            <p>Admin Dashboard / {activePage}</p>
          </div>

          <div className="admin-user">
            <div className="admin-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <small>System Admin</small>
            </div>
          </div>
        </header>

        {activePage === 'Overview' && (
          <>
            <section className="admin-welcome">
              <div>
                <span>ADMINISTRATION</span>
                <h2>Welcome, Administrator!</h2>
                <p>
                  Monitor campus issues and manage maintenance reports.
                </p>
              </div>

              <button onClick={() => setActivePage('All Reports')}>
                Manage Reports →
              </button>
            </section>

            <section className="admin-stats">
              <article className="admin-stat-card">
                <span className="admin-stat-icon blue">▤</span>
                <p>Total Reports</p>
                <h2>{totalReports}</h2>
                <small>All reported issues</small>
              </article>

              <article className="admin-stat-card">
                <span className="admin-stat-icon orange">◷</span>
                <p>Pending Reports</p>
                <h2>{pendingReports}</h2>
                <small>Waiting for review</small>
              </article>

              <article className="admin-stat-card">
                <span className="admin-stat-icon purple">⚙</span>
                <p>In Progress</p>
                <h2>{inProgressReports}</h2>
                <small>Currently being repaired</small>
              </article>

              <article className="admin-stat-card">
                <span className="admin-stat-icon green">✓</span>
                <p>Resolved Reports</p>
                <h2>{resolvedReports}</h2>
                <small>Completed issues</small>
              </article>
            </section>

            <section className="admin-content-card">
              <div className="admin-section-heading">
                <div>
                  <h2>Recent Reports</h2>
                  <p>Latest campus infrastructure issues.</p>
                </div>

                <button onClick={() => setActivePage('All Reports')}>
                  View All →
                </button>
              </div>

              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Report ID</th>
                      <th>Issue</th>
                      <th>Category</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {reports.slice().reverse().slice(0, 5).map((report) => (
                      <tr key={report.id}>
                        <td>{report.id}</td>
                        <td>{report.title}</td>
                        <td>{report.category}</td>
                        <td>{report.date}</td>
                        <td>
                          <span className={`admin-status ${getStatusClass(report.status)}`}>
                            {report.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {activePage === 'All Reports' && (
          <section className="admin-content-card">
            <div className="admin-section-heading">
              <div>
                <h2>All Issue Reports</h2>
                <p>Review reports and update their progress.</p>
              </div>
            </div>
            <div className="admin-filters">
              <input
                type="search"
                placeholder="Search by title, ID or category..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />

              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
              >
                <option value="All">All Statuses</option>

                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>

              <button
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('All');
                  setSelectedReport(null);
                }}
              >
                Clear
              </button>
            </div>

            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Report ID</th>
                    <th>Issue</th>
                    <th>Category</th>
                    <th>Location</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Update Status</th>
                    <th>Details</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredReports.map((report) => (
                    <tr key={report.id}>
                      <td>{report.id}</td>
                      <td>{report.title}</td>
                      <td>{report.category}</td>
                 <td>{report.location}</td>
                      <td>{report.priority}</td>

                  <td>
                        <span className={`admin-status ${getStatusClass(report.status)}`}>
                          {report.status}
                        </span>
                      </td>

                      <td>
                        <select
                          value={report.status}
                          onChange={(event) =>
                            updateReportStatus(report.id, event.target.value)
                          }
                          aria-label={`Update status for ${report.id}`}
                        >
                          {statusOptions.map((status) => (
                         <option key={status} value={status}>
                           {status}
                            </option>
                          ))}
                   </select>
                      </td>

                      <td>
                        <button
                          className="view-details-btn"
                          onClick={() => setSelectedReport(report)}
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredReports.length === 0 && (
                <div className="admin-empty-state">
                  <h3>No reports found</h3>
                  <p>Try a different search or status filter.</p>
                </div>
              )}
            </div>

           
            {selectedReport && (
              <div className="admin-content-card report-details">
                <div className="admin-section-heading">
                  <div>
                    <h2>Report Details</h2>
                    <p>Complete information about this issue.</p>
                  </div>

                  <button onClick={() => setSelectedReport(null)}>
                    Close Details ✕
                  </button>
                </div>

                <div className="report-details-grid">
                  <div>
                    <strong>Report ID</strong>
                    <p>{selectedReport.id}</p>
                  </div>

                  <div>
                    <strong>Title</strong>
                    <p>{selectedReport.title}</p>
                  </div>

                  <div>
                    <strong>Category</strong>
                    <p>{selectedReport.category}</p>
                  </div>

                  <div>
                    <strong>Location</strong>
                    <p>{selectedReport.location}</p>
                  </div>

                  <div>
                    <strong>Priority</strong>
                    <p>{selectedReport.priority}</p>
                  </div>

                  <div>
                    <strong>Date Reported</strong>
                    <p>{selectedReport.date}</p>
                  </div>

                  <div>
                    <strong>Current Status</strong>
                    <p>{selectedReport.status}</p>
                  </div>

                  <div className="report-description">
                    <strong>Description</strong>
                    <p>
                      {selectedReport.description || 'No description provided.'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        <footer className="admin-footer">
       &copy; UniFix · Injibara University
        </footer>

      </main>
    </div>
  );
}

export default AdminDashboard;
