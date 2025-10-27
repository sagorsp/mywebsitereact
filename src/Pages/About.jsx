import React from 'react';

function About() {
  return (
    <section className="tw-py-16 md:tw-py-24 tw-bg-gray-50">
      <div className="container tw-max-w-4xl tw-mx-auto tw-px-4 tw-text-center">
        
        <h2 className="tw-text-4xl tw-font-bold tw-text-blue-600 tw-mb-8">
          About Me
        </h2>
        
        <img 
          src="/images/ahamedsagor.jpg" 
          alt="A photo of Ahamed Sagor" 
          className="
            tw-w-48 tw-h-48 tw-rounded-full tw-mx-auto tw-mb-8 
            tw-shadow-lg tw-border-4 tw-border-blue-500 tw-object-cover
          "
        />
        
        <div className="tw-max-w-3xl tw-mx-auto tw-text-left tw-text-lg tw-text-gray-700 tw-space-y-4">
          <p>
            Hi, I’m Ahamed Sagor — a passionate graphic designer, photographer, and social media manager dedicated to creating designs and visuals that inspire and connect.
          </p>
          <p>
            With years of hands-on experience in creative design, brand development, and digital marketing, I combine artistic vision with strategic thinking to help businesses grow and stand out online. I’m also the founder of Smart Revolution, a platform focused on technology, innovation, and creative growth.
          </p>
          <p>
            Every project I take on is an opportunity to tell a story — through design, photography, and digital presence — that leaves a lasting impression.
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;