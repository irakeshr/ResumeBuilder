import React from "react";
import Stepa from "./Stepa";
import Preview from "./preview";
import Stack from "@mui/material/Stack";
import { useState } from "react";

const Form = () => {
  const [display, setDisplay] = useState(true);
  const [formData, setFormData] = useState({
    personalDetails: {
      name: "",
      title: "",
      location: "",
    },
    contactDetails: {
      email: "",
      PhoneNumber: "",
      gitHub: "",
      Linkedin: "",
      Portfolio: "",
    },
    education: {
      course: "",
      university: "",
      GPA: "",
      year: "",
    },
    professionalDetails: {
      jobTitle: "",
      company: "",
      Duration: "",
      Responsibilities: "",
    },
    skills: [],
    summary: "",
  });
  return (
    <div className="h-[100vh] w-100 m-5">
      <Stack direction="row" spacing={1} justifyContent={display ? "flex-start" : "center"}>
        <div className={`m-[30px] ${display ? 'w-1/2' : 'w-auto'}`}>
          {display ? (
            <Stepa
              setFormData={setFormData}
              setDisplay={setDisplay}
              formData={formData}
            />
          ) : null} 
        </div>
        <div>
          <Preview formData={formData} display={display} />
        </div>
      </Stack>
    </div>
  );
};

export default Form;
