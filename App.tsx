
import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  ChevronRight, 
  ArrowUpRight, 
  Rocket, 
  Network, 
  MessageSquare,
  Cpu,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Users,
  Wrench,
  User,
  LayoutDashboard,
  Database,
  ArrowRight,
  Monitor,
  Eye,
  Activity,
  Zap,
  Shield,
  BarChart3,
  Server,
  // Fix: Added missing Globe icon import
  Globe
} from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { PRODUCTS, VALUES } from './constants';
import { Product, Value } from './types';

// --- Components ---

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'premium-glass py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all duration-500">
            <Rocket className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase italic">MECH<span className="text-blue-600">.BUSINESS</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-10">
          {['Стандарт', 'Ролі', 'Ядро Orbit', 'Продукти'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-[10px] font-bold text-gray-500 hover:text-white transition-colors uppercase tracking-[0.2em]">{item}</a>
          ))}
          <a href="https://mechorbit.com" target="_blank" className="bg-white text-black px-6 py-2.5 rounded-sm font-black text-[10px] tracking-widest uppercase hover:bg-blue-600 hover:text-white transition-all">
            Вхід в систему
          </a>
        </div>

        <button className="md:hidden text-gray-400" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#080808] border-b border-white/5 p-10 flex flex-col gap-6 md:hidden">
          {['Стандарт', 'Ролі', 'Orbit', 'Продукти'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-sm font-bold tracking-widest uppercase">{item}</a>
          ))}
        </div>
      )}
    </nav>
  );
};

const RoleCard: React.FC<{ role: string; desc: string; icon: React.ReactNode; link: string; color: string }> = ({ role, desc, icon, link, color }) => (
  <div className="os-card p-10 rounded-xl flex flex-col h-full relative group">
    <div className={`mb-8 w-12 h-12 rounded-lg flex items-center justify-center bg-${color}-600/10 border border-${color}-500/20`}>
      {React.cloneElement(icon as React.ReactElement, { className: `w-6 h-6 text-${color}-500` })}
    </div>
    <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-4">{role}</h3>
    <p className="text-gray-500 text-sm font-light leading-relaxed mb-10 flex-grow">{desc}</p>
    <a href={`https://${link}`} className="flex items-center justify-between pt-6 border-t border-white/5 text-[10px] font-black tracking-widest uppercase text-gray-400 group-hover:text-blue-500 transition-colors">
      <span>{link}</span>
      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
    </a>
  </div>
);

const AIAdvisor: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const res = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Користувач запитує: "${input}". 
        Дай коротку, експертну відповідь про те, як MECH перетворює хаос автосервісу на керовану інфраструктуру довіри. Українською мовою. Тон: впевнений, професійний.`,
        config: {
          systemInstruction: "You are MECH AI, the brain of the Operational Standard for the auto industry.",
          temperature: 0.4,
        }
      });
      setResponse(res.text || 'На жаль, система зараз обробляє великий потік даних.');
    } catch (err) {
      setResponse('Помилка терміналу. Спробуйте пізніше.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto premium-border rounded-xl bg-white/[0.01] overflow-hidden">
      <div className="p-10 md:p-14">
        <div className="flex items-center gap-3 mb-10 text-blue-500">
          <Monitor className="w-4 h-4" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em]">Operational Intelligence Terminal</span>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && askAI()}
            placeholder="Запит до ядра (напр: як підвищити маржу через Orbit?)"
            className="flex-grow bg-white/5 border border-white/5 rounded-md px-6 py-4 text-sm focus:outline-none focus:border-blue-500/40 transition-colors placeholder:text-gray-700"
          />
          <button 
            onClick={askAI}
            disabled={loading}
            className="bg-blue-600 px-10 py-4 rounded-md font-black text-[10px] tracking-widest uppercase hover:bg-blue-700 disabled:opacity-50 transition-all shadow-lg"
          >
            {loading ? 'Аналіз...' : 'Виконати'}
          </button>
        </div>
        {response && (
          <div className="p-8 bg-blue-600/[0.03] border border-blue-500/10 rounded-md animate-fade-in">
            <p className="text-sm text-gray-400 leading-relaxed font-light italic">
              <span className="text-blue-500 font-black not-italic mr-2">SYS_RESP:</span> {response}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// --- Main Page ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero: The Vision */}
      <section id="vision" className="relative min-h-screen flex items-center justify-center pt-32 px-8 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/[0.03] blur-[160px] rounded-full" />
        
        <div className="relative z-10 max-w-6xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full premium-border bg-white/5 mb-10">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-gray-500 italic">Operating System for Automotive</span>
          </div>
          <h1 className="text-5xl md:text-[8rem] font-black mb-10 leading-[0.82] tracking-tighter uppercase italic">
            ІНФРАСТРУКТУРА <br /> <span className="gradient-text">ДОВІРИ</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-4xl mx-auto mb-16 font-light leading-relaxed">
            Ми перетворюємо хаос автосервісу на <span className="text-white font-medium">керований бізнес</span>. <br className="hidden md:block" /> Де факти сильніші за слова, а кожна дія має цифровий доказ.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-blue-600 text-white font-black px-14 py-6 rounded-sm text-[11px] tracking-widest uppercase hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] transition-all flex items-center justify-center gap-3">
              ПРИЄДНАТИСЯ <ChevronRight className="w-4 h-4" />
            </button>
            <button className="premium-border px-14 py-6 rounded-sm text-[11px] font-black tracking-widest uppercase hover:bg-white/5 transition-all text-gray-400">
              MECH ORBIT ЯДРО
            </button>
          </div>
        </div>
      </section>

      {/* Problem & Standard */}
      <section id="стандарт" className="py-40 px-8 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-32 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-8 text-blue-500">
                <AlertCircle className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em]">Market Reality</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-10 leading-none">
                ВІД ХАОСУ ДО <br /> <span className="text-blue-600">СТАНДАРТУ</span>
              </h2>
              <p className="text-gray-500 text-lg font-light leading-relaxed mb-12">
                Сьогодні автосервіс — це офлайн-світ з величезним цифровим розривом. Непрозорість, втрати маржі та низька довіра клієнтів є нормою. MECH приходить як операційна інфраструктура, що фіксує реальність і перетворює її на керовані дані.
              </p>
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="p-6 os-card rounded-lg">
                  <h4 className="font-black text-xs tracking-widest uppercase mb-3 text-red-500/80">Проблема</h4>
                  <p className="text-xs text-gray-600 font-medium">Процеси тримаються на людях, а не на системі. Немає «джерела правди».</p>
                </div>
                <div className="p-6 os-card rounded-lg">
                  <h4 className="font-black text-xs tracking-widest uppercase mb-3 text-emerald-500/80">Рішення MECH</h4>
                  <p className="text-xs text-gray-600 font-medium">Кожен процес має цифровий доказ. Керованість через цифри та KPI.</p>
                </div>
              </div>
            </div>
            <div className="relative">
               <div className="p-1 premium-border rounded-2xl bg-white/[0.01]">
                 <div className="aspect-square bg-black rounded-xl flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 dot-grid opacity-20" />
                    <div className="z-10 text-center">
                       <Shield className="w-24 h-24 text-blue-600/20 mb-6 mx-auto" />
                       <div className="text-5xl font-black tracking-tighter italic uppercase mb-2">99.9%</div>
                       <div className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Data Accuracy Standard</div>
                    </div>
                    <div className="absolute bottom-10 left-10 right-10 flex justify-between">
                       <div className="text-[9px] text-blue-500/50 font-black uppercase">Sync_Active</div>
                       <div className="text-[9px] text-blue-500/50 font-black uppercase">Auth_Verified</div>
                    </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Role-Based Synergy */}
      <section id="ролі" className="py-40 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter mb-8">
              ТРИ РОЛІ — <span className="text-blue-600">ОДНА ПРАВДА</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg font-light leading-relaxed">
              MECH з’єднує всі сторони процесу в єдиний інтелектуальний ланцюг.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <RoleCard 
              role="ВЛАСНИК СТО" 
              desc="Контроль процесів, прибутку та маржі в реальному часі. Масштабування бізнесу без ручного управління." 
              icon={<BarChart3 />} 
              link="mechorbit.com"
              color="blue"
            />
            <RoleCard 
              role="МЕХАНІК" 
              desc="Зручне фіксування робіт прямо в боксі. Автоматизація звітів, замовлення запчастин та прозора мотивація." 
              icon={<Wrench />} 
              link="mechanic.vin"
              color="orange"
            />
            <RoleCard 
              role="АВТОВЛАСНИК" 
              desc="Прозорість кожної гривні. Доказова історія автомобіля, що підвищує його ринкову вартість." 
              icon={<User />} 
              link="book.vin"
              color="emerald"
            />
          </div>
        </div>
      </section>

      {/* Orbit: The Core */}
      <section id="ядро-orbit" className="py-40 px-8 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-32 items-center">
            <div className="order-2 lg:order-1 relative">
               <div className="aspect-video premium-border rounded-xl bg-black flex items-center justify-center p-12 group overflow-hidden">
                  <Server className="w-full h-full text-blue-600/5 group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute inset-0 flex items-center justify-center">
                     <div className="p-10 bg-blue-600 rounded-2xl shadow-[0_0_100px_rgba(59,130,246,0.2)]">
                        <Globe className="w-16 h-16 text-white animate-pulse" />
                     </div>
                  </div>
               </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 mb-8 text-blue-500">
                <Database className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em]">System Core</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-10 leading-none">
                MECH ORBIT: <br /> <span className="text-blue-600">ЯДРО ПРАВДИ</span>
              </h2>
              <p className="text-gray-500 text-lg font-light leading-relaxed mb-10">
                Це серце екосистеми, де сходяться події, гроші й рішення. Платформа обробляє дані з усіх точок контакту, формуючи об’єктивну картину стану бізнесу та кожного авто.
              </p>
              <ul className="space-y-6">
                 {[
                   { l: 'ПРОЦЕСИ', d: 'Заявки, статуси робіт, таймінг боксів.' },
                   { l: 'ФІНАНСИ', d: 'Маржинальність, платежі, прибутковість.' },
                   { l: 'ДОКАЗИ', d: 'Фотофіксація, діагностика, історія.' }
                 ].map((item, i) => (
                   <li key={i} className="flex gap-4 group">
                      <div className="text-blue-500 mt-1 font-black text-xs group-hover:translate-x-1 transition-transform">0{i+1}</div>
                      <div>
                        <h4 className="font-black text-[10px] uppercase tracking-widest mb-1">{item.l}</h4>
                        <p className="text-xs text-gray-600">{item.d}</p>
                      </div>
                   </li>
                 ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Intelligence terminal */}
      <section className="py-40 px-8">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-8">
            AI <span className="text-blue-500">INTEL</span> LAYER
          </h2>
          <p className="text-gray-500 font-light text-lg">
            Штучний інтелект у MECH не для розмов, а для аналізу мільйонів точок даних та прогнозування ефективності.
          </p>
        </div>
        <AIAdvisor />
      </section>

      {/* Product Suite */}
      <section id="продукти" className="py-40 px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter mb-8 leading-none">
                СУЗІР'Я <br /> <span className="text-blue-600">РІШЕНЬ</span>
              </h2>
              <p className="text-gray-500 text-lg font-light leading-relaxed">
                Кожен продукт — це спеціалізований інтерфейс до єдиної інфраструктури MECH.
              </p>
            </div>
            <div className="flex gap-2 p-1 bg-white/5 rounded-lg border border-white/5">
               <button className="px-8 py-3 bg-blue-600 rounded font-black text-[10px] tracking-widest uppercase">Ecosystem</button>
               <button className="px-8 py-3 hover:bg-white/5 transition-colors rounded font-black text-[10px] tracking-widest uppercase text-gray-500 hover:text-white">API</button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map(product => (
              <div key={product.id} className="os-card p-10 rounded-xl group flex flex-col h-full">
                <div className="mb-10 w-12 h-12 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center group-hover:border-blue-500/30 transition-all">
                  {product.icon}
                </div>
                <div className="mb-6">
                  <span className="text-[9px] font-black text-blue-500 uppercase tracking-[0.3em] mb-2 block">{product.category}</span>
                  <h3 className="text-2xl font-black uppercase italic tracking-tighter">{product.name}</h3>
                </div>
                <p className="text-gray-500 text-sm font-light leading-relaxed mb-12 flex-grow">{product.description}</p>
                <a href={`https://${product.domain}`} target="_blank" rel="noopener" className="flex items-center gap-2 text-[10px] font-black tracking-widest uppercase text-gray-400 group-hover:text-blue-500 transition-colors">
                  {product.domain} <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Asset / Moat */}
      <section className="py-40 px-8 bg-blue-600 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent)]" />
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-32 items-center relative z-10">
          <div>
            <h2 className="text-4xl md:text-[6rem] font-black uppercase italic tracking-tighter leading-[0.85] mb-12">
              ДАНІ ЯК <br /> <span className="opacity-40">ЗАХИСНИЙ</span> <br /> АКТИВ
            </h2>
            <p className="text-blue-100 text-xl font-light leading-relaxed mb-12">
              MECH будує накопичувальний ефект (Moat), який неможливо скопіювати. Чим більше операцій проходить крізь систему, тим точнішими стають прогнози, вищою довіра і сильнішим стандарт.
            </p>
            <div className="grid grid-cols-2 gap-10">
               <div>
                  <div className="text-4xl font-black italic mb-2 tracking-tighter">DATA</div>
                  <p className="text-xs text-blue-200 font-medium uppercase tracking-widest">Cumulative Moat</p>
               </div>
               <div>
                  <div className="text-4xl font-black italic mb-2 tracking-tighter">TRUST</div>
                  <p className="text-xs text-blue-200 font-medium uppercase tracking-widest">Network Effect</p>
               </div>
            </div>
          </div>
          <div className="relative">
             <div className="aspect-square bg-white/10 rounded-full border border-white/20 backdrop-blur-xl flex items-center justify-center p-20 animate-subtle">
                <Database className="w-full h-full text-white/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="p-10 bg-white rounded-3xl shadow-2xl transform -rotate-6">
                      <ShieldCheck className="w-24 h-24 text-blue-600" />
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Footer / Final CTA */}
      <footer className="py-40 px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-32 mb-40">
            <div>
              <h2 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter mb-12 leading-none">
                ПРИЄДНАТИСЯ <br /> <span className="text-blue-600">ДО МІСІЇ</span>
              </h2>
              <p className="text-gray-500 text-lg font-light mb-16 max-w-sm">
                Ми будуємо не просто бізнес, а новий рівень прозорості для всієї індустрії.
              </p>
              <div className="flex flex-col gap-4">
                 {[
                   { l: 'ІНВЕСТОРАМ', d: 'mech.capital', h: 'https://mech.capital' },
                   { l: 'ПАРТНЕРАМ', d: 'mech.partners', h: 'https://mech.partners' },
                   { l: 'ПЛАТФОРМА', d: 'mechorbit.com', h: 'https://mechorbit.com' }
                 ].map((link, i) => (
                   <a key={i} href={link.h} target="_blank" className="os-card p-8 rounded-lg flex items-center justify-between group">
                      <span className="font-black text-xs tracking-widest uppercase italic">{link.l}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-[10px] text-gray-600 font-bold tracking-widest uppercase">{link.d}</span>
                        <ArrowRight className="w-4 h-4 text-blue-500 group-hover:translate-x-1 transition-transform" />
                      </div>
                   </a>
                 ))}
              </div>
            </div>
            <div className="flex flex-col justify-end">
               <div className="premium-glass p-16 rounded-2xl relative overflow-hidden group">
                  <div className="absolute -right-10 -bottom-10 opacity-5 group-hover:scale-110 transition-transform duration-1000">
                     <Rocket className="w-64 h-64" />
                  </div>
                  <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-8">МАЙБУТНЄ — <br /> ЦЕ ДАНІ</h3>
                  <p className="text-gray-500 text-sm font-light leading-relaxed mb-12">
                    Ринок уже дозрів: власники хочуть керування в цифрах, а не на відчуттях. Клієнти хочуть прозорості як стандарту. MECH робить це можливим сьогодні.
                  </p>
                  <div className="flex items-center gap-2 text-blue-500 text-[10px] font-black uppercase tracking-[0.4em]">
                     <CheckCircle2 className="w-4 h-4" /> Operational Ready
                  </div>
               </div>
            </div>
          </div>
          
          <div className="pt-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
             <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Rocket className="w-4 h-4 text-white" />
                </div>
                <span className="text-2xl font-black tracking-tighter uppercase italic">MECH<span className="text-blue-600">.BUSINESS</span></span>
             </div>
             
             <div className="flex gap-12 text-[10px] font-bold text-gray-600 uppercase tracking-widest">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Operational Docs</a>
             </div>
             
             <p className="text-[10px] text-gray-700 font-bold uppercase tracking-widest">
               © 2024 MECH.BUSINESS. КОЛИ МАЙБУТНЄ СТАЄ РЕАЛЬНІСТЮ.
             </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
