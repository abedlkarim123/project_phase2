import React from 'react';
import Card from '../components/Card.jsx';

export default function About() {
  return (
    <section className="container page-section">
      <div className="about-box">
        <h1>About FitLife Hub</h1>
        <p>
          FitLife Hub is a responsive React web application that supports people who want to become healthier through
          exercise, nutrition, and motivation. The app continues the original Phase 1 idea and upgrades it into a functional
          component-based frontend.
        </p>
      </div>
      <div className="grid three-col">
        <Card icon="🚀" title="Mission">Make fitness information simple and accessible for everyone.</Card>
        <Card icon="👁️" title="Vision">Encourage long-term healthy habits through clear digital guidance.</Card>
        <Card icon="✅" title="Goals">Provide responsive pages, clean UI, and organized React components.</Card>
      </div>
    </section>
  );
}
