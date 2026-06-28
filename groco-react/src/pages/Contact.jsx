import React, { useState } from 'react';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handle = (f) => (e) => setForm(prev => ({ ...prev, [f]: e.target.value }));

  const handleSubmit = () => {
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact-page">
      <h2 className="contact-title">Contact Us</h2>
      <div className="contact-card">
        <div className="contact-info-col">
          <h3>Get In Touch</h3>
          <div className="contact-info-item">
            <span className="ci-icon">📞</span>
            <div>
              <p className="ci-label">Phone</p>
              <p className="ci-val">+91-9987-9987</p>
            </div>
          </div>
          <div className="contact-info-item">
            <span className="ci-icon">📧</span>
            <div>
              <p className="ci-label">Email</p>
              <p className="ci-val">groco@gmail.com</p>
            </div>
          </div>
          <div className="contact-info-item">
            <span className="ci-icon">📍</span>
            <div>
              <p className="ci-label">Address</p>
              <p className="ci-val">123 Fresh Market Street, Organic City</p>
            </div>
          </div>
        </div>

        <div className="contact-form-col">
          <h3>Send a Message</h3>
          {sent && <div className="success-msg">✅ Message sent! We'll get back to you soon.</div>}
          <div className="form-group">
            <label>Name</label>
            <input type="text" value={form.name} onChange={handle('name')} placeholder="Your name" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={form.email} onChange={handle('email')} placeholder="Your email" />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea value={form.message} onChange={handle('message')} placeholder="Your message..." rows={5} />
          </div>
          <button className="send-btn" onClick={handleSubmit}>Send Message</button>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
