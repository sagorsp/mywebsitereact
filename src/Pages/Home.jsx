import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import TypeIt from "typeit"; 

function Home() {
  
  useEffect(() => {
    const instance = new TypeIt("#typing-effect", {
      strings: ["Graphic Designer", "Photographer", "Social Media Manager"],
      speed: 75,
      loop: true,
      breakLines: false,
      waitUntilVisible: true,
      cursorColor: '#4A90E2' 
    }).go();

    return () => {
      instance.destroy();
    };
  }, []); 

  return (
    <section className="tw-min-h-[90vh] tw-flex tw-items-center tw-justify-center tw-text-center tw-p-4" 
             style={{ backgroundImage: "url('/images/background.jpg')", backgroundSize: 'cover', backgroundPosition: 'center 70%' }}>
      
      <div className="tw-absolute tw-inset-0 tw-bg-black tw-opacity-50"></div>

      <div className="container tw-relative tw-z-10 tw-text-white">
        <h1 className="tw-text-4xl md:tw-text-6xl tw-font-bold tw-leading-tight">
          Hi, I'm Ahamed Sagor.
          <br />
          I'm a <span id="typing-effect" className="tw-text-blue-400"></span>
        </h1>
        
        <Link 
          to="/projects" 
          className="
            tw-inline-block tw-bg-blue-600 tw-text-white tw-font-bold tw-text-lg 
            tw-py-3 tw-px-6 tw-rounded-lg tw-mt-8 
            hover:tw-bg-blue-700 tw-transition-colors tw-duration-300
          "
        >
          View My Work
        </Link>
      </div>
    </section>
  );
}

export default Home;