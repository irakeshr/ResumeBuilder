import React, { useEffect, useState } from 'react';
import { getHistory, deleteHistory } from '../services/allAPI';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';


const History = () => {
  const getResumeHistory = async () => {
    const response = await getHistory();
    if (response.status >= 200 && response.status < 300) {
      setHistoryData(response.data);
    } else {
      Swal.fire({
        title: "Error",
        text: "Failed to fetch resume history.",
        icon: "error",
      });
    }
  };

  useEffect(() => {
    getResumeHistory();
  }, []);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      const response = await deleteHistory(id);
      if (response.status >= 200 && response.status < 300) {
        Swal.fire(
          'Deleted!',
          'Your resume has been deleted.',
          'success'
        );
        getResumeHistory(); // Refresh the list
      } else {
        Swal.fire(
          'Error!',
          'Failed to delete the resume.',
          'error'
        );
      }
    }
  };
  
  const [historyData, setHistoryData] = useState([]);
  const navigate = useNavigate();
    return (
        <div>
        <div class="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
<div class="layout-container flex h-full grow flex-col">
<div class="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-40 flex flex-1 justify-center py-5">
<div class="layout-content-container flex flex-col max-w-[1200px] flex-1">
            <main className="mt-8 flex-1">
  {/* PageHeading */}
  <div className="flex flex-wrap justify-between gap-4 p-4 items-center">
    <div className="flex min-w-72 flex-col gap-2">
      <p className="text-text-light dark:text-text-dark text-4xl font-black leading-tight tracking-[-0.033em]">
        Resume History
      </p>
      <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">
        Manage all your previously generated resumes.
      </p>
    </div>
  </div>
  {/* ToolBar */}
  <div className="flex flex-col sm:flex-row justify-between gap-4 p-4 mt-4">
    <div className="flex gap-2 items-center w-full sm:w-auto">
      <div className="relative w-full sm:max-w-xs">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
          search
        </span>
        <input
          className="w-full h-10 pl-10 pr-4 bg-white dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg text-sm focus:ring-primary focus:border-primary"
          placeholder="Search resumes..."
          type="text"
        />
      </div>
    </div>
    {/* Chips */}
    <div className="flex gap-3 overflow-x-auto pb-2">
      <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary px-4">
        <p className="text-sm font-medium leading-normal">All Time</p>
      </button>
      <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-black/20 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors px-4">
        <p className="text-text-light dark:text-text-dark text-sm font-medium leading-normal">Last 7 Days</p>
      </button>
      <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-black/20 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors px-4">
        <p className="text-text-light dark:text-text-dark text-sm font-medium leading-normal">This Month</p>
      </button>
    </div>
  </div>
  {/* Bento Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4 mt-4">
    {/* Create New Card */}
    <div className="group flex flex-col items-center justify-center gap-3 pb-3 border-2 border-dashed border-border-light dark:border-border-dark rounded-xl aspect-[3/4] cursor-pointer hover:border-primary dark:hover:border-primary hover:bg-primary/5 dark:hover:bg-primary/10 transition-all duration-300">
      <div className="flex items-center justify-center size-16 bg-primary/10 dark:bg-primary/20 rounded-full group-hover:bg-primary transition-all duration-300">
        <span
          className="material-symbols-outlined text-primary group-hover:text-white transition-all duration-300"
          style={{ fontSize: '32px' }}
        >
          add
        </span>
      </div>
      <p className="text-text-light dark:text-text-dark text-base font-medium leading-normal">
        Create New Resume
      </p>
    </div>

    {historyData.length > 0 ? (
      historyData.map((resume) => (
        <div
          key={resume.id}
          className="group flex flex-col gap-3 pb-3 bg-white dark:bg-black/20 rounded-xl overflow-hidden border border-border-light dark:border-border-dark hover:shadow-xl hover:shadow-primary/10 dark:hover:shadow-primary/20 hover:-translate-y-1 transition-all duration-300"
        >
          <div
            className="relative w-full bg-center bg-no-repeat aspect-[3/4] bg-cover"
            data-alt={`Resume preview for ${resume.personalDetails?.name || 'Untitled'}`}
            style={{ backgroundImage: `url("${resume.resumeImage}")` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="flex items-center justify-around">
                <button className="p-2 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white transition-colors">
                  <span className="material-symbols-outlined">visibility</span>
                </button>
                <button
                  className="p-2 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white transition-colors"
                  onClick={() => navigate('/home', { state: { formData: resume } })}
                >
                  <span className="material-symbols-outlined">edit</span>
                </button>
                <button className="p-2 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white transition-colors">
                  <span className="material-symbols-outlined">download</span>
                </button>
                <button
                  className="p-2 rounded-full bg-red-500/50 hover:bg-red-500/80 backdrop-blur-sm text-white transition-colors"
                  onClick={() => handleDelete(resume.id)}
                >
                  <span className="material-symbols-outlined">delete</span>
                </button>
              </div>
            </div>
          </div>
          <div className="px-4">
            <p className="text-text-light dark:text-text-dark text-base font-medium leading-normal truncate">
              {resume.personalDetails?.name || 'Untitled Resume'}
            </p>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">
              Created: {resume.date}
            </p>
          </div>
        </div>
      ))
    ) : (
      <p className="col-span-full text-center text-slate-500 dark:text-slate-400">
        No resumes in history. Create one now!
      </p>
    )}
  </div>
</main>
</div>
</div>
</div>
</div>
        </div>
    );
}

export default History;
