import React, { useState } from "react";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import html2canvas from "html2canvas";
import Edit from "./Edit";
import jsPDF from "jspdf";
import { addToHistory } from "../services/allAPI";
import { Link } from "react-router-dom";
 

const Preview = ({ formData,display }) => {
  /* -------------------------------------------------
   * Safe destructuring with fall-backs
   * ------------------------------------------------- */
const [resumeId,setResumeId]=useState()
const [diplayButtons,setDisplayButtons]=useState(true)

  const onHandleClick = async ()=>{
    setDisplayButtons(false)
      const paper =document.querySelector("#myCanvas");
      const canvas = await html2canvas(paper);
      const imageData=canvas.toDataURL("image/png");
      const pdf = new jsPDF("p","mm","a4");
      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imageData,"PNG",0,0,imgWidth,imgHeight);
      pdf.save("resume.pdf");


      const date = new Date();
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      const formattedDate = date.toLocaleDateString('en-US', options);
      const response = await addToHistory({...formData, date: formattedDate, resumeImage: imageData});

       setResumeId( response.data.id );

  }
  const {
    personalDetails = {},
    contactDetails = {},
    education = {},
    professionalDetails = {},
    skills = [],
    summary = "",
  } = formData || {};

  /* -------------------------------------------------
   * Tiny helpers to avoid “Cannot read property … of undefined”
   * ------------------------------------------------- */
  const mail = contactDetails.email?.trim() || "youremail@example.com";
  const phone = contactDetails.phone?.trim() || "+0000000000";
  const linkedIn = contactDetails.linkedIn?.trim();
  const gitHub = contactDetails.gitHub?.trim();

  return (
    <div>
      {display?null:(<div
        style={{
          textAlign: "center",
          marginBottom: "20px",
          display: "flex",
          justifyContent: "center",
          gap: "10px",
        }}
      >
     {diplayButtons?null: (<>  <Link to={"/history"}>
        <Button color="success" variant="contained">
          History
        </Button>
        </Link>
       
       <Edit resumeId={resumeId}/></>)}
        <Button color="error" variant="contained" onClick={()=>onHandleClick()}>
          Download
        </Button>
      </div>)}
      

      <Paper
        elevation={3}
        sx={{
          width: "100%",
          maxWidth: 800,
          mx: "auto",
          p: 3,
          minHeight: "100vh",
        }}
        id="myCanvas"
      >
        {/* ---------- HEADER ---------- */}
        <header
          style={{ textAlign: "center", fontFamily: "Arial, sans-serif" }}
        >
          <h1 style={{ marginBottom: 8 }}>
            {personalDetails.name || "Your Name"}
          </h1>

          <p style={{ color: "#555", fontSize: "0.9em", margin: 0 }}>
            {mail} | {phone}
          </p>

          {(linkedIn || gitHub) && (
            <p
              style={{ color: "#555", fontSize: "0.9em", margin: "4px 0 0 0" }}
            >
              {linkedIn && (
                <>
                  <a href={linkedIn} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </>
              )}
              {linkedIn && gitHub && " | "}
              {gitHub && (
                <>
                  <a href={gitHub} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </>
              )}
            </p>
          )}
        </header>

        <hr style={{ margin: "20px 0", borderColor: "#eee" }} />

        {/* ---------- SUMMARY ---------- */}
        <section>
          <h2 style={{ fontSize: "1.2em", marginBottom: 8 }}>Summary</h2>
          <p style={{ fontSize: "0.9em" }}>
            {summary ||
              `Highly motivated and results-oriented professional with X years of
               experience in [Your Industry]. Proven ability to [Key Skill 1] and
               [Key Skill 2]. Seeking to leverage expertise in [Specific Area] to
               contribute to [Company/Team Goal].`}
          </p>
        </section>

        <hr style={{ margin: "20px 0", borderColor: "#eee" }} />

        {/* ---------- EXPERIENCE ---------- */}
        <section>
          <h2 style={{ fontSize: "1.2em", marginBottom: 8 }}>Experience</h2>
          <h3 style={{ fontSize: "1.1em", marginBottom: 4 }}>
            {professionalDetails.jobTitle || "Job Title"} |{" "}
            {professionalDetails.company || "Company"} |{" "}
            {professionalDetails.duration || "Duration"}
          </h3>
          <ul style={{ marginLeft: 20, fontSize: "0.9em" }}>
            {(professionalDetails.responsibilities || "")
              .split("\n")
              .filter(Boolean)
              .map((r, i) => (
                <li key={i}>{r}</li>
              ))}
          </ul>
        </section>

        <hr style={{ margin: "20px 0", borderColor: "#eee" }} />

        {/* ---------- EDUCATION ---------- */}
        <section>
          <h2 style={{ fontSize: "1.2em", marginBottom: 8 }}>Education</h2>
          <h3 style={{ fontSize: "1.1em", marginBottom: 4 }}>
            {education.course || "Course"} |{" "}
            {education.university || "University"} | {education.year || "Year"}
          </h3>
          {education.gpa && (
            <p style={{ fontSize: "0.9em" }}>GPA: {education.gpa}</p>
          )}
        </section>

        <hr style={{ margin: "20px 0", borderColor: "#eee" }} />

        {/* ---------- SKILLS ---------- */}
        <section>
          <h2 style={{ fontSize: "1.2em", marginBottom: 8 }}>Skills</h2>
          {skills.length ? (
            <ul style={{ marginLeft: 20, fontSize: "0.9em" }}>
              {skills.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          ) : (
            <p style={{ fontSize: "0.9em" }}>
              <strong>Programming Languages:</strong> JavaScript, Python, Java,
              C++
              <br />
              <strong>Web Technologies:</strong> React, Node.js, Express, HTML5,
              CSS3, RESTful APIs
              <br />
              <strong>Databases:</strong> MongoDB, PostgreSQL, MySQL
              <br />
              <strong>Tools & Platforms:</strong> Git, Docker, AWS, Jira
              <br />
              <strong>Methodologies:</strong> Agile, Scrum
            </p>
          )}
        </section>

        <hr style={{ margin: "20px 0", borderColor: "#eee" }} />

        {/* ---------- CERTIFICATIONS ---------- */}
        <section>
          <h2 style={{ fontSize: "1.2em", marginBottom: 8 }}>Certifications</h2>
          <ul style={{ marginLeft: 20, fontSize: "0.9em" }}>
            <li>AWS Certified Solutions Architect – Associate</li>
            <li>Certified ScrumMaster (CSM)</li>
          </ul>
        </section>
      </Paper>
    </div>
  );
};

export default Preview;
