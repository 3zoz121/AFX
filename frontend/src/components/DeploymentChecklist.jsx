import React from 'react';
import { SectionTitle } from './FeatureCard.jsx';

const checklist = [
  'التهيئة الأمنية: تفعيل Helmet، جدران الحماية، وحدود المعدل.',
  'الامتثال: تحديث سياسة الخصوصية وتفعيل أدوات حذف البيانات.',
  'المراقبة: ربط Grafana/Prometheus وتنبيهات زمنية.',
  'النشر: بناء حاويات واستخدام استراتيجيات Blue/Green أو Canary.',
  'التوسع: ضبط auto-scaling مع حدود الموارد ومعايير SLA.',
];

export function DeploymentChecklist() {
  return (
    <section className="panel">
      <SectionTitle title="الأداء والتوسع" subtitle="قائمة تدقيق قبل النشر والإطلاق." />
      <div className="card checklist">
        <ul>
          {checklist.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
