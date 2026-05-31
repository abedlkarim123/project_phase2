import React from 'react';

export default function Card({ icon, title, children }) {
  return (
    <article className="card">
      <span className="card-icon">{icon}</span>
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  );
}
