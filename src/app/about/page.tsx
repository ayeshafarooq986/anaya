import React from 'react';

const AboutPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">About TechSite</h1>
      <p className="mb-4">
        TechSite is a modern startup focused on building innovative products and 
        scalable solutions for the digital era. We believe in empowering businesses 
        through technology.
      </p>

      {/* About Image */}
      <img
        src="/imag.png"
        alt="About TechSite"
        className="mx-auto rounded-lg shadow-md w-40 h-40 object-cover"
      />
    </div>
  );
};

export default AboutPage;
