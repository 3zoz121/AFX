import React, { useState } from 'react';
import { FeatureCard, SectionTitle } from './components/FeatureCard.jsx';
import { ApiGuide } from './components/ApiGuide.jsx';
import { DeploymentChecklist } from './components/DeploymentChecklist.jsx';
import { TrainingPanel } from './components/TrainingPanel.jsx';

const initialHistory = [
  { role: 'system', content: 'مرحباً بك! اسألني عن منصتك للذكاء الاصطناعي.' },
];

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [history, setHistory] = useState(initialHistory);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!prompt.trim()) return;
    const newHistory = [...history, { role: 'user', content: prompt }];
    setHistory(newHistory);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, context: newHistory.map((h) => h.content) }),
      });
      const data = await response.json();
      setHistory([...newHistory, { role: 'assistant', content: data.content }]);
    } catch (error) {
      setHistory([...newHistory, { role: 'assistant', content: 'تعذر الاتصال بالخادم.' }]);
    }

    setPrompt('');
  };

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">منصة الذكاء الاصطناعي المتقدمة</p>
          <h1>انطلق من الفكرة إلى الإنتاج بأدوات ذكاء اصطناعي موثوقة</h1>
          <p className="lede">
            واجهة متكاملة لدمج نماذج اللغة والرؤية، تدريبها، ونشرها بسرعة مع أفضل ممارسات الأمن
            والحوكمة.
          </p>
          <div className="actions">
            <a className="btn primary" href="#playground">جرب النموذج</a>
            <a className="btn" href="#api">واجهات البرمجة</a>
          </div>
        </div>
        <div className="hero-card">
          <h3>سياسات الأمان</h3>
          <ul>
            <li>تشفير بيانات المستخدم</li>
            <li>امتثال GDPR و ISO27001</li>
            <li>مراقبة زمنية للتنبؤات</li>
            <li>ضبط دقيق للنماذج الحساسة</li>
          </ul>
        </div>
      </header>

      <main>
        <section className="grid">
          <FeatureCard
            title="البنية التقنية"
            description="React على الواجهة الأمامية، وExpress مع PostgreSQL/MongoDB على الواجهة الخلفية لضمان الأداء والتوسع."
            bullets={[
              'معمارية ميكروسيرفس قابلة للتوسع',
              'نشر عبر حاويات Docker وCI/CD',
              'تخزين آمن للأسرار باستخدام Vault/Secrets Manager',
            ]}
          />
          <FeatureCard
            title="قدرات النماذج"
            description="دعم NLP والرؤية مع إمكانية Fine-tuning وتقييم دوري لأداء النماذج."
            bullets={[
              'سير عمل التدريب والتقييم الآلي',
              'لوحة مراقبة لمقاييس الدقة والأمان',
              'إعادة تدريب مستمر حسب بيانات المستخدم',
            ]}
          />
          <FeatureCard
            title="تجربة المستخدم"
            description="واجهات RTL متجاوبة مع دعم الصوت والنص، وإمكانية تخصيص التجربة لكل مؤسسة."
            bullets={[
              'مكوّنات جاهزة للمحادثة والتقارير',
              'تخصيص السمات والشعارات',
              'دعم قراءة الشاشة وإرشادات WCAG',
            ]}
          />
        </section>

        <section id="playground" className="panel">
          <SectionTitle
            title="مختبر المحادثة"
            subtitle="تفاعل مع النماذج مباشرة مع عرض السجل وتضمين السياق."
          />
          <div className="chat">
            <div className="history">
              {history.map((item, index) => (
                <div key={index} className={`message ${item.role}`}>
                  <span>{item.role === 'user' ? 'المستخدم' : item.role === 'system' ? 'النظام' : 'المساعد'}</span>
                  <p>{item.content}</p>
                </div>
              ))}
            </div>
            <form className="composer" onSubmit={handleSubmit}>
              <input
                type="text"
                value={prompt}
                placeholder="اكتب سؤالك هنا..."
                onChange={(e) => setPrompt(e.target.value)}
              />
              <button type="submit">إرسال</button>
            </form>
          </div>
        </section>

        <TrainingPanel />
        <ApiGuide />
        <DeploymentChecklist />
      </main>

      <footer className="footer">
        <p>حل متكامل للذكاء الاصطناعي مع واجهات آمنة وتوثيق شامل.</p>
      </footer>
    </div>
  );
}
