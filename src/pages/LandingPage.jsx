 import React from 'react';
 import bg from "../assets/bg4.png"
 import bg2 from "../assets/bg2.png"
 import { Link } from 'react-router-dom';
 
  
 const LandingPage = () => {
    return (
        <div>

            <main className="flex-grow">
  {/* Hero Section */}
  <section className="relative py-20 sm:py-24 md:py-32" style={{backgroundImage:`url(${bg})`, backgroundSize: 'cover', backgroundPosition:'center', backgroundAttachment:"fixed"}}>
 
    <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold tracking-tight text-text-headings dark:text-dark-text-headings">
          Build a job-winning resume in minutes
        </h1>
        <p className="mt-6 text-lg text-black sm:text-xl    font-medium">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur ut culpa alias, sit sequi dolore nisi ipsa tenetur soluta ullam distinctio dolorem delectus illum nesciunt facere. Rem debitis incidunt cum?
         </p>
      </div>
      <div className="mt-10 flex justify-center">
        <Link to="/resume-generator">
        <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-primary text-white text-base font-bold leading-normal tracking-wide shadow-lg hover:bg-primary/90 transition-transform hover:scale-105">
          <span className="truncate">Create My Resume</span>
        </button>
        </Link>
        
     
        
      </div>
    </div>
  </section>
   
  <section className="py-16 sm:py-20 bg-slate-50 dark:bg-slate-900/50" id="features" style={{backgroundImage:`url(${bg2})` ,backgroundPosition:"center", backgroundSize:"cover" ,backgroundAttachment:"fixed"}}>
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-text-headings dark:text-dark-text-headings">
          Everything you need to land the interview
        </h2>
        <p className="mt-4 text-base sm:text-lg text-text-body dark:text-dark-text-body">
          From AI-powered content suggestions to professional templates, we've got you covered every step of the way.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark p-6 shadow-sm transition-shadow hover:shadow-md">
          <span className="material-symbols-outlined text-secondary text-3xl">auto_awesome</span>
          <div className="flex flex-col gap-1">
            <h3 className="text-lg font-bold leading-tight text-text-headings dark:text-dark-text-headings">
              AI Content Generation
            </h3>
            <p className="text-sm font-normal leading-normal text-text-body dark:text-dark-text-body">
              Let our AI write compelling bullet points and summaries for you.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark p-6 shadow-sm transition-shadow hover:shadow-md">
          <span className="material-symbols-outlined text-secondary text-3xl">layers</span>
          <div className="flex flex-col gap-1">
            <h3 className="text-lg font-bold leading-tight text-text-headings dark:text-dark-text-headings">
              Smart Templates
            </h3>
            <p className="text-sm font-normal leading-normal text-text-body dark:text-dark-text-body">
              Choose from a library of professionally designed and ATS-friendly templates.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark p-6 shadow-sm transition-shadow hover:shadow-md">
          <span className="material-symbols-outlined text-secondary text-3xl">download</span>
          <div className="flex flex-col gap-1">
            <h3 className="text-lg font-bold leading-tight text-text-headings dark:text-dark-text-headings">
              Instant Downloads
            </h3>
            <p className="text-sm font-normal leading-normal text-text-body dark:text-dark-text-body">
              Get your resume in PDF format instantly, ready to be sent to employers.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark p-6 shadow-sm transition-shadow hover:shadow-md">
          <span className="material-symbols-outlined text-secondary text-3xl">tune</span>
          <div className="flex flex-col gap-1">
            <h3 className="text-lg font-bold leading-tight text-text-headings dark:text-dark-text-headings">
              Customization Tools
            </h3>
            <p className="text-sm font-normal leading-normal text-text-body dark:text-dark-text-body">
              Easily change colors, fonts, and layouts to match your personal brand.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Testimonials Section */}
  <section className="py-16 sm:py-20" id="testimonials">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-text-headings dark:text-dark-text-headings">
          Trusted by professionals worldwide
        </h2>
      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="flex flex-col items-center text-center p-6 rounded-lg bg-slate-50 dark:bg-slate-900/50">
          <img
            className="w-20 h-20 rounded-full object-cover"
            data-alt="Portrait of Jane Doe"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQI2WOkbsRM7_kj9CaFaIuCLEVP2xOjPcvHlCyHzvpN-y-643DcB9JcSuaHD7nSfjwhudDNrrSd4pLWYC1N-asijIvhY4rYC3TvK79RMriA0CppaofyARiuPki9ZOjpC3aJugC3KbCIXltDXs-x-LWyS024sSxxZUTWozrhpwr6ox1Yl4ygcVecbs0G6Xj28qXx5929i920Q5kG3WEvcX1mhsjAbFLr-FucRRoELTuQiaWfKwMORskO7JytSK6at2uEu7kyIQfeHw"
            alt="Portrait of Jane Doe" // Added alt attribute for accessibility
          />
          <blockquote className="mt-4 text-text-body dark:text-dark-text-body">
            "This tool was a lifesaver! I got three interviews within a week of sending out my new resume."
          </blockquote>
          <p className="mt-4 text-base font-bold text-text-headings dark:text-dark-text-headings">Jane Doe</p>
          <p className="text-sm text-text-body dark:text-dark-text-body">Marketing Manager</p>
        </div>
        <div className="flex flex-col items-center text-center p-6 rounded-lg bg-slate-50 dark:bg-slate-900/50">
          <img
            className="w-20 h-20 rounded-full object-cover"
            data-alt="Portrait of John Smith"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDX9snpXEEfnfCNW-0O_v9qs8ojdBfNSiEbK9VqeLZlkWND4bUufZnX0aB0HeUyx4RjF8ZM-hNuMH6OAwfXyfGMrdJgkfUfG0PZE6Yk6m_IA7AJw3T8UNfV1jVNokmPE2UaAFIRGZ1MzHZE04jfROTzMesrXEUMs2SDuVemvhn2djrD4a4rrY--wsngk19Ld_xdMqRh1qObviyWBLwMQOy29WbYI_A6d-VH1c6yP5NvvBxBodZY0_g8ftdmXNCvZD-FgCK9LBFDJmo"
            alt="Portrait of John Smith" // Added alt attribute for accessibility
          />
          <blockquote className="mt-4 text-text-body dark:text-dark-text-body">
            "The AI suggestions were spot-on and helped me highlight my skills in a much better way. Highly recommend!"
          </blockquote>
          <p className="mt-4 text-base font-bold text-text-headings dark:text-dark-text-headings">John Smith</p>
          <p className="text-sm text-text-body dark:text-dark-text-body">Software Engineer</p>
        </div>
        <div className="flex flex-col items-center text-center p-6 rounded-lg bg-slate-50 dark:bg-slate-900/50">
          <img
            className="w-20 h-20 rounded-full object-cover"
            data-alt="Portrait of Alex Ray"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_-nPEkAeQVlpuhDPxO3Jd9iibO2CcitN8flcLm7yuZmIj1EOq8a6Fai6ufYy4GXVukErP9WQu_gJ9j1j46MlOOuL75BAVZLZ1lDWPqcUAMOv2FLpiYdyWR1Q2T6uO8fzI2OFvQQY5p1MhigGKLMoJNkwHyDLIn4UTQkBMIosAXxaiDkRTXypQboNv98Q4SYgc06sp_Hrqc7gg92vMRKxzGP0YA681S7ckE9-o6z9pKNzyaKJOM67KoJq2rtp_vu-clntCqzzD46Q"
            alt="Portrait of Alex Ray" // Added alt attribute for accessibility
          />
          <blockquote className="mt-4 text-text-body dark:text-dark-text-body">
            "I finally have a resume that looks as creative as my portfolio. The customization options are fantastic."
          </blockquote>
          <p className="mt-4 text-base font-bold text-text-headings dark:text-dark-text-headings">Alex Ray</p>
          <p className="text-sm text-text-body dark:text-dark-text-body">Graphic Designer</p>
        </div>
      </div>
    </div>
  </section>
  {/* Pricing Section */}
  <section className="py-16 sm:py-20 bg-slate-50 dark:bg-slate-900/50" id="pricing">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-text-headings dark:text-dark-text-headings">
          Choose Your Plan
        </h2>
        <p className="mt-4 text-base sm:text-lg text-text-body dark:text-dark-text-body">
          Start for free, and upgrade when you're ready to unlock premium features.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="flex flex-col p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark shadow-sm">
          <h3 className="text-2xl font-bold font-heading text-text-headings dark:text-dark-text-headings">Free</h3>
          <p className="mt-2 text-text-body dark:text-dark-text-body">Perfect for getting started.</p>
          <p className="mt-6 text-5xl font-bold text-text-headings dark:text-dark-text-headings">
            $0<span className="text-lg font-medium text-text-body dark:text-dark-text-body">/month</span>
          </p>
          <ul className="mt-8 space-y-4 text-text-body dark:text-dark-text-body">
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary">check_circle</span>1 Resume
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary">check_circle</span>Basic Templates
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary">check_circle</span>PDF Downloads
            </li>
          </ul>
          <button className="mt-8 w-full flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary/20 text-primary text-base font-bold leading-normal tracking-wide hover:bg-primary/30 transition-colors">
            <span className="truncate">Get Started</span>
          </button>
        </div>
        <div className="relative flex flex-col p-8 rounded-xl border-2 border-primary bg-background-light dark:bg-background-dark shadow-lg">
          <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 px-4 py-1 bg-secondary text-text-headings text-sm font-bold rounded-full">
            Most Popular
          </div>
          <h3 className="text-2xl font-bold font-heading text-text-headings dark:text-dark-text-headings">Pro</h3>
          <p className="mt-2 text-text-body dark:text-dark-text-body">For professionals who mean business.</p>
          <p className="mt-6 text-5xl font-bold text-text-headings dark:text-dark-text-headings">
            $15<span className="text-lg font-medium text-text-body dark:text-dark-text-body">/month</span>
          </p>
          <ul className="mt-8 space-y-4 text-text-body dark:text-dark-text-body">
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary">check_circle</span>Unlimited Resumes
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary">check_circle</span>Premium Templates
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary">check_circle</span>AI-Powered Rewriting
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary">check_circle</span>Cover Letter Generator
            </li>
          </ul>
          <button className="mt-8 w-full flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-wide hover:bg-primary/90 transition-colors">
            <span className="truncate">Choose Pro</span>
          </button>
        </div>
      </div>
    </div>
  </section>
  {/* Final CTA Section */}
  <section className="py-16 sm:py-24">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl sm:text-4xl font-heading font-bold tracking-tight text-text-headings dark:text-dark-text-headings">
        Ready to build your future?
      </h2>
      <p className="mt-4 text-lg sm:text-xl text-text-body dark:text-dark-text-body">
        Join thousands of successful professionals and create a resume that opens doors. It's fast, easy, and free to start.
      </p>
      <div className="mt-8 flex justify-center">
        <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-primary text-white text-base font-bold leading-normal tracking-wide shadow-lg hover:bg-primary/90 transition-transform hover:scale-105">
          <span className="truncate">Get Started Now</span>
        </button>
      </div>
    </div>
  </section>
</main>
            
            
        </div>
    );
 }
 
 export default LandingPage;
 