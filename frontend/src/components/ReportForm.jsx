import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ReportForm() {
  const navigate = useNavigate();

  const [issue, setIssue] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    priority: 'Medium'
  });

  const [message, setMessage] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;

    setIssue({
      ...issue,
      [name]: value
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !issue.title.trim() ||
      !issue.description.trim() ||
      !issue.category ||
      !issue.location.trim()
    ) {
      setMessage('Please complete all required fields.');
      return;
    }

    const newReport = {
      id: `UF-${Date.now()}`,
      title: issue.title.trim(),
      description: issue.description.trim(),
      category: issue.category,
      location: issue.location.trim(),
      priority: issue.priority,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }),
      status: 'Submitted'
    };

    try {
      const savedReports =
        JSON.parse(localStorage.getItem('unifixReports')) || [];

      const updatedReports = [...savedReports, newReport];

      localStorage.setItem(
        'unifixReports',
        JSON.stringify(updatedReports)
      );

      navigate('/student/dashboard');

    } catch (error) {
      console.error('Error saving report:', error);
      setMessage('Unable to save your report. Please try again.');
    }
  }

  return (
    <section className="report-form-section" id="report">
      <div className="form-heading">
        <span className="eyebrow">UNIVERSITY CAMPUS CARE</span>
        <h2>Report an Issue</h2>
        <p>
          Tell us about the problem. Your report can help
          improve our university.
        </p>
      </div>

      <form className="issue-form" onSubmit={handleSubmit}>
        <label htmlFor="title">Issue Title *</label>
        <input
          id="title"
          name="title"
          type="text"
          placeholder="e.g. Broken classroom light"
          value={issue.title}
          onChange={handleChange}
          required
        />

        <label htmlFor="description">Description *</label>
        <textarea
          id="description"
          name="description"
          placeholder="Describe the problem..."
          rows="5"
          value={issue.description}
          onChange={handleChange}
          required
        />

        <label htmlFor="category">Issue Category *</label>
        <select
          id="category"
          name="category"
          value={issue.category}
          onChange={handleChange}
          required
        >
          <option value="">Select a category</option>
          <option value="Electricity">Electricity</option>
          <option value="Water Supply">Water Supply</option>
          <option value="Classroom">Classroom</option>
          <option value="Laboratory">Laboratory</option>
          <option value="Dormitory">Dormitory</option>
          <option value="Internet and Network">Internet and Network</option>
          <option value="Other">Other</option>
        </select>

        <label htmlFor="location">Issue Location *</label>
        <input
          id="location"
          name="location"
          type="text"
          placeholder="e.g. Building A, Room 12"
          value={issue.location}
          onChange={handleChange}
          required
        />

        <label htmlFor="priority">Priority</label>
        <select
          id="priority"
          name="priority"
          value={issue.priority}
          onChange={handleChange}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>

        <button type="submit" className="primary-button">
          Submit Issue →
        </button>

        {message && (
          <p className="form-message" role="status">
            {message}
          </p>
        )}
      </form>
    </section>
  );
}

export default ReportForm;
