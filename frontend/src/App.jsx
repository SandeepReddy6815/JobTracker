
import { useState, useEffect } from "react";
import API from "./services/api";
import "./App.css";

function App() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [activePage, setActivePage] = useState("Dashboard");

  const [formData, setFormData] = useState({
    company: "",
    position: "",
    location: "",
    status: "Applied",
    jobDescription: ""
  });

  const [editingId, setEditingId] = useState(null);

  const [editForm, setEditForm] = useState({
    company: "",
    position: "",
    status: "Applied"
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Navigate between pages
  const navigateTo = (page) => {
    setActivePage(page);
    setError("");
    setSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Fetch applications
  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await API.get("/applications");
      setApplications(response.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to fetch applications.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // Add application
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      await API.post("/applications", formData);

      setFormData({
        company: "",
        position: "",
        location: "",
        status: "Applied",
        jobDescription: ""
      });

      setSuccess("Application added successfully!");
      await fetchApplications();
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Unable to add application."
      );
    }
  };

  // Edit application
  const handleEditClick = (app) => {
    setEditingId(app._id);

    setEditForm({
      company: app.company,
      position: app.position,
      status: app.status
    });
  };

  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async (id) => {
    try {
      await API.put(`/applications/${id}`, editForm);
      setEditingId(null);
      setSuccess("Application updated successfully!");
      setError("");
      await fetchApplications();
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Unable to update application."
      );
    }
  };

  // Delete application
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/applications/${id}`);
      setSuccess("Application deleted successfully!");
      setError("");
      await fetchApplications();
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Unable to delete application."
      );
    }
  };

  // Statistics
  const total = applications.length;

  const applied = applications.filter(
    (app) => app.status === "Applied"
  ).length;

  const interviews = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const selected = applications.filter(
    (app) => app.status === "Selected"
  ).length;

  const rejected = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  // Advanced application insights
const interviewRate = total > 0
  ? Math.round((interviews / total) * 100)
  : 0;

const selectionRate = total > 0
  ? Math.round((selected / total) * 100)
  : 0;

const responseRate = total > 0
  ? Math.round(((interviews + selected + rejected) / total) * 100)
  : 0;

  const stats = [
    {
      label: "Total Applications",
      value: total,
      icon: "📁",
      color: "purple"
    },
    {
      label: "Applied",
      value: applied,
      icon: "📨",
      color: "blue"
    },
    {
      label: "Interviews",
      value: interviews,
      icon: "🎯",
      color: "orange"
    },
    {
      label: "Selected",
      value: selected,
      icon: "🏆",
      color: "green"
    }
  ];

  // Search and filter
  const filteredApplications = applications.filter((app) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      (app.company || "").toLowerCase().includes(search) ||
      (app.position || "").toLowerCase().includes(search) ||
      (app.location || "").toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || app.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Monthly application chart
  const monthlyData = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - (5 - index));

    const count = applications.filter((app) => {
      const appliedDate = new Date(
        app.appliedDate || app.createdAt
      );

      return (
        appliedDate.getMonth() === date.getMonth() &&
        appliedDate.getFullYear() === date.getFullYear()
      );
    }).length;

    return {
      label: date.toLocaleString("en", { month: "short" }),
      count
    };
  });

  const maxMonthly = Math.max(
    ...monthlyData.map((item) => item.count),
    1
  );

  // Recent applications
  const recentApplications = [...applications]
    .sort(
      (a, b) =>
        new Date(b.updatedAt || b.appliedDate || b.createdAt) -
        new Date(a.updatedAt || a.appliedDate || a.createdAt)
    )
    .slice(0, 5);

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="brand-area">
          <div className="brand-icon">J</div>
          <h2 className="brand">
            JobTrack<span>.</span>
          </h2>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <button
          type="button"
          className={`nav-item ${
            activePage === "Dashboard" ? "active" : ""
          }`}
          onClick={() => navigateTo("Dashboard")}
        >
          <span>▦</span>
          Dashboard
        </button>

        <button
          type="button"
          className={`nav-item ${
            activePage === "Applications" ? "active" : ""
          }`}
          onClick={() => navigateTo("Applications")}
        >
          <span>▤</span>
          Applications
          <span className="nav-count">{total}</span>
        </button>

        <div className="sidebar-tip">
          <span>💡</span>
          <h4>Stay focused!</h4>
          <p>
            Every application is one step closer to your dream job.
          </p>
        </div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">JT</div>
          <div>
            <strong>JobTrack User</strong>
            <p>Career workspace</p>
          </div>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main">

        {/* HEADER */}
        <header className="topbar">
          <div>
            <p className="eyebrow">YOUR CAREER WORKSPACE</p>
            <h1>{activePage}</h1>
          </div>

          <button
  type="button"
  className="topbar-add"
  onClick={() => {
    navigateTo("Dashboard");

    setTimeout(() => {
      document.getElementById("quick-add")?.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }, 100);
  }}
>
  + Add Application
</button>
        </header>

        {success && <p className="success">{success}</p>}
        {error && <p className="error">{error}</p>}

        {/* DASHBOARD PAGE */}
        {activePage === "Dashboard" ? (
          <>

            <section className="welcome">
              <div className="welcome-content">
                <span className="welcome-tag">
                  YOUR NEXT CHAPTER STARTS HERE
                </span>

                <h2>Turn your job search into success. 🚀</h2>

                <p>
                  Track opportunities, prepare for interviews and stay
                  organized throughout your career journey.
                </p>

                <button
                  type="button"
                  className="welcome-button"
                  onClick={() => navigateTo("Applications")}
                >
                  Explore Applications →
                </button>
              </div>

              <div className="welcome-art">🎯</div>
            </section>

            {/* STATISTICS */}
            <section className="stats-grid">
              {stats.map((stat) => (
                <div
                  className={`stat-card ${stat.color}`}
                  key={stat.label}
                >
                  <div className="stat-top">
                    <span>{stat.label}</span>
                    <div className="stat-icon">{stat.icon}</div>
                  </div>

                  <h2>{stat.value}</h2>
                  <p>Current application count</p>
                </div>
              ))}
            </section>

            {/* APPLICATION PIPELINE */}
            <section className="panel pipeline-panel">
              <div className="panel-heading">
                <div>
                  <h2>Application Pipeline</h2>
                  <p>See where your opportunities stand.</p>
                </div>

                <span className="live-label">LIVE OVERVIEW</span>
              </div>

              <div className="pipeline-grid">
                {[
                  { name: "Applied", value: applied, icon: "📨" },
                  { name: "Interview", value: interviews, icon: "🎤" },
                  { name: "Selected", value: selected, icon: "🏆" },
                  { name: "Rejected", value: rejected, icon: "↩️" }
                ].map((item) => (
                  <div className="pipeline-item" key={item.name}>
                    <span>{item.icon}</span>
                    <div>
                      <h3>{item.value}</h3>
                      <p>{item.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

{/* APPLICATION INSIGHTS */}
<section className="insights-grid">

  <div className="panel insight-card">
    <div className="insight-icon purple-icon">🎤</div>
    <p>Interview Conversion</p>
    <h2>{interviewRate}%</h2>
    <div className="progress-track">
      <div
        className="progress-fill purple-fill"
        style={{ width: `${interviewRate}%` }}
      />
    </div>
    <span>Applications reaching interview</span>
  </div>

  <div className="panel insight-card">
    <div className="insight-icon green-icon">🏆</div>
    <p>Selection Rate</p>
    <h2>{selectionRate}%</h2>
    <div className="progress-track">
      <div
        className="progress-fill green-fill"
        style={{ width: `${selectionRate}%` }}
      />
    </div>
    <span>Applications resulting in selection</span>
  </div>

  <div className="panel insight-card">
    <div className="insight-icon orange-icon">📬</div>
    <p>Response Rate</p>
    <h2>{responseRate}%</h2>
    <div className="progress-track">
      <div
        className="progress-fill orange-fill"
        style={{ width: `${responseRate}%` }}
      />
    </div>
    <span>Applications with a recorded response</span>
  </div>

</section>

            {/* CHART AND QUICK ADD */}
            <section id="quick-add" className="panel quick-add"></section>
            <section className="content-grid">

              <div className="panel chart-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Application Activity</h2>
                    <p>
                      Your applications over the last six months.
                    </p>
                  </div>

                  <span className="chart-icon">📊</span>
                </div>

                <div className="chart">
                  {monthlyData.map((item, index) => (
                    <div
                      className="chart-column"
                      key={`${item.label}-${index}`}
                    >
                      <strong>{item.count}</strong>

                      <div className="chart-bar-area">
                        <div
                          className="chart-bar"
                          style={{
                            height: `${Math.max(
                              (item.count / maxMonthly) * 100,
                              5
                            )}%`
                          }}
                        />
                      </div>

                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* QUICK ADD FORM */}
              <div className="panel add-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Quick Add</h2>
                    <p>Save your next opportunity.</p>
                  </div>

                  <span className="quick-add-icon">✚</span>
                </div>

                <form onSubmit={handleSubmit} className="job-form">

                  <label>Company Name</label>
                  <input
                    name="company"
                    placeholder="e.g. Google"
                    value={formData.company}
                    onChange={handleChange}
                    required
                  />

                  <label>Job Position</label>
                  <input
                    name="position"
                    placeholder="e.g. Software Developer"
                    value={formData.position}
                    onChange={handleChange}
                    required
                  />

                  <label>Location</label>
                  <input
                    name="location"
                    placeholder="e.g. Bangalore"
                    value={formData.location}
                    onChange={handleChange}
                  />

                  <label>Application Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                  </select>

                  <label>Job Description</label>
                  <textarea
                    name="jobDescription"
                    rows="2"
                    placeholder="Add some details..."
                    value={formData.jobDescription}
                    onChange={handleChange}
                  />

                  <button type="submit" className="primary-btn">
                    + Save Application
                  </button>

                </form>
              </div>

            </section>

            {/* RECENT APPLICATIONS */}
            <section className="panel recent-panel">
              <div className="panel-heading">
                <div>
                  <h2>Recent Applications</h2>
                  <p>Your latest job opportunities.</p>
                </div>

                <button
                  type="button"
                  className="text-button"
                  onClick={() => navigateTo("Applications")}
                >
                  View all →
                </button>
              </div>

              {loading ? (
                <p>Loading applications...</p>
              ) : recentApplications.length === 0 ? (
                <p className="empty-state">
                  No applications yet. Add your first opportunity above!
                </p>
              ) : (
                <div className="recent-list">
                  {recentApplications.map((app) => (
                    <div className="recent-item" key={app._id}>
                      <div className="company-avatar">
                        {(app.company || "?").charAt(0).toUpperCase()}
                      </div>

                      <div className="recent-details">
                        <strong>{app.company}</strong>
                        <p>{app.position}</p>
                      </div>

                      <span
                        className={`status ${app.status.toLowerCase()}`}
                      >
                        {app.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>

          </>
        ) : (

          /* APPLICATIONS PAGE */
          <section className="panel applications-page">

            <div className="panel-heading">
              <div>
                <h2>All Applications</h2>
                <p>
                  Manage and monitor all your job opportunities.
                </p>
              </div>

              <span className="application-total">
                {total} Total
              </span>
            </div>

            {/* SEARCH AND FILTER */}
            <div className="filter-controls">

              <input
                type="text"
                placeholder="Search company, position or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>

            </div>

            {loading ? (
              <p>Loading applications...</p>
            ) : filteredApplications.length === 0 ? (
              <p className="empty-state">
                No matching applications found.
              </p>
            ) : (

              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Company</th>
                      <th>Position</th>
                      <th>Location</th>
                      <th>Applied Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredApplications.map((app) => (
                      <tr key={app._id}>

                        {editingId === app._id ? (
                          <>
                            <td>
                              <input
                                name="company"
                                value={editForm.company}
                                onChange={handleEditChange}
                              />
                            </td>

                            <td>
                              <input
                                name="position"
                                value={editForm.position}
                                onChange={handleEditChange}
                              />
                            </td>

                            <td>
                              {app.location || "Not specified"}
                            </td>

                            <td>
                              {formatDate(
                                app.appliedDate || app.createdAt
                              )}
                            </td>

                            <td>
                              <select
                                name="status"
                                value={editForm.status}
                                onChange={handleEditChange}
                              >
                                <option value="Applied">Applied</option>
                                <option value="Interview">Interview</option>
                                <option value="Selected">Selected</option>
                                <option value="Rejected">Rejected</option>
                              </select>
                            </td>

                            <td>
                              <button
                                type="button"
                                className="action-btn save-btn"
                                onClick={() => handleUpdate(app._id)}
                              >
                                Save
                              </button>

                              <button
                                type="button"
                                className="action-btn cancel-btn"
                                onClick={() => setEditingId(null)}
                              >
                                Cancel
                              </button>
                            </td>
                          </>
                        ) : (
                          <>
                            <td>
                              <div className="company-cell">
                                <div className="company-avatar">
                                  {(app.company || "?")
                                    .charAt(0)
                                    .toUpperCase()}
                                </div>

                                <strong>{app.company}</strong>
                              </div>
                            </td>

                            <td>{app.position}</td>

                            <td>
                              {app.location || "Not specified"}
                            </td>

                            <td>
                              {formatDate(
                                app.appliedDate || app.createdAt
                              )}
                            </td>

                            <td>
                              <span
                                className={`status ${app.status.toLowerCase()}`}
                              >
                                {app.status}
                              </span>
                            </td>

                            <td>
                              <button
                                type="button"
                                className="action-btn edit-btn"
                                onClick={() => handleEditClick(app)}
                              >
                                Edit
                              </button>

                              <button
                                type="button"
                                className="action-btn delete-btn"
                                onClick={() => handleDelete(app._id)}
                              >
                                Delete
                              </button>
                            </td>
                          </>
                        )}

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            )}

          </section>
        )}

      </main>
    </div>
  );
}

export default App;



