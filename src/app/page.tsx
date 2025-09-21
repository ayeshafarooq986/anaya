import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to TechSite</h1>
      <p className="mb-6">Innovating the future with cutting-edge technology and startup solutions.</p>

      {/* Home Image */}
      <img
        src="img.jpeg"
        alt="Tech Startup"
        className="mx-auto rounded-lg shadow-lg w-64 h-40 object-cover"
      />
    </div>
  );
};

export default HomePage;
