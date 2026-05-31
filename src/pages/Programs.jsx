import React from 'react';
import Card from '../components/Card.jsx';

export default function Programs() {
  return (
    <section className="container page-section">
      <h1 className="section-title">Workout Programs</h1>
      <p className="section-intro">Choose a program based on your current goal and activity level.</p>
      <div className="grid three-col">
        <Card icon="🌱" title="Beginner">Simple bodyweight exercises for users who are starting their fitness journey.</Card>
        <Card icon="🔥" title="Weight Loss">Cardio and fat-burning workouts that improve stamina and daily activity.</Card>
        <Card icon="💪" title="Muscle Gain">Strength training plans focused on progressive overload and recovery.</Card>
      </div>
    </section>
  );
}
