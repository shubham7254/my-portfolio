import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>&copy; {currentYear} Shubham Jagtap</p>
      <p>Data Scientist @ Ford</p>
      <a href="#home">Back to top</a>
    </footer>
  );
};

export default Footer;
