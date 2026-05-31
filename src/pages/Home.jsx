import React from 'react';
import Card from '../components/Card.jsx';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">Fitness • Nutrition • Motivation</p>
          <h1>Build Your Healthy Life</h1>
          <p>FitLife Hub helps users discover workout plans, nutrition tips, and daily habits in one simple web app.</p>
        </div>
      </section>

      <section className="container">
        <h2 className="section-title">What We Offer</h2>
        <div className="grid three-col">
          <Card icon="🏋️" title="Workout Plans">Beginner-friendly routines for strength, cardio, and consistency.</Card>
          <Card icon="🥗" title="Healthy Food">Simple meal ideas and hydration reminders for balanced living.</Card>
          <Card icon="🎯" title="Motivation">Goal-focused tips that help users stay disciplined every week.</Card>
        </div>
      </section>
    </>
  );
}
