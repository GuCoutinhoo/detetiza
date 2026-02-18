
import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Bug, 
  Clock, 
  UserCheck, 
  PhoneCall, 
  MessageCircle, 
  CheckCircle2, 
  AlertTriangle, 
  Star,
  ChevronDown,
  ChevronUp,
  MapPin,
  Zap,
  ArrowRight,
  ShieldAlert,
  Sparkles,
  MousePointer2,
  Gift,
  Timer,
  HelpCircle,
  Info,
  Home,
  ShieldQuestion,
  Search
} from 'lucide-react';

// --- Types ---
interface Testimonial {
  name: string;
  city: string;
  text: string;
  role: string;
}

interface FAQItem {
  question: string;
  answer: string;
  icon: React.ReactNode;
  category: string;
}

// --- Components ---

const Navbar = () => (
  <header className="fixed top-0 left-0 right-0 z-[100] px-4 py-4">
    <nav className="max-w-7xl mx-auto glass-nav border border-emerald-100/30 shadow-2xl shadow-emerald-900/5 rounded-3xl py-3 px-6 md:px-10 flex justify-between items-center transition-all">
      <div className="flex items-center gap-3">
        <div className="emerald-gradient p-2 rounded-xl shadow-lg shadow-emerald-500/30">
          <ShieldCheck className="text-white w-5 h-5 md:w-6 md:h-6" />
        </div>
        <span className="text-lg md:text-xl font-extrabold tracking-tight text-emerald-900 uppercase">
          Elite <span className="text-emerald-600">Dedetizadora</span>
        </span>
      </div>
      
      <div className="hidden lg:flex items-center gap-10">
        <a href="#beneficios" className="text-sm font-bold text-slate-600 hover:text-emerald-600 transition-colors">Benefícios</a>
        <a href="#faq" className="text-sm font-bold text-slate-600 hover:text-emerald-600 transition-colors">Dúvidas</a>
        <a href="#quote" className="text-sm font-bold text-slate-600 hover:text-emerald-600 transition-colors">Orçamento</a>
      </div>

      <div className="flex items-center gap-4">
        <a 
          href="https://wa.me/5511999999999" 
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 md:px-8 py-2.5 md:py-3.5 rounded-2xl font-black transition-all text-xs md:text-sm shadow-xl shadow-emerald-600/30 hover:shadow-emerald-600/50 flex items-center gap-2 transform hover:-translate-y-0.5"
        >
          <MessageCircle size={18} fill="white" />
          <span>FALAR AGORA</span>
        </a>
      </div>
    </nav>
  </header>
);

const Hero = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden hero-gradient">
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      
      <div className="absolute top-0 right-0 w-[60%] h-[100%] bg-emerald-500/10 blur-[150px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[40%] h-[100%] bg-emerald-900/20 blur-[150px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-emerald-400/10 border border-emerald-400/20 backdrop-blur-md text-emerald-300 text-[11px] font-black px-5 py-2.5 rounded-full mb-8 uppercase tracking-widest shadow-xl">
              <Sparkles size={14} className="animate-spin-slow" />
              LÍDER EM PROTEÇÃO RESIDENCIAL NO BRASIL
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-[800] leading-[1.05] text-white mb-8 tracking-tighter text-balance">
              Proteção <span className="text-emerald-400">Invisível</span>, Segurança <span className="text-amber-400">Absoluta</span>.
            </h1>
            
            <p className="text-lg md:text-xl text-emerald-100/80 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Acabe com o perigo em minutos. Tecnologia de aplicação <span className="text-white font-black underline decoration-amber-400 underline-offset-4">Zero Odor</span> exclusiva para famílias com crianças e pets.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 md:gap-6">
              <a 
                href="https://wa.me/5511999999999" 
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-400 text-white px-12 py-6 rounded-[2rem] text-xl font-black transition-all shadow-2xl shadow-emerald-500/40 hover:-translate-y-1 active:scale-95"
              >
                <Zap size={24} fill="currentColor" /> 
                ORÇAMENTO VIA WHATSAPP
              </a>
              <a href="#beneficios" className="text-white/80 font-bold hover:text-white flex items-center gap-2 transition-colors">
                <MousePointer2 size={20} /> Conhecer Diferenciais
              </a>
            </div>

            <div className="mt-16 flex flex-wrap justify-center lg:justify-start items-center gap-8 opacity-90">
               <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-xl border border-white/10">
                 <CheckCircle2 className="text-emerald-400" size={18} />
                 <span className="text-xs font-black text-white uppercase tracking-widest">Inodoro</span>
               </div>
               <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-xl border border-white/10">
                 <CheckCircle2 className="text-emerald-400" size={18} />
                 <span className="text-xs font-black text-white uppercase tracking-widest">Pet Safe</span>
               </div>
               <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-xl border border-white/10">
                 <CheckCircle2 className="text-emerald-400" size={18} />
                 <span className="text-xs font-black text-white uppercase tracking-widest">Pós-Venda VIP</span>
               </div>
            </div>
          </div>

          <div className="relative group lg:block hidden">
            <div className="absolute -inset-10 bg-emerald-500/10 rounded-[5rem] rotate-3 blur-3xl group-hover:rotate-0 transition-transform duration-1000"></div>
            <div className="relative bg-emerald-900/60 p-4 rounded-[4rem] backdrop-blur-3xl border border-white/10 shadow-[0_0_100px_rgba(16,185,129,0.2)] overflow-hidden min-h-[550px]">
              {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-emerald-800/50 animate-pulse rounded-[3rem]">
                   <ShieldCheck size={64} className="text-emerald-400/30" />
                </div>
              )}
              <img 
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1600" 
                alt="Profissional da Elite Dedetizadora em ação" 
                className={`w-full h-[550px] object-cover rounded-[3rem] transition-all duration-1000 ${imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
                onLoad={() => setImageLoaded(true)}
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1581574204037-124d2ad70769?auto=format&fit=crop&q=80&w=1600';
                }}
              />
              <div className="absolute top-10 right-10 bg-amber-400 text-amber-950 px-6 py-3 rounded-2xl font-black shadow-2xl -rotate-6 transform hover:rotate-0 transition-transform cursor-default z-20">
                +15 ANOS DE LIDERANÇA
              </div>
              <div className="absolute bottom-12 left-12 right-12 bg-white p-8 rounded-[2.5rem] shadow-2xl z-20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 leading-none">Garantia Blindada</h4>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Selo de Proteção Ouro</p>
                  </div>
                </div>
                <p className="text-slate-600 font-medium text-sm">Se uma única praga aparecer em até 6 meses, refazemos tudo gratuitamente em 24h.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const PainSection = () => (
  <section className="py-24 md:py-32 bg-white relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h2 className="text-emerald-600 font-black uppercase tracking-[0.3em] text-[12px] mb-4">ALERTA SANITÁRIO</h2>
        <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          O que você não vê é o <span className="text-amber-500">maior risco.</span>
        </h3>
        <div className="w-24 h-1.5 bg-emerald-500 mx-auto mt-8 rounded-full"></div>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { 
            icon: <ShieldAlert className="text-red-500" />, 
            title: "Vírus Invisíveis",
            bg: "bg-red-50",
            border: "border-red-100",
            text: "Ratos e baratas carregam leptospirose e bactérias multirresistentes." 
          },
          { 
            icon: <AlertTriangle className="text-amber-500" />, 
            title: "Escorpiões Reais",
            bg: "bg-amber-50",
            border: "border-amber-100",
            text: "O Brasil registra recordes de acidentes fatais com aracnídeos no verão." 
          },
          { 
            icon: <Bug className="text-emerald-600" />, 
            title: "Destruição Térmica",
            bg: "bg-emerald-50",
            border: "border-emerald-100",
            text: "Cupins devoram a estrutura da sua casa de dentro para fora, sem sinais." 
          },
          { 
            icon: <Zap className="text-blue-500" />, 
            title: "Infestação Exponencial",
            bg: "bg-blue-50",
            border: "border-blue-100",
            text: "Um par de baratas pode gerar 300.000 descendentes em apenas 1 ano." 
          }
        ].map((item, i) => (
          <div key={i} className={`group p-10 rounded-[3rem] ${item.bg} border-2 ${item.border} card-hover transition-all duration-500`}>
            <div className="mb-8 bg-white p-5 rounded-3xl shadow-md w-fit group-hover:rotate-12 transition-transform">
              {React.cloneElement(item.icon as React.ReactElement, { size: 36 })}
            </div>
            <h4 className="text-2xl font-black text-slate-900 mb-4">{item.title}</h4>
            <p className="text-slate-600 font-bold leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const SocialProof = () => {
  const testimonials: Testimonial[] = [
    { 
      name: "Mariana Albuquerque", 
      role: "Mãe e Nutricionista",
      city: "São Paulo - SP", 
      text: "Eu estava desesperada com formigas no quarto do bebê. A Elite usou um gel importado que resolveu em 24h. Super seguro e sem cheiro!" 
    },
    { 
      name: "Henrique Vasconcelos", 
      role: "Proprietário de Restaurante",
      city: "Curitiba - PR", 
      text: "Para meu negócio, a higiene é tudo. O cronograma da Elite é impecável. Nunca mais tivemos problemas com fiscalização. Recomendo demais." 
    },
    { 
      name: "Fabiana Medeiros", 
      role: "Arquiteta",
      city: "Rio de Janeiro - RJ", 
      text: "Chamei para cupins em um móvel de época. Fizeram um trabalho cirúrgico. Recuperamos a peça e blindamos a casa toda." 
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-slate-900 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/10 rounded-full blur-[150px]"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-emerald-400 font-black uppercase tracking-[0.3em] text-[12px] mb-4">PROTEÇÃO APROVADA</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">O que dizem nossos clientes</h3>
          <div className="flex justify-center gap-1 text-amber-400 mt-6">
            {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={24} />)}
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-12 rounded-[3.5rem] flex flex-col justify-between hover:bg-white/10 transition-all duration-500 backdrop-blur-sm">
              <div className="mb-10">
                <p className="text-emerald-50/70 italic font-medium leading-relaxed text-lg">"{t.text}"</p>
              </div>
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center font-black text-xl border border-emerald-500/30">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h5 className="font-black text-white text-base leading-tight">{t.name}</h5>
                  <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] mt-1">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Benefits = () => (
  <section id="beneficios" className="py-24 md:py-32 bg-emerald-50/50">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-5">
          <h2 className="text-emerald-600 font-black uppercase tracking-[0.3em] text-[12px] mb-4">POR QUE SOMOS DIFERENTES?</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-8">
            Padrão de Proteção <span className="text-emerald-600 underline decoration-emerald-200 decoration-8 underline-offset-8">Hospitalar</span>.
          </h3>
          <p className="text-slate-600 font-bold leading-relaxed mb-10 text-lg">
            Utilizamos apenas formulações Bayer® e Basf® de última geração. Enquanto outros usam venenos genéricos, nós aplicamos ciência.
          </p>
          
          <div className="space-y-6">
            {[
              "Certificação ANVISA e ISO Ambiental.",
              "Técnicos com treinamento em biologia urbana.",
              "Mapeamento por sensores de movimento.",
              "Relatório digital de inspeção pós-visita."
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="bg-emerald-500 rounded-full p-1 shadow-lg shadow-emerald-500/20">
                  <CheckCircle2 className="text-white" size={16} />
                </div>
                <span className="font-black text-slate-800 uppercase tracking-tight text-sm">{text}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
          {[
            { icon: <ShieldCheck />, title: "Blindagem 6 Meses", desc: "Sua casa protegida o ano todo com garantias reais.", color: "bg-emerald-600" },
            { icon: <UserCheck />, title: "Seguro para Crianças", desc: "Aplicação focada onde seu filho não alcança.", color: "bg-amber-500" },
            { icon: <Clock />, title: "Pronto-Atendimento", desc: "Chegamos em até 4 horas em casos críticos.", color: "bg-blue-600" },
            { icon: <Zap />, title: "Tecnologia Inodora", desc: "Você nem vai notar que estivemos lá.", color: "bg-slate-900" }
          ].map((b, i) => (
            <div key={i} className="bg-white p-10 rounded-[3rem] shadow-xl shadow-emerald-900/5 hover:scale-[1.02] transition-transform border border-emerald-100/50">
              <div className={`${b.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-8 shadow-xl`}>
                {React.cloneElement(b.icon as React.ReactElement, { size: 32 })}
              </div>
              <h4 className="text-xl font-black text-slate-900 mb-3">{b.title}</h4>
              <p className="text-slate-500 font-bold text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const IrresistibleOffer = () => {
  const [timeLeft, setTimeLeft] = useState(3600); 

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <section id="offer" className="py-24 md:py-32 px-4 relative bg-white">
      <div className="max-w-6xl mx-auto overflow-hidden rounded-[4rem] shadow-[0_50px_100px_rgba(6,78,59,0.15)] border border-emerald-100">
        <div className="grid lg:grid-cols-12">
          <div className="lg:col-span-7 p-8 md:p-16 bg-white">
            <div className="flex items-center gap-3 text-emerald-600 font-black text-xs uppercase tracking-[0.3em] mb-8">
              <Gift size={20} className="animate-bounce" /> PACOTE ELITE DE BLINDAGEM
            </div>
            <h2 className="text-4xl md:text-6xl font-[900] text-slate-900 mb-8 tracking-tighter leading-[1.1]">
              O que você recebe ao agendar <span className="text-emerald-600">agora:</span>
            </h2>
            <div className="space-y-6 mb-10">
              {[
                { label: "Dedetização Profissional Bio-Safe", value: "20% OFF", highlight: true },
                { label: "Inspeção Técnica Termográfica", value: "Grátis (Economize R$ 190)", highlight: false },
                { label: "Certificado de Garantia Blindada", value: "Selo Ouro", highlight: false },
                { label: "Aplicação Inodora Importada", value: "Bayer/Basf", highlight: false }
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center p-5 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-emerald-200 transition-all">
                  <div className="flex items-center gap-4">
                    <CheckCircle2 className="text-emerald-500" size={24} />
                    <span className="font-bold text-slate-700">{item.label}</span>
                  </div>
                  <span className={`font-black text-sm px-4 py-1.5 rounded-full ${item.highlight ? 'bg-emerald-600 text-white shadow-lg' : 'text-emerald-600 bg-emerald-50'}`}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-6 p-6 bg-amber-50 rounded-3xl border border-amber-100">
              <div className="bg-amber-400 p-3 rounded-2xl text-amber-900">
                <ShieldCheck size={32} />
              </div>
              <div>
                <h4 className="font-black text-amber-900 leading-none mb-1">Garantia em Dobro</h4>
                <p className="text-xs font-bold text-amber-700/80 uppercase tracking-widest">Satisfação Total ou 100% de Reembolso</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 emerald-gradient p-12 md:p-16 flex flex-col justify-center text-center text-white relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[80px] -z-0"></div>
            
            <div className="relative z-10">
              <div className="flex justify-center mb-8">
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 inline-block">
                  <Timer className="mx-auto mb-2 text-amber-300" size={32} />
                  <div className="text-3xl font-black font-mono tracking-widest">
                    {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-widest mt-1 opacity-60">Tempo Restante</p>
                </div>
              </div>

              <h3 className="text-2xl font-black mb-4 tracking-tight">VAGAS LIMITADAS</h3>
              <p className="text-emerald-100 font-bold mb-10 leading-relaxed text-sm">
                Nossa equipe atende apenas 5 novas residências por dia com este pacote especial. Restam apenas 2 hoje.
              </p>

              <a 
                href="https://wa.me/5511999999999" 
                className="block w-full bg-white text-emerald-900 px-8 py-6 rounded-[2.5rem] text-xl font-[900] shadow-2xl shadow-black/20 hover:scale-105 transition-all mb-6 uppercase tracking-tighter"
              >
                AGENDAR AGORA
              </a>
              
              <div className="flex items-center justify-center gap-2 text-[11px] font-black uppercase tracking-widest text-emerald-100/60">
                <MapPin size={14} /> Sua região: Atendimento Ativo
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    { 
      category: "SEGURANÇA",
      icon: <UserCheck className="text-emerald-500" />,
      question: "O produto é perigoso para bebês ou animais de estimação?", 
      answer: "Utilizamos formulações Bio-Safe® exclusivas para ambientes hospitalares. O produto age no sistema nervoso de insetos, que é totalmente diferente do nosso. Após 30 minutos da aplicação, o ambiente já está 100% seguro para crianças engatinharem e pets brincarem." 
    },
    { 
      category: "CONFORTO",
      icon: <Zap className="text-amber-500" />,
      question: "Preciso sair de casa ou lavar os móveis depois?", 
      answer: "Não! Nossa tecnologia Zero Odor não deixa resíduos gordurosos nem cheiro forte. Você pode permanecer no imóvel durante a aplicação (exceto alérgicos severos). Não há necessidade de lavar pratos ou roupas após o serviço." 
    },
    { 
      category: "EFICÁCIA",
      icon: <Bug className="text-red-500" />,
      question: "Vocês eliminam aquelas baratas pequenas de cozinha?", 
      answer: "Sim! As 'francesinhas' (Blatella germanica) são resistentes a sprays comuns. Usamos iscas em gel com efeito dominó: uma barata consome, volta ao ninho e contamina toda a colônia. Eliminamos o problema na raiz." 
    },
    { 
      category: "PROCESSO",
      icon: <Clock className="text-blue-500" />,
      question: "Quanto tempo demora o serviço e a garantia?", 
      answer: "Uma residência padrão leva cerca de 40 a 60 minutos. A proteção começa imediatamente e oferecemos garantia real de 6 meses. Se aparecer um único inseto, voltamos e reaplicamos sem custo em até 24h." 
    },
    { 
      category: "PREPARAÇÃO",
      icon: <Home className="text-purple-500" />,
      question: "O que preciso fazer antes da equipe chegar?", 
      answer: "Pedimos apenas que afaste levemente os móveis das paredes (se possível) e guarde alimentos abertos. Nossa equipe cuida de todo o resto, incluindo o mapeamento dos focos de calor e umidade." 
    },
    { 
      category: "VALOR",
      icon: <ShieldQuestion className="text-slate-500" />,
      question: "Por que não usar veneno de supermercado?", 
      answer: "Venenos comuns apenas 'espantam' as pragas para dentro das paredes, piorando a infestação a longo prazo. Nosso serviço usa inibidores de crescimento que impedem a reprodução, quebrando o ciclo de vida dos invasores." 
    }
  ];

  return (
    <section id="faq" className="py-24 md:py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#065f46 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4">
            <div className="sticky top-32">
              <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 shadow-sm">
                <HelpCircle size={14} /> CENTRAL DE RESPOSTAS
              </div>
              <h2 className="text-4xl md:text-5xl font-[900] text-slate-900 leading-[1.1] mb-8 tracking-tighter">
                Dúvidas que eliminamos <span className="text-emerald-600">antes</span> da praga.
              </h2>
              <p className="text-slate-500 font-bold leading-relaxed mb-10">
                Transparência total é o nosso primeiro passo para proteger sua casa. Se não encontrar sua resposta aqui, nosso especialista está online.
              </p>
              <div className="p-8 bg-white rounded-[2.5rem] shadow-xl shadow-emerald-900/5 border border-emerald-100">
                <p className="font-black text-slate-900 mb-4 uppercase tracking-tight text-sm">Ainda com dúvida?</p>
                <a href="https://wa.me/5511999999999" className="flex items-center gap-3 text-emerald-600 font-black hover:gap-5 transition-all">
                  Fale com um técnico agora <ArrowRight size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 grid md:grid-cols-1 gap-6">
            {faqs.map((faq, i) => (
              <div 
                key={i} 
                className={`group rounded-[2.5rem] bg-white border-2 transition-all duration-300 ${openIndex === i ? 'border-emerald-500 shadow-2xl shadow-emerald-900/10' : 'border-white hover:border-emerald-100 shadow-lg shadow-slate-200/50'}`}
              >
                <button 
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-start gap-6 p-8 md:p-10 text-left transition-colors"
                >
                  <div className={`p-4 rounded-2xl transition-all duration-300 ${openIndex === i ? 'bg-emerald-600 text-white' : 'bg-slate-50 text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-500'}`}>
                    {React.cloneElement(faq.icon as React.ReactElement, { size: 28 })}
                  </div>
                  <div className="flex-grow pt-1">
                    <span className="text-[10px] font-black tracking-[0.2em] text-emerald-600/50 block mb-2 uppercase">{faq.category}</span>
                    <span className="text-xl md:text-2xl font-black text-slate-900 leading-tight block pr-8">{faq.question}</span>
                  </div>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all flex-shrink-0 mt-1 ${openIndex === i ? 'bg-emerald-100 text-emerald-600 rotate-180' : 'bg-slate-50 text-slate-300'}`}>
                     <ChevronDown size={20} />
                  </div>
                </button>
                {openIndex === i && (
                  <div className="px-8 md:px-10 pb-10 animate-fade-in">
                    <div className="pl-0 md:pl-[84px]">
                      <div className="w-full h-px bg-slate-100 mb-8"></div>
                      <p className="text-slate-600 font-bold leading-relaxed text-lg">
                        {faq.answer}
                      </p>
                      <div className="mt-8 flex items-center gap-3 bg-emerald-50/50 p-4 rounded-2xl border border-emerald-50/50">
                        <Info className="text-emerald-600 flex-shrink-0" size={18} />
                        <span className="text-[11px] font-black text-emerald-800 uppercase tracking-tight">Dica do Especialista:</span>
                        <span className="text-[11px] font-bold text-emerald-700/80 uppercase tracking-tight">Perfeito para quem tem rinite ou asma.</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => (
  <section id="quote" className="py-24 md:py-32 bg-slate-900 text-white relative overflow-hidden">
    <div className="absolute top-0 right-0 w-full h-full bg-emerald-600/5 -z-0"></div>
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-5xl md:text-7xl font-[900] mb-10 leading-[1] tracking-tighter">
            Sua família merece essa <span className="text-emerald-400">paz</span>.
          </h2>
          <p className="text-xl text-emerald-100/70 mb-12 leading-relaxed font-bold">
            Não espere a infestação fugir do controle. Clique no botão ao lado e receba um orçamento personalizado em menos de 2 minutos.
          </p>
          
          <div className="grid sm:grid-cols-2 gap-10">
             <div className="flex flex-col gap-4">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-emerald-400 border border-white/10 shadow-xl shadow-black/20">
                  <PhoneCall size={28} />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-black tracking-widest text-emerald-500/60 mb-1">PLANTÃO 24H</p>
                  <p className="text-2xl font-black text-white leading-none">0800-700-1010</p>
                </div>
             </div>
             <div className="flex flex-col gap-4">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-emerald-400 border border-white/10 shadow-xl shadow-black/20">
                  <MapPin size={28} />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-black tracking-widest text-emerald-500/60 mb-1">LOCALIZAÇÃO</p>
                  <p className="text-2xl font-black text-white leading-none">SP & Região</p>
                </div>
             </div>
          </div>
        </div>

        <div className="bg-white p-12 md:p-16 rounded-[4rem] shadow-[0_50px_100px_rgba(0,0,0,0.5)] border border-white/10">
          <h3 className="text-3xl font-black mb-10 text-slate-900 tracking-tight text-center">Fale com um Especialista</h3>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">NOME COMPLETO</label>
                <input type="text" className="w-full px-8 py-5 bg-slate-50 border-2 border-slate-100 rounded-3xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-slate-900 placeholder:text-slate-300" placeholder="Seu nome aqui" />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">WHATSAPP</label>
                <input type="tel" className="w-full px-8 py-5 bg-slate-50 border-2 border-slate-100 rounded-3xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-slate-900 placeholder:text-slate-300" placeholder="(11) 99999-9999" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">PRAGA ALVO</label>
              <select className="w-full px-8 py-5 bg-slate-50 border-2 border-slate-100 rounded-3xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-black text-slate-900 appearance-none cursor-pointer">
                <option>Baratas e Formigas</option>
                <option>Ratos e Roedores</option>
                <option>Escorpiões e Aranhas</option>
                <option>Cupins de Madeira/Solo</option>
                <option>Desinfecção Geral</option>
              </select>
            </div>
            <button className="w-full emerald-gradient hover:scale-[1.02] text-white font-black py-6 rounded-[2rem] text-xl shadow-2xl shadow-emerald-500/40 transition-all uppercase tracking-tighter">
              ENVIAR AGORA
            </button>
            <p className="text-center text-[10px] font-black text-slate-300 uppercase tracking-widest mt-8">
              PRIVACIDADE TOTAL • 100% SEGURO
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-white py-24 border-t border-slate-100 relative">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
        <div className="col-span-1 lg:col-span-1">
          <div className="flex items-center gap-3 mb-8">
            <div className="emerald-gradient p-2 rounded-xl shadow-lg shadow-emerald-500/20">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase text-emerald-900">Elite Dedetizadora</span>
          </div>
          <p className="text-sm leading-relaxed font-bold text-slate-400 mb-10 max-w-xs">
            Unindo ciência biológica e tecnologia de ponta para garantir o bem-estar da sua família e do seu patrimônio.
          </p>
          <div className="flex gap-4">
             <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all cursor-pointer shadow-sm"><Star size={20} /></div>
             <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all cursor-pointer shadow-sm"><ShieldCheck size={20} /></div>
          </div>
        </div>
        
        <div>
          <h4 className="text-slate-900 font-black uppercase tracking-widest text-[11px] mb-10">SOLUÇÕES</h4>
          <ul className="text-sm space-y-5 font-black text-slate-400">
            <li className="hover:text-emerald-600 transition-colors cursor-pointer flex items-center gap-3">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></div> Desinsetização 
            </li>
            <li className="hover:text-emerald-600 transition-colors cursor-pointer flex items-center gap-3">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></div> Desratização 
            </li>
            <li className="hover:text-emerald-600 transition-colors cursor-pointer flex items-center gap-3">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></div> Descupinização 
            </li>
            <li className="hover:text-emerald-600 transition-colors cursor-pointer flex items-center gap-3">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></div> Sanitização Hospitalar 
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-slate-900 font-black uppercase tracking-widest text-[11px] mb-10">QUALIDADE</h4>
          <ul className="text-sm space-y-5 font-black text-slate-400">
            <li>LICENÇA SANITÁRIA Nº 4410/24</li>
            <li>CERTIFICADO ISO 9001 AMBIENTAL</li>
            <li>SELOS ANVISA DE SEGURANÇA</li>
            <li>GARANTIA POR ESCRITO</li>
          </ul>
        </div>

        <div>
          <h4 className="text-slate-900 font-black uppercase tracking-widest text-[11px] mb-10">ATENDIMENTO</h4>
          <ul className="text-sm space-y-5 font-black text-slate-400">
            <li className="flex items-center gap-4 group cursor-pointer">
              <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all"><PhoneCall size={18} /></div> 
              0800-700-1010
            </li>
            <li className="flex items-center gap-4 group cursor-pointer">
              <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all"><MapPin size={18} /></div> 
              Presença Nacional
            </li>
            <li className="flex items-center gap-4 group cursor-pointer">
              <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all"><Clock size={18} /></div> 
              Sempre Online
            </li>
          </ul>
        </div>
      </div>
      
      <div className="pt-12 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-8">
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300">
          © {new Date().getFullYear()} Elite Dedetizadora • Todos os direitos reservados
        </p>
        <div className="flex gap-10 text-[10px] font-black uppercase tracking-[0.3em] text-slate-300">
          <a href="#" className="hover:text-emerald-600 transition-colors">POLÍTICA DE PRIVACIDADE</a>
          <a href="#" className="hover:text-emerald-600 transition-colors">TERMOS DE USO</a>
        </div>
      </div>
    </div>
  </footer>
);

const WhatsAppFloating = () => (
  <a 
    href="https://wa.me/5511999999999" 
    className="fixed bottom-8 right-8 md:bottom-12 md:right-12 z-[110] bg-[#25D366] text-white p-5 md:p-6 rounded-[2.5rem] shadow-[0_20px_50px_rgba(37,211,102,0.4)] hover:scale-110 active:scale-95 transition-all group"
    aria-label="WhatsApp"
  >
    <MessageCircle size={36} fill="white" className="group-hover:rotate-12 transition-transform" />
    <span className="absolute -top-1 -right-1 block h-5 w-5 rounded-full bg-red-500 ring-4 ring-white shadow-lg animate-pulse"></span>
  </a>
);

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-emerald-600 selection:text-white">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <PainSection />
        <SocialProof />
        <Benefits />
        <IrresistibleOffer />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
