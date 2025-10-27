import React from 'react';

// This is a new, custom Button component
function ProjectLinkButton({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="
        tw-inline-block tw-bg-blue-600 tw-text-white tw-font-medium 
        tw-py-2 tw-px-4 tw-rounded-md tw-mr-2 tw-mb-2 
        hover:tw-bg-blue-700 tw-transition-colors tw-duration-300
      "
    >
      {children}
    </a>
  );
}

function ProjectCard({ title, description, imgSrc, links }) {
  return (
    <div className="tw-bg-white tw-shadow-lg tw-rounded-lg tw-overflow-hidden tw-flex tw-flex-col">
      <img src={imgSrc} alt={`${title} logo`} className="tw-w-full tw-h-48 tw-object-contain tw-p-4" />
      <div className="tw-p-6 tw-flex-grow">
        <h3 className="tw-text-2xl tw-font-bold tw-text-blue-600 tw-mb-2">{title}</h3>
        <p className="tw-text-gray-700">{description}</p>
      </div>
      <div className="tw-p-6 tw-pt-0">
        {/* --- THIS IS THE CHANGED PART --- */}
        {links.map((link) => (
          <ProjectLinkButton 
            key={link.text} 
            href={link.url} 
          >
            {link.text}
          </ProjectLinkButton>
        ))}
        {/* --- END OF CHANGE --- */}
      </div>
    </div>
  );
}

function Projects() {
  const projectData = [
    {
      title: "Smart Revolution",
      description: "Manager of a platform focused on technology, innovation, and creative growth.",
      imgSrc: "/images/smart-revolution-logo.jpg",
      links: [{ text: "Visit Platform", url: "#" }] 
    },
    {
      title: "Gadget And Park",
      description: "At Gadget & Park, I manage social media, marketing, and content creation to promote our brand...",
      imgSrc: "/images/gadget-and-park-logo.jpg",
      links: [
        { text: "Page One", url: "#" }, 
        { text: "Page Two", url: "#" }  
      ]
    },
    {
      title: "Moments Keeper",
      description: "At Moments Keeper, I focus on capturing, editing, and presenting memorable moments...",
      imgSrc: "/images/moments-keeper-logo.jpg",
      links: [{ text: "View Page", url: "#" }]
    }
  ];

  return (
    <section className="tw-py-16 md:tw-py-24 tw-bg-gray-50">
      <div className="container tw-mx-auto tw-px-4">
        <h2 className="tw-text-4xl tw-font-bold tw-text-blue-600 tw-mb-12 tw-text-center">
          My Projects
        </h2>
        
        <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 lg:tw-grid-cols-3 tw-gap-8">
          {projectData.map((project) => (
            <ProjectCard 
              key={project.title}
              {...project} // Spreads all properties as props
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;