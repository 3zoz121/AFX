import React from 'react';
import { SectionTitle } from './FeatureCard.jsx';

const routes = [
  {
    method: 'POST',
    path: '/api/chat',
    description: 'إرسال طلب محادثة مع تمرير السياق والدعوة للتكملة.',
    sample: `curl -X POST http://localhost:4000/api/chat \\\n  -H "Content-Type: application/json" \\\n  -d '{"prompt":"اشرح لي سياسة الخصوصية","context":["بيانات أوروبية"]}'`,
  },
  {
    method: 'POST',
    path: '/api/train',
    description: 'جدولة مهمة تدريب باستخدام بيانات جديدة.',
    sample: `curl -X POST http://localhost:4000/api/train \\\n  -H "Content-Type: application/json" \\\n  -d '{"datasetUrl":"https://example.com/data.csv","modelType":"nlp"}'`,
  },
  {
    method: 'GET',
    path: '/api/health',
    description: 'التحقق من صحة الخدمة وزمن الاستجابة.',
    sample: 'curl http://localhost:4000/api/health',
  },
];

export function ApiGuide() {
  return (
    <section id="api" className="panel">
      <SectionTitle title="التكامل" subtitle="واجهات برمجية موثقة لتسريع التطوير." />
      <div className="api-grid">
        {routes.map((route) => (
          <div key={route.path} className="card">
            <div className="badge">{route.method}</div>
            <h3>{route.path}</h3>
            <p className="muted">{route.description}</p>
            <pre>
              <code>{route.sample}</code>
            </pre>
          </div>
        ))}
      </div>
    </section>
  );
}
