import React from 'react';

function Contact() {
  return (
    <section className="tw-py-16 md:tw-py-24 tw-bg-white">
      <div className="container tw-mx-auto tw-px-4">
        <div className="tw-max-w-3xl tw-mx-auto">
          <div className="tw-text-center">
            <h2 className="tw-text-4xl tw-font-bold tw-text-blue-600 tw-mb-4">
              Let's Talk
            </h2>
            <p className="tw-text-lg tw-text-gray-600 tw-mb-8">
              Have a project in mind or just want to say hi? My inbox is always open.
            </p>
          </div>
          
          <div className="tw-bg-gray-50 tw-p-6 md:tw-p-10 tw-rounded-lg tw-shadow-lg">
            
            {/* --- THIS IS THE NEW TAILWIND FORM --- */}
            <form 
              action="https://formspree.io/f/xdkporan" // <-- IMPORTANT: Add your Formspree ID
              method="POST"
              className="tw-space-y-6"
            >
              <div>
                <label htmlFor="name" className="tw-block tw-font-medium tw-text-gray-700 tw-mb-2">
                  Full Name
                </label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  placeholder="Ahamed Sagor" 
                  required 
                  className="tw-w-full tw-p-3 tw-border tw-border-gray-300 tw-rounded-md focus:tw-ring-blue-500 focus:tw-border-blue-500"
                />
              </div>

              <div>
                <label htmlFor="email" className="tw-block tw-font-medium tw-text-gray-700 tw-mb-2">
                  Email Address
                </label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  placeholder="you@example.com" 
                  required 
                  className="tw-w-full tw-p-3 tw-border tw-border-gray-300 tw-rounded-md focus:tw-ring-blue-500 focus:tw-border-blue-500"
                />
              </div>

              <div>
                <label htmlFor="message" className="tw-block tw-font-medium tw-text-gray-700 tw-mb-2">
                  Message
                </label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="6" 
                  placeholder="Your message..." 
                  required 
                  className="tw-w-full tw-p-3 tw-border tw-border-gray-300 tw-rounded-md focus:tw-ring-blue-500 focus:tw-border-blue-500"
                ></textarea>
              </div>

              <div>
                <button 
                  type="submit" 
                  className="
                    tw-w-full tw-bg-blue-600 tw-text-white tw-font-bold 
                    tw-py-3 tw-px-4 tw-rounded-md 
                    hover:tw-bg-blue-700 tw-transition-colors tw-duration-300
                  "
                >
                  Send Message
                </button>
              </div>
            </form>
            {/* --- END OF FORM --- */}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;