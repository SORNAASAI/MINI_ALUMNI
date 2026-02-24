
/*import React, { useState } from "react";
import "./CareerTimeline.css";

const CareerTimeline = () => {
  
  const profile = {
    name: "Arjun Kumar",
    degree: "B.Tech Computer Science",
    graduationYear: "2022",
    currentRole: "Software Engineer",
    company: "Google",
    location: "Bangalore, India",
  };

 
  const [timeline, setTimeline] = useState([
    {
      id: 1,
      title: "Graduated B.Tech CSE",
      organization: "ABC Engineering College",
      start: "2018",
      end: "2022",
      description: "Completed degree with distinction.",
    },
    {
      id: 2,
      title: "Intern – Frontend Developer",
      organization: "TCS",
      start: "Jan 2022",
      end: "Jun 2022",
      description: "Worked on React dashboard project.",
    },
    {
      id: 3,
      title: "Software Engineer",
      organization: "Google",
      start: "Aug 2022",
      end: "Present",
      description: "Building scalable web applications.",
    },
  ]);

  
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    organization: "",
    start: "",
    end: "",
    description: "",
  });

  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      // Update existing
      setTimeline(
        timeline.map((item) =>
          item.id === editingId ? { ...formData, id: editingId } : item
        )
      );
    } else {
      // Add new
      const newEntry = { ...formData, id: Date.now() };
      setTimeline([...timeline, newEntry]);
    }

    // Reset
    setFormData({
      title: "",
      organization: "",
      start: "",
      end: "",
      description: "",
    });
    setEditingId(null);
    setShowForm(false);
  };

 
  const handleEdit = (item) => {
    setFormData(item);
    setEditingId(item.id);
    setShowForm(true);
  };

 
  const handleDelete = (id) => {
    setTimeline(timeline.filter((item) => item.id !== id));
  };

  return (
    <div className="career-container">
      <h1 className="career-title">Career Timeline</h1>

     
      <div className="profile-card">
        <h2>{profile.name}</h2>
        <p>
          {profile.degree} • {profile.graduationYear}
        </p>
        <p>
          {profile.currentRole} at <strong>{profile.company}</strong>
        </p>
        <p>{profile.location}</p>
      </div>

      
      <button className="add-btn" onClick={() => setShowForm(!showForm)}>
        {showForm ? "Close Form" : "Add Career Entry"}
      </button>

      
      {showForm && (
        <form className="career-form" onSubmit={handleSubmit}>
          <input
            name="title"
            placeholder="Role / Achievement Title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <input
            name="organization"
            placeholder="Organization"
            value={formData.organization}
            onChange={handleChange}
            required
          />

          <input
            name="start"
            placeholder="Start Date"
            value={formData.start}
            onChange={handleChange}
            required
          />

          <input
            name="end"
            placeholder="End Date"
            value={formData.end}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <button type="submit" className="save-btn">
            {editingId ? "Update Entry" : "Save Entry"}
          </button>
        </form>
      )}

     
      <div className="timeline">
        {timeline.map((item) => (
          <div key={item.id} className="timeline-item">
            <div className="timeline-dot" />

            <div className="timeline-content">
              <h3>{item.title}</h3>
              <p className="org">{item.organization}</p>
              <p className="date">
                {item.start} – {item.end}
              </p>
              <p className="desc">{item.description}</p>

              <div className="timeline-actions">
                <button onClick={() => handleEdit(item)}>Edit</button>
                <button onClick={() => handleDelete(item.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CareerTimeline;*/
import React, { useState } from "react";
import "./CareerTimeline.css";

const CareerTimeline = () => {
  /* ---------- PROFILE STATIC DATA ---------- */
  const profile = {
    name: "Arjun Kumar",
    degree: "B.Tech Computer Science",
    graduationYear: "2022",
    location: "Bangalore, India",
  };

  /* ---------- TIMELINE STATE ---------- */
  const [timeline, setTimeline] = useState([
    {
      id: 1,
      title: "Graduated B.Tech CSE",
      organization: "ABC Engineering College",
      start: "2018",
      end: "2022",
      description: "Completed degree with distinction.",
    },
    {
      id: 2,
      title: "Intern – Frontend Developer",
      organization: "TCS",
      start: "Jan 2022",
      end: "Jun 2022",
      description: "Worked on React dashboard project.",
    },
    {
      id: 3,
      title: "Software Engineer",
      organization: "Google",
      start: "Aug 2022",
      end: "Present",
      description: "Building scalable web applications.",
    },
  ]);

  /* ---------- GET CURRENT JOB FROM TIMELINE ---------- */
  const currentJob =
    timeline.find((item) => item.end === "Present") ||
    timeline[timeline.length - 1];

  /* ---------- FORM STATE ---------- */
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    organization: "",
    start: "",
    end: "",
    description: "",
  });

  /* ---------- HANDLE INPUT ---------- */
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  /* ---------- ADD OR UPDATE ENTRY ---------- */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      // Update existing entry
      setTimeline(
        timeline.map((item) =>
          item.id === editingId ? { ...formData, id: editingId } : item
        )
      );
    } else {
      // Add new entry
      const newEntry = { ...formData, id: Date.now() };
      setTimeline([...timeline, newEntry]);
    }

    // Reset form
    setFormData({
      title: "",
      organization: "",
      start: "",
      end: "",
      description: "",
    });

    setEditingId(null);
    setShowForm(false);
  };

  /* ---------- EDIT ENTRY ---------- */
  const handleEdit = (item) => {
    setFormData(item);
    setEditingId(item.id);
    setShowForm(true);
  };

  /* ---------- DELETE ENTRY ---------- */
  const handleDelete = (id) => {
    setTimeline(timeline.filter((item) => item.id !== id));
  };

  return (
    <div className="career-container">
      <h1 className="career-title">Career Timeline</h1>

      {/* ---------- PROFILE CARD (AUTO CURRENT JOB) ---------- */}
      <div className="profile-card">
        <h2>{profile.name}</h2>

        <p>
          {profile.degree} • {profile.graduationYear}
        </p>

        {currentJob && (
          <p>
            {currentJob.title} at <strong>{currentJob.organization}</strong>
          </p>
        )}

        <p>{profile.location}</p>
      </div>

      {/* ---------- ADD BUTTON ---------- */}
      <button className="add-btn" onClick={() => setShowForm(!showForm)}>
        {showForm ? "Close Form" : "Add Career Entry"}
      </button>

      {/* ---------- FORM ---------- */}
      {showForm && (
        <form className="career-form" onSubmit={handleSubmit}>
          <input
            name="title"
            placeholder="Role / Achievement Title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <input
            name="organization"
            placeholder="Organization"
            value={formData.organization}
            onChange={handleChange}
            required
          />

          <input
            name="start"
            placeholder="Start Date"
            value={formData.start}
            onChange={handleChange}
            required
          />

          <input
            name="end"
            placeholder="End Date or Present"
            value={formData.end}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <button type="submit" className="save-btn">
            {editingId ? "Update Entry" : "Save Entry"}
          </button>
        </form>
      )}

      {/* ---------- TIMELINE ---------- */}
      <div className="timeline">
        {timeline.map((item) => (
          <div key={item.id} className="timeline-item">
            <div className="timeline-dot" />

            <div className="timeline-content">
              <h3>{item.title}</h3>
              <p className="org">{item.organization}</p>
              <p className="date">
                {item.start} – {item.end}
              </p>
              <p className="desc">{item.description}</p>

              <div className="timeline-actions">
                <button onClick={() => handleEdit(item)}>Edit</button>
                <button onClick={() => handleDelete(item.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CareerTimeline;

