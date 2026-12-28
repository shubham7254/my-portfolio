import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>&copy; {currentYear} Shubham Jagtap, Data Scientist @ Ford</p>
      <p>
        Brain points sampled from{' '}
        <a href="https://sketchfab.com/3d-models/brain-areas-d64608a3978b47d8a39c5a15795ca8c4" target="_blank" rel="noopener noreferrer">
          Brain Areas
        </a>{' '}
        by Versal,{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>
      </p>
    </footer>
  );
};

export default Footer;
