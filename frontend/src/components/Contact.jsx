import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');
    try {
      const res = await fetch('http://localhost:3000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        setStatus('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus(`Error: ${data.error}`);
      }
    } catch (err) {
      console.error(err);
      setStatus('Failed to send message. Is the backend running?');
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="section-label reveal-up">§ Let's Talk</div>

      <div className="contact__grid">
        <div className="contact__left">
          <h2 className="contact__heading reveal-up">
            Got a vision?<br/>
            <em>Let's design</em><br/>
            it together.
          </h2>
        </div>

        <div className="contact__right reveal-up">
          <p className="contact__body">
            I'm open to UX internships, freelance design work, and collaborative projects. If you're building something that puts people first, I'd love to talk.
          </p>

          <form onSubmit={handleSubmit} className="contact-form" style={{ marginTop: '2rem' }}>
            <div style={{ marginBottom: '1rem' }}>
              <input 
                type="text" 
                name="name" 
                placeholder="Name" 
                value={formData.name}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '0.8rem', background: 'transparent', border: '1px solid var(--ink-40)', color: 'var(--ink)' }}
              />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <input 
                type="email" 
                name="email" 
                placeholder="Email" 
                value={formData.email}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '0.8rem', background: 'transparent', border: '1px solid var(--ink-40)', color: 'var(--ink)' }}
              />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <textarea 
                name="message" 
                placeholder="Message" 
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '0.8rem', background: 'transparent', border: '1px solid var(--ink-40)', color: 'var(--ink)' }}
              ></textarea>
            </div>
            <button type="submit" style={{ padding: '0.8rem 2rem', background: 'var(--ink)', color: 'var(--paper)', border: 'none', cursor: 'none' }}>
              Send Message
            </button>
            {status && <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--vermillion)' }}>{status}</p>}
          </form>

          <div className="contact__socials" style={{ marginTop: '3rem' }}>
            <a href="https://behance.net/yourusername" className="social-link" target="_blank" rel="noopener noreferrer">Behance</a>
            <a href="https://dribbble.com/yourusername" className="social-link" target="_blank" rel="noopener noreferrer">Dribbble</a>
            <a href="https://linkedin.com/in/yourprofile" className="social-link" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="/resume.pdf" className="social-link" target="_blank" rel="noopener noreferrer">Résumé ↓</a>
          </div>
        </div>
      </div>
    </section>
  );
}
