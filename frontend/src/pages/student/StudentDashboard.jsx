import { useState, useEffect } from 'react';
import './StudentDashboard.css';

const menuItems = [
  'Overview',
  'My Reports',
  'Notifications',
  'My Profile',
];

const statusSteps = [
  'Submitted',
  'Under Review',
  'In Progress',
  'Resolved',
  'Closed',
];



function StudentDashboard() {
  const [activePage, setActivePage] = useState('Overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedReport, setSelectedReport] = useState(null);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Welcome to UniFix!',
      message: 'Your student dashboard is ready.',
      date: 'Nov 25, 2026',
      read: false,
    },
    {
      id: 2,
      title: 'Issue Update',
      message: 'Your classroom light report is in progress.',
      date: 'Nov 25, 2026',
      read: false,
    },
    {
      id: 3,
      title: 'Report Submitted',
      message: 'Your water leakage report was received.',
      date: 'Nov 24, 2026',
      read: true,
    },
  ]);

  const [reports, setReports] = useState(() => {
    const demoReports = [
      {
        id: 'UF-001',
        title: 'Broken classroom light',
        category: 'Electricity',
        date: 'Nov 25, 2026',
        status: 'In Progress',
        location: 'Block A - Room 102',
        priority: 'High',
        description: 'The classroom light is not working properly.',
      },
      {
        id: 'UF-002',
        title: 'Water leakage in dormitory',
        category: 'Water Supply',
        date: 'Nov 24, 2026',
        status: 'Submitted',
        location: 'Male Dormitory',
        priority: 'Medium',
        description: 'Water is leaking from the dormitory bathroom pipe.',
      },
      {
        id: 'UF-003',
        title: 'Damaged classroom desk',
        category: 'Classroom',
        date: 'Nov 20, 2026',
        status: 'Resolved',
        location: 'Block B - Room 204',
        priority: 'Low',
        description: 'One classroom desk is damaged and needs repair.',
      },
    ];

    try {
      const savedReports =
        JSON.parse(localStorage.getItem('unifixReports')) || [];

      return [...demoReports, ...savedReports];
    } catch (error) {
      console.error('Could not read saved reports:', error);
      return demoReports;
    }
  });

  useEffect(() => {
    function loadSavedReports() {
      try {
        const savedReports =
          JSON.parse(localStorage.getItem('unifixReports')) || [];

        setReports((previous) => {
          const demoReports = previous.filter(
            (report) => !report.id.startsWith('UF-')
          );

        
          const originalDemoReports = [
            {
              id: 'UF-001',
              title: 'Broken classroom light',
              category: 'Electricity',
              date: 'Nov 25, 2026',
              status: 'In Progress',
              location: 'Block A - Room 102',
              priority: 'High',
              description: 'The classroom light is not working properly.',
            },
            {
              id: 'UF-002',
              title: 'Water leakage in dormitory',
              category: 'Water Supply',
              date: 'Nov 24, 2026',
              status: 'Submitted',
              location: 'Male Dormitory',
              priority: 'Medium',
              description: 'Water is leaking from the dormitory bathroom pipe.',
            },
            {
              id: 'UF-003',
              title: 'Damaged classroom desk',
              category: 'Classroom',
              date: 'Nov 20, 2026',
              status: 'Resolved',
              location: 'Block B - Room 204',
              priority: 'Low',
              description: 'One classroom desk is damaged and needs repair.',
            },
          ];

          return [
            ...originalDemoReports,
            ...savedReports,
          ];
        });
      } catch (error) {
        console.error('Could not refresh reports:', error);
      }
    }

    window.addEventListener('storage', loadSavedReports);

    return () => {
      window.removeEventListener('storage', loadSavedReports);
    };
  }, []);

  function getStatusClass(status) {
    return status.toLowerCase().replaceAll(' ', '-');
  }

  function getCurrentStep(status) {
    return statusSteps.indexOf(status);
  }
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

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  function openReport(report) {
    setSelectedReport(report);
    setActivePage('My Reports');
  }

  function navigateTo(page) {
    setActivePage(page);
    setSelectedReport(null);
  }

  function markAsRead(id) {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  }

  function markAllAsRead() {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  }

  return (
    <div className="student-dashboard">

    
      <aside className="student-sidebar">

        <div className="student-brand">
          <span className="brand-symbol">U</span>

          <div>
            <h2>UniFix</h2>
            <small>STUDENT PORTAL</small>
          </div>
        </div>

        <div className="student-menu">
          <p className="menu-heading">MAIN MENU</p>

          {menuItems.map((item) => (
            <button
              key={item}
              className={
                activePage === item
                  ? 'menu-item active'
                  : 'menu-item'
              }
              onClick={() => navigateTo(item)}
            >
              <span className="menu-icon">
                {item === 'Overview' && 'O'}
                {item === 'My Reports' && 'M'}
                {item === 'Notifications' && 'N'}
                {item === 'My Profile' && 'P'}
              </span>

              <span>{item}</span>

              {item === 'Notifications' && unreadCount > 0 && (
                <span className="menu-badge">{unreadCount}</span>
              )}
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">
          <a href="/#home">← Back to Website</a>
          <p>Injibara University</p>
        </div>

      </aside>

   
      <main className="student-main">

        <header className="student-header">

          <div>
            <h1>
              {selectedReport ? 'Report Details' : activePage}
            </h1>

            <p>Student Dashboard / {activePage}</p>
          </div>

          <div className="student-user">

            <button
              className="notification-icon"
              onClick={() => navigateTo('Notifications')}
              aria-label="Open notifications"
            >
              ***
              {unreadCount > 0 && (
                <span className="notification-dot"></span>
              )}
            </button>

            <div className="user-avatar">S</div>

            <div className="user-info">
              <strong>Student User</strong>
              <small>Student</small>
            </div>

          </div>

        </header>

        {activePage === 'Overview' && (
          <>

   <section className="welcome-section">

    <div>
    <span className="welcome-label">
         STUDENT PORTAL
    </span>

                <h2>Welcome back, Student!</h2>

        <p>
          Track your reports and help improve
         your university campus.
                </p>
              </div>

              <a
                href="/#report"
                className="new-report-button"
              >
                + Report an Issue
              </a>

            </section>

            <section className="student-stats">

              <article className="stat-card">
                <span className="stat-icon blue">▤</span>
                <p>Total Reports</p>
             <h2>{totalReports}</h2>
           <small>All submitted reports</small>
           </article>

           <article className="stat-card">
                <span className="stat-icon orange">◷</span>
                <p>Pending Reports</p>
                <h2>{pendingReports}</h2>
                <small>Waiting for review</small>
          </article>

              <article className="stat-card">
                <span className="stat-icon purple">⚙</span>
                <p>In Progress</p>
                <h2>{inProgressReports}</h2>
                <small>Currently being repaired</small>
              </article>

              <article className="stat-card">
                <span className="stat-icon green">✓</span>
                <p>Resolved</p>
                <h2>{resolvedReports}</h2>
                <small>Successfully completed</small>
              </article>

            </section>

   <section className="reports-section">

         <div className="section-heading">

                <div>
                  <h2>Recent Reports</h2>
                  <p>Monitor your latest issue reports.</p>
                </div>

                <button
                  className="view-all-button"
                  onClick={() => navigateTo('My Reports')}
                >
                  View All →
                </button>

              </div>

              <div className="reports-table-wrapper">

                <table className="reports-table">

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
                    {reports.map((report) => (
                      <tr
                        key={report.id}
                        onClick={() => openReport(report)}
                        className="clickable-report"
                      >
                        <td>{report.id}</td>
                        <td>{report.title}</td>
                        <td>{report.category}</td>
                        <td>{report.date}</td>

                        <td>
                          <span
                            className={`status ${getStatusClass(report.status)}`}
                          >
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

        {activePage === 'My Reports' && (

          selectedReport ? (

            <section className="reports-section">

              <button
                className="back-button"
                onClick={() => setSelectedReport(null)}
              >
                ← Back to My Reports
              </button>

              <div className="report-details-card">

                <div className="details-heading">
                  <div>
                    <span className="details-label">
                      REPORT INFORMATION
                    </span>

                    <h2>{selectedReport.title}</h2>

                    <p>{selectedReport.id}</p>
                  </div>

                  <span
                    className={`status ${getStatusClass(selectedReport.status)}`}
                  >
                    {selectedReport.status}
                  </span>
                </div>

                <div className="details-grid">

                  <div>
                    <small>Category</small>
                    <strong>{selectedReport.category}</strong>
                  </div>

                  <div>
                    <small>Location</small>
                    <strong>{selectedReport.location}</strong>
                  </div>

                  <div>
                    <small>Priority</small>
                    <strong>{selectedReport.priority}</strong>
                  </div>

                  <div>
                    <small>Submission Date</small>
                    <strong>{selectedReport.date}</strong>
                  </div>

                </div>

                <div className="report-description">
                  <h3>Issue Description</h3>
                  <p>{selectedReport.description}</p>
                </div>

                <div className="status-timeline">

                  <h3>Issue Progress</h3>

                  <p className="timeline-description">
                    Follow the progress of your reported issue.
                  </p>

                  {statusSteps.map((step, index) => {
                    const currentStep = getCurrentStep(
                      selectedReport.status
                    );

                    return (
                      <div
                        key={step}
                        className={
                          index < currentStep
                            ? 'timeline-step completed'
                            : index === currentStep
                            ? 'timeline-step current'
                            : 'timeline-step'
                        }
                      >

                        <div className="timeline-marker">
                          {index < currentStep
                            ? '✓'
                            : index + 1}
                        </div>

              <div className="timeline-info">
                  <strong>{step}</strong>
                  
                  {index === currentStep && (
                <small>Current Status</small>
                          )}
               </div>

                      </div>
                    );
                  })}

                </div>

              </div>

            </section>

          ) : (

            <section className="reports-section">

              <div className="section-heading">

                <div>
                  <h2>My Reports</h2>
                  <p>View and track the issues you reported.</p>
                </div>

                <a
                  href="/#report"
                  className="new-report-button"
                >
                  + New Report
                </a>

              </div>

          
              <div className="report-filters">

                <input
                  type="text"
                  placeholder="Search by title, ID or category..."
                  value={searchTerm}
                  onChange={(event) =>
                    setSearchTerm(event.target.value)
                  }
                />

       <select
           value={statusFilter}
          onChange={(event) =>
          setStatusFilter(event.target.value)
                  }
       >
           <option value="All">All Statuses</option>
          <option value="Submitted">Submitted</option>
            <optin value="Under Review">Under Review</optin>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
           <option value="Closed">Closed</option>
                </select>

                <button
                  className="clear-filter-button"
                  onClick={() => {
                    setSearchTerm('');
                    setStatusFilter('All');
                  }}
                >
                  Clear
                </button>

              </div>

              <div className="reports-table-wrapper">

           <table className="reports-table">
                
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

               {filteredReports.map((report) => (
                      <tr
                        key={report.id}
                        onClick={() => openReport(report)}
                        className="clickable-report"
                      >
                        <td>{report.id}</td>
                        <td>{report.title}</td>
                        <td>{report.category}</td>
                        <td>{report.date}</td>

                        <td>
                          <span
                            className={`status ${getStatusClass(report.status)}`}
                          >
                            {report.status}
                          </span>
                        </td>
                      </tr>
                    ))}

                  </tbody>

                </table>

                {filteredReports.length === 0 && (
                  <div className="no-reports">
                    <span>⌕</span>
                    <h3>No reports found</h3>
                    <p>Try changing your search or status filter.</p>
                  </div>
                )}

              </div>

              <p className="report-count">
                Showing {filteredReports.length} of {totalReports} reports
              </p>

            </section>

          )

        )}

       
        {activePage === 'Notifications' && (

          <section className="reports-section">

            <div className="section-heading">

              <div>
                <h2>Notifications</h2>
                <p>Stay updated about your reported issues.</p>
              </div>

              {unreadCount > 0 && (
                <button
                  className="view-all-button"
                  onClick={markAllAsRead}
                >
                  Mark All as Read
                </button>
              )}

            </div>

            <div className="notifications-list">

              {notifications.map((notification) => (

                <article
                  key={notification.id}
                  className={
                    notification.read
                      ? 'notification-card read'
                      : 'notification-card unread'
                  }
                >

                  <div className="notification-symbol">
                    $$
                  </div>

                  <div className="notification-content">

                    <strong>{notification.title}</strong>

                    <p>{notification.message}</p>

                    <small>{notification.date}</small>

                  </div>

                  {!notification.read && (
                    <button
                      className="mark-read-button"
                      onClick={() => markAsRead(notification.id)}
                    >
                      Mark as Read
                    </button>
                  )}

                  {notification.read && (
                    <span className="read-label">
                      Read 
                    </span>
                  )}

                </article>

              ))}

            </div>

          </section>

        )}

    
        {activePage === 'My Profile' && (

          <section className="reports-section">

            <h2>My Profile</h2>

            <p className="profile-subtitle">
              Your student account information.
            </p>

            <div className="profile-card">

              <div className="profile-avatar">S</div>

              <h2>Student User</h2>

              <p className="profile-role">Student</p>

              <div className="profile-information">

                <div>
                  <small>Full Name</small>
                  <strong>Student User</strong>
                </div>

                <div>
                  <small>University</small>
                  <strong>Injibara University</strong>
                </div>

                <div>
                  <small>Account Role</small>
                  <strong>Student</strong>
                </div>

                <div>
                  <small>Account Status</small>
                  <strong className="active-account">Active</strong>
                </div>

              </div>

              <p className="demo-note">
                Demo profile. Real student account information
                will be connected to the backend later.
              </p>

            </div>

          </section>

        )}


        <footer className="student-footer">
           &copy; UniFix · Injibara University
          
        </footer>

      </main>

    </div>
  );
}

export default StudentDashboard;
