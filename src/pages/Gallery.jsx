import React from 'react';

const galleryItems = [
  { title: 'Workout Example', text: 'A sample training card for daily exercise inspiration.' },
  { title: 'Healthy Meal', text: 'A nutrition card showing smart meal planning.' },
  { title: 'Fitness Activity', text: 'A motivation card encouraging consistent activity.' },
];

export default function Gallery() {
  return (
    <section className="container page-section">
      <h1 className="section-title">Gallery</h1>
      <p className="section-intro">Visual examples make the application more engaging and easier to understand.</p>
      <div className="grid three-col gallery-grid">
        {galleryItems.map((item, index) => (
          <article className="gallery-card" key={item.title}>
            <div className="gallery-image">{index + 1}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
