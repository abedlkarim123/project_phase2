import React from 'react';
import Card from '../components/Card.jsx';

export default function Nutrition() {
  return (
    <section className="container page-section">
      <h1 className="section-title">Nutrition Tips</h1>
      <p className="section-intro">Healthy eating becomes easier when users follow clear and practical habits.</p>
      <div className="grid three-col">
        <Card icon="🍽️" title="Balanced Diet">Include protein, whole grains, fruits, vegetables, and healthy fats.</Card>
        <Card icon="💧" title="Drink Water">Stay hydrated before, during, and after workouts for better performance.</Card>
        <Card icon="🍎" title="Healthy Snacks">Choose simple snacks such as fruit, yogurt, nuts, or whole-grain options.</Card>
      </div>
    </section>
  );
}
