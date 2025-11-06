import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { getAHistoryAPI } from '../services/allAPI';
import TextField from '@mui/material/TextField';
import { FaEdit } from "react-icons/fa";



const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  maxHeight:'80vh',
 overflowY: 'auto'
  
};

function Edit({ resumeId }) {
  
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [resumeData, setResumeData] = React.useState({
    personalDetails: {},
    contactDetails: {},
    education: {},
    professionalDetails: {},
    skills: [],
    summary: "",
  });

  const fetchResumeData = async () => {
    if (resumeId) {
      try {
        const response = await getAHistoryAPI(resumeId);
        if (response.status === 200) {
          setResumeData(response.data);
        } else {
          console.error("Failed to fetch resume data:", response.statusText);
        }
      } catch (error) {
        console.error("Error fetching resume data:", error);
      }
    }
  };

  React.useEffect(() => {
    if (open) { // Fetch data only when modal is opened
      fetchResumeData();
    }
  }, [open, resumeId]);

 const handleChange = (section, field, value) => {
    setResumeData(prevData => ({
      ...prevData,
      [section]: {
        ...prevData[section],
        [field]: value
      }
    }));
    console.log(resumeData);
  };




  const handleSkillChange = (e) => {
    // This is a simplified approach. For adding/removing skills,
    // you'd typically have separate input and buttons as in Stepa.jsx
    // For now, we'll just update the skills array as a comma-separated string.
    setResumeData(prevData => ({
      ...prevData,
      skills: e.target.value.split(',').map(skill => skill.trim())
    }));
  };

  return (
    <>
      <div> 
            <button className='btn btn-light' onClick={handleOpen}> <FaEdit /></button>
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={style} component="form">
            <Typography variant="h6" component="h2" width={"100%"} mb={2}>
              Edit Resume
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Typography variant="subtitle1">Personal Details</Typography>
              <TextField label="Full Name" variant="standard" fullWidth
                value={resumeData.personalDetails.name || ''}
                onChange={(e) => handleChange('personalDetails', 'name', e.target.value)} />
              <TextField label="Job Title" variant="standard" fullWidth
                value={resumeData.personalDetails.title || ''}
                onChange={(e) => handleChange('personalDetails', 'title', e.target.value)} />
              <TextField label="Location" variant="standard" fullWidth
                value={resumeData.personalDetails.location || ''}
                onChange={(e) => handleChange('personalDetails', 'location', e.target.value)} />

              <Typography variant="subtitle1" mt={2}>Contact Details</Typography>
              <TextField label="Email" variant="standard" fullWidth
                value={resumeData.contactDetails.email || ''}
                onChange={(e) => handleChange('contactDetails', 'email', e.target.value)} />
              <TextField label="Phone Number" variant="standard" fullWidth
                value={resumeData.contactDetails.phoneNumber || ''}
                onChange={(e) => handleChange('contactDetails', 'phoneNumber', e.target.value)} />
              <TextField label="GitHub Profile Link" variant="standard" fullWidth
                value={resumeData.contactDetails.gitHub || ''}
                onChange={(e) => handleChange('contactDetails', 'gitHub', e.target.value)} />
              <TextField label="Linkedin Profile Link" variant="standard" fullWidth
                value={resumeData.contactDetails.linkedIn || ''}
                onChange={(e) => handleChange('contactDetails', 'linkedIn', e.target.value)} />
              <TextField label="Portfolio Link" variant="standard" fullWidth
                value={resumeData.contactDetails.portfolio || ''}
                onChange={(e) => handleChange('contactDetails', 'portfolio', e.target.value)} />

              <Typography variant="subtitle1" mt={2}>Education</Typography>
              <TextField label="Course Name" variant="standard" fullWidth
                value={resumeData.education.course || ''}
                onChange={(e) => handleChange('education', 'course', e.target.value)} />
              <TextField label="University" variant="standard" fullWidth
                value={resumeData.education.university || ''}
                onChange={(e) => handleChange('education', 'university', e.target.value)} />
              <TextField label="Year of PassOut" variant="standard" fullWidth
                value={resumeData.education.year || ''}
                onChange={(e) => handleChange('education', 'year', e.target.value)} />
              <TextField label="GPA" variant="standard" fullWidth
                value={resumeData.education.GPA || ''}
                onChange={(e) => handleChange('education', 'GPA', e.target.value)} />

              <Typography variant="subtitle1" mt={2}>Work Experience</Typography>
              <TextField label="Job Title" variant="standard" fullWidth
                value={resumeData.professionalDetails.jobTitle || ''}
                onChange={(e) => handleChange('professionalDetails', 'jobTitle', e.target.value)} />
              <TextField label="Company Name" variant="standard" fullWidth
                value={resumeData.professionalDetails.company || ''}
                onChange={(e) => handleChange('professionalDetails', 'company', e.target.value)} />
              <TextField label="Duration" variant="standard" fullWidth
                value={resumeData.professionalDetails.duration || ''}
                onChange={(e) => handleChange('professionalDetails', 'duration', e.target.value)} />
              <TextField label="Responsibilities" variant="standard" fullWidth multiline rows={4}
                value={resumeData.professionalDetails.responsibilities || ''}
                onChange={(e) => handleChange('professionalDetails', 'responsibilities', e.target.value)} />

              <Typography variant="subtitle1" mt={2}>Skills</Typography>
              <TextField label="Skills (comma separated)" variant="standard" fullWidth
                value={resumeData.skills.join(', ') || ''}
                onChange={handleSkillChange} />

              <Typography variant="subtitle1" mt={2}>Summary</Typography>
              <TextField label="Professional Summary" variant="standard" fullWidth multiline rows={6}
                value={resumeData.summary || ''}
                onChange={(e) => setResumeData(prevData => ({ ...prevData, summary: e.target.value }))} />

              <Button variant="contained" sx={{ mt: 3 }} onClick={handleClose}>Save Changes</Button>
            </Box>
          </Box>
        </Modal>
      </div>
    </>
  )
}
export default Edit