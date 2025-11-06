import React from 'react';
import { Link } from 'react-router-dom';
import Stack from '@mui/material/Stack';
import DescriptionIcon from '@mui/icons-material/Description';
import Paper from '@mui/material/Paper';
import DownloadIcon from '@mui/icons-material/Download';

const ResumeGeneratorPage = () => {
  return (
    <div> 
   <Stack direction={"row"} gap={5} alignItems={"center"} justifyContent={"center"}  className='h-[80vh] w-100'>
    <Link to={"/form"} className='w-1/3'>

      <Paper className='text-center h-[200px] p-4 transform-3d duration-300 ease-in-out hover:scale-110 '>
     <DescriptionIcon sx={{fontSize:"50px" , color:"orange"}}></DescriptionIcon>

    <h1 className='font-bold text-3xl '>Add Your information</h1>
    <p className='text-gray-400'>Add pre-writen Examples to each Section</p>
    <h1 className='text-2xl font-bold'>Step 1</h1>
    </Paper>
     </Link>
  
    <Paper className='w-1/3 text-center p-4 h-[200px]'> 
    <DownloadIcon sx={{fontSize:"50px", color:"green"}}></DownloadIcon>

    <h1 className='font-bold text-3xl '>Download Your Resume</h1>
    <p className='text-gray-400'>Download and Start Applying</p>
    <h1 className='text-2xl font-bold'>Step 2</h1>
    
    </Paper>
    

   </Stack>
      

    </div>
  );
}

export default ResumeGeneratorPage;
