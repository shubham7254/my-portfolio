import React, { useState } from 'react';
import RearView from '../../common/PointCloud/RearView';
import Icon from '../../common/Icon/Icon';
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../../../data/links';
import './Contact.css';

const emptyForm = { name: '', email: '', message: '' };

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'message', label: 'Message' }
];

const validate = ({ name, email, message }) => {
  const errors = {};
  if (!name.trim()) errors.name = 'Enter your name';
  if (!email.trim()) errors.email = 'Enter your email address';
  else if (!/\S+@\S+\.\S+/.test(email)) errors.email = 'Enter an email address like name@example.com';
  if (!message.trim()) errors.message = 'Write a message';
  return errors;
};

const Contact = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [formErrors, setFormErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed

  const handleInputChange = ({ target: { name, value } }) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) setFormErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const errors = validate(formData);
    setFormErrors(errors);

    const firstError = Object.keys(errors)[0];
    if (firstError) {
      form.elements[firstError].focus();
      return;
    }

    setStatus('sending');
    try {
      // Netlify Forms accepts a URL-encoded POST to any page on the site
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString()
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setFormData(emptyForm);
      setStatus('sent');
    } catch (error) {
      console.error('Contact form error:', error);
      setStatus('failed');
    }
  };

  return (
    <section id="contact" className="band contact">
      <div className="contact-intro">
        <h2 className="band-title">Let's connect</h2>
        <p className="contact-lead">
          I'm a Data Scientist at Ford, and I'm always happy to talk about AI/ML, research, and collaboration
          ideas. Send me a message and let's connect!
        </p>
        <ul className="contact-links">
          <li><a href={`mailto:${EMAIL}`}><Icon name="mail" /> {EMAIL}</a></li>
          <li>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              <Icon name="linkedin" /> linkedin.com/in/jshubham17
            </a>
          </li>
          <li>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              <Icon name="github" /> github.com/shubham7254
            </a>
          </li>
        </ul>
        <p>Dearborn, Michigan, USA</p>
        <RearView />
      </div>

      <form
        name="contact"
        method="POST"
        data-netlify="true"
        data-netlify-honeypot="bot-field"
        className="contact-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <input type="hidden" name="form-name" value="contact" />
        <input type="hidden" name="bot-field" />

        {fields.map(({ name, label, ...inputProps }) => {
          const Field = name === 'message' ? 'textarea' : 'input';
          const error = formErrors[name];
          return (
            <div key={name} className="form-field">
              <label htmlFor={name}>{label}</label>
              <Field
                id={name}
                name={name}
                rows={name === 'message' ? 5 : undefined}
                required
                value={formData[name]}
                onChange={handleInputChange}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${name}-error` : undefined}
                {...inputProps}
              />
              {error && <p id={`${name}-error`} className="form-error">{error}</p>}
            </div>
          );
        })}

        <button type="submit" className="btn btn-solid" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>

        <p className="form-status" role="status">
          {status === 'sent' && "Message sent. I'll get back to you soon."}
          {status === 'failed' && (
            <>Your message didn't send. Please email me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>
          )}
        </p>
      </form>
    </section>
  );
};

export default Contact;
