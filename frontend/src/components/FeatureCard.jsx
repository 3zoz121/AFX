import React from 'react';

export function SectionTitle({ title, subtitle }) {
  return (
    <div className="section-title">
      <p className="eyebrow">{title}</p>
      <h2>{subtitle}</h2>
    </div>
  );
}

export function FeatureCard({ title, description, bullets }) {
  return (
    <article className="card">
      <h3>{title}</h3>
      <p className="muted">{description}</p>
      <ul>
        {bullets.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}
