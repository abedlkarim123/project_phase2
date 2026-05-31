import React, { useState } from 'react';

export default function Contact() {
  const [messageSent, setMessageSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setMessageSent(true);
  }

  return (
    <section className="container page-section contact-layout">
      <div>
        <h1 className="section-title left">Contact Us</h1>
        <p className="section-intro left">Send a message to ask about workout plans, nutrition tips, or app support.</p>
        <div className="contact-info">
          <p><strong>Email:</strong> info@fitlifehub.example</p>
          <p><strong>Hours:</strong> Sunday - Thursday, 9:00 AM - 5:00 PM</p>
        </div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Name<input type="text" placeholder="Your name" required /></label>
        <label>Email<input type="email" placeholder="your@email.com" required /></label>
        <label>Message<textarea placeholder="Write your message" rows="5" required /></label>
        <button type="submit">Send Message</button>
        {messageSent && <p className="success">Thank you! Your message was recorded in the demo app.</p>}
      </form>
    </section>
  );
}
