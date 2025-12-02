import React from 'react';
import { SectionTitle } from './FeatureCard.jsx';

const steps = [
  {
    title: 'إدارة البيانات',
    detail: 'تحميل بيانات نصية أو صور مع فحص الجودة وتنظيف PII.',
  },
  {
    title: 'التدريب والتقييم',
    detail: 'جدولة المهام على وحدات GPU أو TPU مع مراقبة المقاييس.',
  },
  {
    title: 'النشر والمراقبة',
    detail: 'نشر نقاط النهاية مع مراقبة زمنية وتهيئة حدود الاستهلاك.',
  },
];

export function TrainingPanel() {
  return (
    <section className="panel">
      <SectionTitle title="التدريب والتحديث" subtitle="خطوات سريعة لإدارة دورات حياة النماذج." />
      <div className="train-grid">
        {steps.map((step) => (
          <div key={step.title} className="card">
            <h3>{step.title}</h3>
            <p className="muted">{step.detail}</p>
            <div className="tag">جديد</div>
          </div>
        ))}
      </div>
    </section>
  );
}
