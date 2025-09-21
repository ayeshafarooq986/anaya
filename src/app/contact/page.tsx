import React from 'react';

const ContactPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
      <p>Email: hello@techsite.com</p>
      <p>Phone: +92 300 9988776</p>
      <p className="mt-4">Let’s build the future together. Get in touch with our team today!</p>

      {/* Contact Image */}
      <img
        src="/images.jpeg"
        alt="Contact TechSite"
        className="mx-auto mt-6 rounded-lg shadow-md w-48 h-32 object-cover"
      />
    </div>
  );
};

export default ContactPage;
