import React from 'react';
import { contacts } from '../data/contacts';
import Reveal from './Reveal';
import { useLanguage } from '../LanguageContext';

function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <Reveal><h2 className="section-title">{t.contactTitle}</h2></Reveal>
        <div className="contact-content">
          <div className="contact-info">
            {contacts.map((c, i) => (
              <Reveal key={c.label} delay={i * 120} className="contact-item">
                <span className="contact-icon" aria-hidden="true">
                  {c.icon}
                </span>
                <div>
                  <p className="contact-label">{c.label}</p>
                  <a
                    href={c.href}
                    className="contact-value"
                    {...(c.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    {c.text}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
