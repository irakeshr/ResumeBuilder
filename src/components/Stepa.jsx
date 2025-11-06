import React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Swal from "sweetalert2";
import { ImCross } from "react-icons/im";
import { addToResume } from "../services/allAPI";

const steps = [
  "Basic information",
  "Contact Details",
  "Education Details",
  "Work Experience ",
  "Skill And Certifications",
  "Preview & Submit",
];

// Added this as it was undefined
const suggestions = ["React", "JavaScript", "Node.js", "CSS", "MUI"];

const Stepa = ({ setFormData, formData, setDisplay }) => {
  // console.log(formData);

  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  // Added this state for the skill input
  const [inputSkill, setInputSkill] = React.useState("");

  const {
    personalDetails,
    contactDetails,
    education,
    professionalDetails,
    skills,
    summary,
  } = formData;

  // console.log(summary);
  const isStepOptional = (step) => {
    return step === 1; // Example: Step 1 (Contact Details) is optional
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const myFormHandle = (step) => {
    switch (step) {
      case 0:
        return (
          <Stack spacing={2} className="m-5">
            <Typography variant="h6">Basic Information</Typography>
            <TextField
              label="Name"
              value={personalDetails.name} // Use value for controlled components
              onChange={(e) => {
                setFormData({
                  ...formData,
                  personalDetails: {
                    ...formData.personalDetails,
                    name: e.target.value,
                  },
                });
              }}
              variant="outlined"
              fullWidth
            />
            <TextField
              label="Job Title"
              value={personalDetails.title} // Use value
              onChange={(e) => {
                setFormData({
                  ...formData,
                  personalDetails: {
                    ...formData.personalDetails,
                    title: e.target.value,
                  },
                });
              }}
              variant="outlined"
              fullWidth
            />
            <TextField
              label="Location"
              value={personalDetails.location} // Use value
              onChange={(e) => {
                setFormData({
                  ...formData,
                  personalDetails: {
                    ...formData.personalDetails,
                    location: e.target.value,
                  },
                });
              }}
              variant="outlined"
              fullWidth
            />
          </Stack>
        );
      case 1:
        return (
          <Stack spacing={2} className="m-5">
            <Typography variant="h6">Contact Details</Typography>
            <TextField
              label="Email"
              value={contactDetails.email} // Use value
              onChange={(e) => {
                setFormData({
                  ...formData,
                  contactDetails: {
                    ...formData.contactDetails,
                    email: e.target.value,
                  },
                });
              }}
              variant="outlined"
              fullWidth
              type="email"
            />
            <TextField
              label="Phone Number"
              value={contactDetails.phoneNumber} // Use value
              onChange={(e) => {
                setFormData({
                  ...formData,
                  contactDetails: {
                    ...formData.contactDetails,
                    phoneNumber: e.target.value, // Fixed casing
                  },
                });
              }}
              variant="filled"
              fullWidth
              type="tel"
            />
            <TextField
              label="GitHub Link"
              value={contactDetails.gitHub} // Use value
              onChange={(e) => {
                setFormData({
                  ...formData,
                  contactDetails: {
                    ...formData.contactDetails,
                    gitHub: e.target.value,
                  },
                });
              }}
              variant="outlined"
              fullWidth
            />
            <TextField
              label="LinkedIn Profile"
              value={contactDetails.linkedIn} // Use value
              onChange={(e) => {
                setFormData({
                  ...formData,
                  contactDetails: {
                    ...formData.contactDetails,
                    linkedIn: e.target.value, // Fixed casing
                  },
                });
              }}
              variant="outlined"
              fullWidth
            />
            <TextField
              label="Portfolio Website"
              value={contactDetails.portfolio} // Use value
              onChange={(e) => {
                setFormData({
                  ...formData,
                  contactDetails: {
                    ...formData.contactDetails,
                    portfolio: e.target.value, // Fixed casing
                  },
                });
              }}
              variant="outlined"
              fullWidth
            />
          </Stack>
        );
      case 2:
        return (
          <Stack spacing={2} className="m-5">
            <Typography variant="h6">Education Details</Typography>
            <TextField
              label="Degree"
              value={education.course} // Use value
              onChange={(e) => {
                setFormData({
                  ...formData,
                  education: { ...formData.education, course: e.target.value },
                });
              }}
              variant="outlined"
              fullWidth
            />
            <TextField
              label="University"
              value={education.university} // Use value
              onChange={(e) => {
                setFormData({
                  ...formData,
                  education: {
                    ...formData.education,
                    university: e.target.value,
                  },
                });
              }}
              variant="outlined"
              fullWidth
            />
            <TextField
              label="Graduation Year"
              value={education.year} // Use value
              onChange={(e) => {
                setFormData({
                  ...formData,
                  education: { ...formData.education, year: e.target.value },
                });
              }}
              variant="outlined"
              fullWidth
            />
            <TextField
              label="GPA"
              value={education.GPA} // Use value
              onChange={(e) => {
                setFormData({
                  ...formData,
                  education: { ...formData.education, GPA: e.target.value },
                });
              }}
              variant="outlined"
              fullWidth
            />
          </Stack>
        );
      case 3:
        return (
          <Stack spacing={2} className="m-5">
            <Typography variant="h6">Work Experience</Typography>
            <TextField
              label="Job Title"
              value={professionalDetails.jobTitle} // Use value
              onChange={(e) => {
                setFormData({
                  ...formData,
                  professionalDetails: {
                    ...formData.professionalDetails,
                    jobTitle: e.target.value,
                  },
                });
              }}
              variant="outlined"
              fullWidth
            />
            <TextField
              label="Company"
              value={professionalDetails.company} // Use value
              onChange={(e) => {
                setFormData({
                  ...formData,
                  professionalDetails: {
                    ...formData.professionalDetails,
                    company: e.target.value,
                  },
                });
              }}
              variant="outlined"
              fullWidth
            />
            <TextField
              label="Duration"
              value={professionalDetails.duration} // Use value
              onChange={(e) => {
                setFormData({
                  ...formData,
                  professionalDetails: {
                    ...formData.professionalDetails,
                    duration: e.target.value, // Fixed casing
                  },
                });
              }}
              variant="outlined"
              fullWidth
            />
            <TextField
              label="Responsibilities"
              value={professionalDetails.responsibilities} // Use value
              onChange={(e) => {
                setFormData({
                  ...formData,
                  professionalDetails: {
                    ...formData.professionalDetails,
                    responsibilities: e.target.value, // Fixed casing
                  },
                });
              }}
              variant="outlined"
              fullWidth
              multiline
              rows={4}
            />
          </Stack>
        );
      case 4:
        return (
          <Box className="m-5">
            {" "}
            {/* Added margin for consistency */}
            <h3>Skills</h3>
            <Stack spacing={2}>
              {" "}
              {/* Added spacing */}
              <TextField
                label="Add Skills"
                variant="standard"
                value={inputSkill} // Use value for controlled input
                onChange={(e) => setInputSkill(e.target.value)}
              />
              <Button
                variant="contained"
                onClick={() => {
                  if (inputSkill) {
                    addSkill(inputSkill);
                    setInputSkill(""); // Clear input after adding
                  }
                }}
              >
                Add Skill
              </Button>
              <div className="mt-4">
                <p>Suggestion: </p>
                <div>
                  {suggestions.map((item, index) => (
                    <Button
                      key={index} // Add key for list items
                      variant="outlined"
                      className="m-2"
                      onClick={() => addSkill(item)}
                    >
                      {item}
                    </Button>
                  ))}
                </div>
              </div>
              <div className="mt-4">
                <p>Added Skills</p>
                {skills.map((item, index) => (
                  <Button
                    key={index} // Add key for list items
                    variant="contained"
                    className="m-2"
                    endIcon={
                      // Use endIcon for the 'x'
                      <ImCross
                        onClick={(e) => {
                          e.stopPropagation(); // Prevent button click
                          removeSkills(item);
                        }}
                        style={{ cursor: "pointer" }}
                      />
                    }
                  >
                    {item}
                    {/* Removed the span, logic moved to endIcon */}
                  </Button>
                ))}
              </div>
            </Stack>
          </Box>
        );

      case 5:
        return (
          <Stack spacing={2} className="m-5">
            <Typography variant="h6">Professional Summary</Typography>
            <TextField
              label="Professional Summary"
              variant="outlined"
              fullWidth
              onChange={(e) => {
                setFormData({ ...formData, summary: e.target.value });
              }}
              multiline
              rows={6}
              value={
                summary
                  ? summary
                  : "Highly motivated and results-oriented professional with X years of experience in [Your Industry]. Proven ability to [Key Skill 1] and [Key Skill 2]. Seeking to leverage expertise in [Specific Area] to contribute to [Company/Team Goal]."
              }
            />
          </Stack>
        );
      default:
        return "Unknown step";
    }
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
    setSkipped(new Set());
    // You might want to reset formData here as well
    // setFormData(initialFormData);
  };

  const addSkill = (skill) => {
    if (skills.includes(skill)) {
      Swal.fire({
        title: "Warning", // Changed title
        text: "Skill already exists.", // Simplified text
        icon: "warning",
      });
    } else {
      setFormData((data) => ({ ...data, skills: [...data.skills, skill] }));
    }
  };

  const removeSkills = (skill) => {
    setFormData((data) => ({
      ...data,
      skills: data.skills.filter((item) => item !== skill), // Use !==
    }));
  };

  const handleAddResume = async () => {
    try {
      const response = await addToResume(formData);
 if (response.status >= 200 && response.status < 300){
setDisplay(false);

      Swal.fire({
        title: "Submitted!", // Changed title
        text: "Successfully Added", // Simplified text
        icon: "success",
        confirmButtonText: "Okay",
      });
 }

      
      // Optionally reset form
      // handleReset();
    } catch (err) {
      console.error("Submission error:", err);
      Swal.fire({
        title: "Error",
        text: "There was a problem submitting your resume.", // Added error text
        icon: "error",
        confirmButtonText: "Okay",
      });
    }
  };

  // This is a placeholder. You need to import your actual API function.
  const addResumeAPI = (data) => {
    console.log("Mock API call with data:", data);
    return Promise.resolve({ status: 200, data: "Success" });
  };

  return (
    <div>
      <Box sx={{ width: "100%" }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => {
            const stepProps = {};
            const labelProps = {};
            if (isStepOptional(index)) {
              labelProps.optional = (
                <Typography variant="caption">Optional</Typography>
              );
            }
            if (isStepSkipped(index)) {
              stepProps.completed = false;
            }
            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you&apos;re finished
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
              <Box sx={{ flex: "1 1 auto" }} />
              <Button onClick={handleReset}>Reset</Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            {/* This Typography showing "Step X" is redundant 
              if you have the content title (e.g., "Basic Information")
              inside myFormHandle. You can keep it or remove it.
            */}
            {/* <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography> */}

            <Box sx={{ mt: 2, mb: 1 }}>
              {" "}
              {/* Added wrapper for content */}
              {myFormHandle(activeStep)}
            </Box>

            <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>
              <Box sx={{ flex: "1 1 auto" }} />
              {isStepOptional(activeStep) && (
                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                  Skip
                </Button>
              )}

              <Button
                onClick={
                  activeStep === steps.length - 1 ? handleAddResume : handleNext
                }
              >
                {activeStep === steps.length - 1 ? "Finish" : "Next"}
              </Button>
            </Box>
          </React.Fragment>
        )}
      </Box>
    </div>
  );
};

export default Stepa;
