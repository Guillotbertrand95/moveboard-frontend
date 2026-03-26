import React, { useState } from 'react';
import './EmailForm.scss';
import sendEmail from '../api/apiService';

const EmailForm = () => {
  const [formData, setFormData] = useState({
    to: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await sendEmail(formData);
      alert('E-mail envoyé avec succès !');
    } catch (error) {
      alert('Une erreur est survenue lors de l\'envoi de l\'e-mail.');
    }
  };

  return (
    <form className="email-form" onSubmit={handleSubmit}>
      <label>
        À :
        <input
          type="email"
          name="to"
          value={formData.to}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Sujet :
        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Message :
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
        />
      </label>
      <button type="submit">Envoyer</button>
    </form>
  );
};

export default EmailForm;