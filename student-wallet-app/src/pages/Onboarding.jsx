import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, GraduationCap, Wallet, ArrowRight } from 'lucide-react';

const slides = [
  {
    icon: Shield,
    title: 'Learn in a Safe Sandbox',
    desc: 'Practice payments with fake money. No real transactions — just real learning.',
    color: '#6366F1',
  },
  {
    icon: GraduationCap,
    title: 'Master Financial Safety',
    desc: 'Quizzes, challenges & tips to spot scams and protect your money.',
    color: '#14B8A6',
  },
  {
    icon: Wallet,
    title: 'Budget & Save Smart',
    desc: 'Track spending, set limits, and hit your savings goals — all in one place.',
    color: '#F59E0B',
  },
];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  const next = () => {
    if (step < slides.length - 1) setStep(step + 1);
    else navigate('/');
  };

  const Slide = slides[step];
  const Icon = Slide.icon;

  return (
    <div className="page" style={{ justifyContent: 'space-between', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{
          width: 100, height: 100, borderRadius: 28,
          background: `${Slide.color}20`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 2rem'
        }}>
          <Icon size={48} color={Slide.color} strokeWidth={2} />
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', textAlign: 'center', marginBottom: '0.75rem' }}>
          {Slide.title}
        </h2>
        <p style={{ textAlign: 'center', color: 'var(--gray-500)', lineHeight: 1.6 }}>
          {Slide.desc}
        </p>
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: '1.5rem' }}>
          {slides.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === step ? 24 : 8,
                height: 8,
                borderRadius: 4,
                background: i === step ? Slide.color : 'var(--gray-300)',
                transition: 'all 0.3s'
              }}
            />
          ))}
        </div>
        <button onClick={next} className="btn btn-primary" style={{ width: '100%' }}>
          {step < slides.length - 1 ? 'Next' : 'Get Started'}
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
