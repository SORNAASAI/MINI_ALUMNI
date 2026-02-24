import React, { useState } from "react";
import {
  Avatar,
  Card,
  CardContent,
  Typography,
  Chip,
  LinearProgress,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider
} from "@mui/material";

import VerifiedIcon from "@mui/icons-material/Verified";
import EditIcon from "@mui/icons-material/Edit";
import DownloadIcon from "@mui/icons-material/Download";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import "./Profile.css";

const Profile = () => {

  const [open, setOpen] = useState(false);

  const [profile, setProfile] = useState({
    name: "Arun Kumar",
    role: "Senior Software Engineer",
    email: "arun@email.com",
    phone: "+91 9876543210",
    batch:"2021",
    about:
      "Passionate full-stack developer with 4+ years of experience building scalable applications."
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setOpen(false);
  };

  return (
    <div className="profile-container">

      {/* COVER */}
      <div className="cover-section">
        <div className="cover-overlay">

          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <Avatar className="profile-avatar">
              {profile.name.charAt(0)}
            </Avatar>

            <div>
              <h2>{profile.name}</h2>
              <p>{profile.role}</p>

              <div className="verified-badge">
                <VerifiedIcon style={{ fontSize: 16 }} />
                Verified Alumni
              </div>
            </div>
          </div>

          <Button
            variant="contained"
            startIcon={<EditIcon />}
            className="edit-btn"
            onClick={() => setOpen(true)}
          >
            Edit Profile
          </Button>

        </div>
      </div>

      {/* DASHBOARD */}
      <div className="profile-dashboard">

        {/* LEFT SIDEBAR */}
        <div className="profile-sidebar">

          <Card className="profile-card">
            <CardContent>
              <Typography className="section-title">Contact</Typography>

              <div className="contact-item">
                <EmailIcon fontSize="small" />
                {profile.email}
              </div>

              <div className="contact-item">
                <PhoneIcon fontSize="small" />
                {profile.phone}
              </div>

              <div className="contact-item">
                <LinkedInIcon fontSize="small" />
                linkedin.com/in/arun
              </div>
            </CardContent>
          </Card>

          <div className="alumni-id-card">
            <h4>Alumni ID</h4>
            <p><strong>Batch:</strong> 2021</p>
            <p><strong>Department:</strong> CSE</p>
            <p><strong>ID:</strong> ALM-2021-045</p>

            <Button
              fullWidth
              variant="contained"
              startIcon={<DownloadIcon />}
              className="download-btn"
            >
              Download ID
            </Button>
          </div>

        </div>

        {/* RIGHT CONTENT */}
        <div className="profile-content">

          <Card className="profile-card">
            <CardContent>
              <Typography className="section-title">About</Typography>
              <Typography>{profile.about}</Typography>
            </CardContent>
          </Card>

        </div>
      </div>

      {/* ================= EDIT MODAL ================= */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Profile</DialogTitle>

        <DialogContent>

          <TextField
            fullWidth
            margin="normal"
            label="Full Name"
            name="name"
            value={profile.name}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            margin="normal"
            label="Role"
            name="role"
            value={profile.role}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            margin="normal"
            label="Email"
            name="email"
            value={profile.email}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            margin="normal"
            label="Phone"
            name="phone"
            value={profile.phone}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            multiline
            rows={4}
            margin="normal"
            label="About"
            name="about"
            value={profile.about}
            onChange={handleChange}
          />

        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

    </div>
  );
};

export default Profile;
