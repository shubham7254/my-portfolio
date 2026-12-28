import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>&copy; {currentYear} Shubham Jagtap, Data Scientist @ Ford</p>
    </footer>
  );
};

export default Footer;
