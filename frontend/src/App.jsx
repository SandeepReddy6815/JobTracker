
import { useState, useEffect } from "react";
import API from "./services/api";
import "./App.css";

function App() {
  // Application data
  const [applications, setApplications] = useState([]);

  // Loading and messages
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Add application form
  const [formData, setFormData] = useState({
    company: "",
    position: "",
    location: "",
    status: "Applied",
    jobDescription: ""
  });

  // Edit application
  const [editingId, setEditingId] = useState(null);

  const [editForm, setEditForm] = useState({
    company: "",
    position: "",
    status: "Applied"
  });

  // Search and filter
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Fetch applications from backend
  const fetchApplications = async () => {
    try {
      setLoading(true);

      const response = await API.get("/applications");

      setApplications(response.data);
      setError("");
    } catch (err) {
      setError("Unable to fetch applications.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Load applications when page opens
  useEffect(() => {
    fetchApplications();
  }, []);

  // Handle Add form changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Add a new application
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      await API.post("/applications", formData);

      setSuccess("Application added successfully!");

      setFormData({
        company: "",
        position: "",
        location: "",
        status: "Applied",
        jobDescription: ""
      });

      await fetchApplications();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to add application."
      );

      console.error(err);
    }
  };

  // Start editing an application
  const handleEditClick = (app) => {
    setEditingId(app._id);

    setEditForm({
      company: app.company,
      position: app.position,
      status: app.status
    });

    setError("");
    setSuccess("");
  };

  // Handle Edit form changes
  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  // Update application
  const handleUpdate = async (id) => {
    setError("");
    setSuccess("");

    try {
      await API.put(`/applications/${id}`, editForm);

      setSuccess("Application updated successfully!");
      setEditingId(null);

      await fetchApplications();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update application."
      );

      console.error(err);
    }
  };

  // Delete application
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await API.delete(`/applications/${id}`);

      setSuccess("Application deleted successfully!");

      await fetchApplications();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete application."
      );

      console.error(err);
    }
  };

  // Dashboard statistics
  const stats = [
    {
      label: "Total Applications",
      value: applications.length
    },
    {
      label: "Applied",
      value: applications.filter(
        (app) => app.status === "Applied"
      ).length
    },
    {
      label: "Interviews",
      value: applications.filter(
        (app) => app.status === "Interview"
      ).length
    },
    {
      label: "Selected",
      value: applications.filter(
        (app) => app.status === "Selected"
      ).length
    }
  ];

  // Search and status filtering
  const filteredApplications = applications.filter((app) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      (app.company || "").toLowerCase().includes(search) ||
      (app.position || "").toLowerCase().includes(search) ||
      (app.location || "").toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" ||
      app.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="brand">
          JobTrack<span>.</span>
        </h2>

        <p className="sidebar-label">WORKSPACE</p>

        <div className="nav-item active">
          ▦ Dashboard
        </div>

        <div className="nav-item">
          ▤ Applications
        </div>

        <div className="sidebar-bottom">
          Your career, organized.
        </div>
      </aside>

      {/* Main Dashboard */}
      <main className="dashboard-main">

        {/* Header */}
        <header className="topbar">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h1>Dashboard</h1>
          </div>

          <span className="profile">JT</span>
        </header>

        {/* Welcome Section */}
        <section className="welcome">
          <div>
            <h2>Welcome to JobTrack 👋</h2>
            <p>
              Keep track of your job search and stay organized.
            </p>
          </div>
        </section>

        {/* Statistics */}
        <section className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <p>{stat.label}</p>
              <h2>{stat.value}</h2>
            </div>
          ))}
        </section>

        {/* Main Content */}
        <section className="content-grid">

          {/* Add Application Form */}
          <div className="panel add-panel">

            <div className="panel-heading">
              <h2>Add Application</h2>
              <p>Save a new job opportunity.</p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="job-form"
            >
              <label>Company Name</label>

              <input
                type="text"
                name="company"
                placeholder="e.g. Google"
                value={formData.company}
                onChange={handleChange}
                required
              />

              <label>Job Position</label>

              <input
                type="text"
                name="position"
                placeholder="e.g. Software Developer"
                value={formData.position}
                onChange={handleChange}
                required
              />

              <label>Location</label>

              <input
                type="text"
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
                rows="3"
                placeholder="Add some details..."
                value={formData.jobDescription}
                onChange={handleChange}
              />

              <button
                type="submit"
                className="primary-btn"
              >
                + Add Application
              </button>
            </form>

            {success && (
              <p className="success">{success}</p>
            )}

            {error && (
              <p className="error">{error}</p>
            )}

          </div>

          {/* Applications Table */}
          <div className="panel applications-panel">

            <div className="panel-heading">
              <h2>Recent Applications</h2>
              <p>Your saved job opportunities.</p>
            </div>

            {/* Search and Filter */}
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

            {/* Table Content */}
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
                                onClick={() => handleUpdate(app._id)}
                              >
                                Save
                              </button>

                              <button
                                onClick={() => setEditingId(null)}
                              >
                                Cancel
                              </button>
                            </td>
                          </>
                        ) : (
                          <>
                            <td>
                              <strong>{app.company}</strong>
                            </td>

                            <td>{app.position}</td>

                            <td>
                              <span
                                className={`status ${app.status.toLowerCase()}`}
                              >
                                {app.status}
                              </span>
                            </td>

                            <td>
                              <button
                                onClick={() => handleEditClick(app)}
                              >
                                Edit
                              </button>

                              <button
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

          </div>

        </section>
      </main>
    </div>
  );
}

export default App;



