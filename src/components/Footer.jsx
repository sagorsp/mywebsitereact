import React from 'react';

function Footer() {
  return (
    <footer className="tw-bg-gray-800 tw-text-gray-300 tw-py-8 tw-text-center">
      <div className="container tw-mx-auto tw-px-4">
        {/* You can add your social links here */}
        {/* <div className="tw-flex tw-justify-center tw-space-x-6 tw-mb-4">
          <a href="#" className="hover:tw-text-white">LinkedIn</a>
          <a href="#" className="hover:tw-text-white">Behance</a>
          <a href="#" className="hover:tw-text-white">Twitter</a>
        </div>
        */}
        
        <p className="tw-text-sm">
          &copy; {new Date().getFullYear()} by Ahamed Sagor. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;