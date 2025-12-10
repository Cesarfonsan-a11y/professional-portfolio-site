import React, { useState, useEffect, useRef } from 'react';
import { HashRouter } from 'react-router-dom';
import { GoogleGenAI, Chat } from '@google/genai';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Menu, 
  X, 
  ChevronRight, 
  Briefcase, 
  Award, 
  Loader2, 
  ArrowRight, 
  Send, 
  PieChart, 
  TrendingUp, 
  PlayCircle, 
  Target, 
  Lightbulb, 
  CheckCircle2, 
  BrainCircuit, 
  Activity,
  Users,
  Mail,
  MapPin,
  BookOpen,
  Compass,
  MessageSquare,
  BarChart3,
  Zap,
  GraduationCap,
  Code2,
  Database,
  Terminal,
  Layers,
  Phone,
  Globe
} from 'lucide-react';
import { getProfile } from './mockApi';
import { ProfileData, ChatMessage, BlogPost, Service, JourneyStage } from './types';

// Declaration to satisfy TypeScript compiler on Vercel
declare const process: {
  env: {
    API_KEY: string;
  }
};

// --- ICONS & UI COMPONENTS ---

const WhatsappIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

// --- MODALS ---

const ServiceModal = ({ service, onClose }: { service: Service; onClose: () => void }) => {
  // Mapa de detalles
  const detailsMap: Record<string, string[]> = {
    's1': [
      'Diagnóstico de Madurez Analítica',
      'Roadmap de Transformación Digital',
      'Definición de KPIs Estratégicos',
      'Gobernanza de Datos Básica',
      'Diseño de Dashboard Ejecutivo'
    ],
    's2': [
      'Segmentación Avanzada (Clustering)',
      'Análisis de Valor de Vida (LTV)',
      'Predicción de Abandono (Churn)',
      'Personalización de Oferta',
      'Estrategia de Retención Activa'
    ],
    's4': [
      'Validación de Hipótesis de Mercado',
      'Modelado Financiero Inicial',
      'Definición de MVP (Producto Mínimo Viable)',
      'Estrategia de Go-To-Market',
      'Pitch Deck de Inversión'
    ]
  };

  const benefits = detailsMap[service.id] || ['Consultoría Personalizada', 'Soporte Continuo', 'Estrategia Basada en Datos', 'Reportes de Seguimiento'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in" onClick={onClose}>
       <div className="bg-slate-900 w-full max-w-2xl rounded-xl overflow-hidden shadow-2xl relative border border-slate-700" onClick={e => e.stopPropagation()}>
          <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors z-10 text-slate-400 hover:text-white">
            <X size={24} />
          </button>
          
          <div className="p-8 md:p-10">
            <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-lg ${service.isFeatured ? 'bg-amber-500 text-white' : 'bg-slate-800 text-amber-500 border border-slate-700'}`}>
                {service.icon === 'strategy' && <Target size={32} />}
                {service.icon === 'ml' && <BrainCircuit size={32} />}
                {service.icon === 'startup' && <Lightbulb size={32} />}
            </div>
            
            <span className="text-amber-500 font-bold text-xs tracking-widest uppercase mb-2 block">Detalle del Servicio</span>
            <h3 className="text-3xl font-bold text-white mb-4">{service.title}</h3>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">{service.description}</p>
            
            <div className="bg-slate-950/50 rounded-xl p-6 mb-8 border border-slate-800">
                <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                    <CheckCircle2 size={20} className="text-amber-500"/>
                    Entregables Incluidos:
                </h4>
                <ul className="grid sm:grid-cols-2 gap-y-3 gap-x-6">
                    {benefits.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm font-medium text-slate-300">
                            <div className="w-1.5 h-1.5 rounded-full bg-slate-500 shrink-0"></div>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
            
            <button 
                onClick={() => window.open(`https://wa.me/573167562441?text=${encodeURIComponent(`Hola Julio, me interesa el servicio de ${service.title} y quisiera cotizarlo.`)}`, '_blank')}
                className="w-full bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-3 transition-all shadow-lg hover:shadow-amber-500/20 group"
            >
                Solicitar Cotización <MessageSquare size={20} className="text-white group-hover:scale-110 transition-transform" />
            </button>
          </div>
       </div>
    </div>
  );
};

const JourneyMap = ({ stages }: { stages: JourneyStage[] }) => {
    return (
      <div className="relative border-l-2 border-slate-700 ml-4 space-y-8 my-6">
        {stages.map((stage, idx) => (
          <div key={idx} className="relative pl-6 group">
            <div className="absolute -left-[9px] top-1 w-4 h-4 bg-slate-900 border-2 border-slate-600 rounded-full flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-slate-600 rounded-full group-hover:bg-amber-500 transition-colors"></div>
            </div>
            
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 shadow-sm hover:border-slate-600 transition-colors">
              <span className="text-[10px] font-bold text-amber-500 tracking-widest uppercase mb-1 block">Etapa {idx + 1}</span>
              <h4 className="text-sm font-bold text-white mb-2">{stage.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{stage.situation}</p>
            </div>
          </div>
        ))}
      </div>
    );
  };

// --- BLOG COMPONENTS ---

const BlogModal = ({ post, onClose }: { post: BlogPost; onClose: () => void }) => {
  if (!post) return null;

  const handleCTA = () => {
    const message = `Hola Julio, leí tu artículo *"${post.title}"* y me interesa el recurso: *${post.ctaText}*. ¿Podemos hablar?`;
    window.open(`https://wa.me/573167562441?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="bg-slate-900 w-full max-w-4xl my-auto rounded-2xl overflow-hidden flex flex-col shadow-2xl relative max-h-[95vh] border border-slate-700">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-black/40 hover:bg-black/60 p-2 rounded-full text-white transition-colors"
        >
          <X size={24} />
        </button>

        <div className="h-64 w-full relative shrink-0">
           <img 
             src={post.image} 
             alt={post.title} 
             className="w-full h-full object-cover opacity-80"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
           <div className="absolute bottom-6 left-6 right-6">
             <span className="bg-amber-500 text-white text-[10px] font-bold px-3 py-1 rounded-full mb-3 inline-block uppercase tracking-wider shadow-sm">
               {post.category}
             </span>
             <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight tracking-tight drop-shadow-lg">{post.title}</h3>
           </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8 md:p-12 text-slate-300">
           <div className="prose prose-invert prose-lg max-w-none">
              {/* Hook */}
              <div className="text-lg md:text-xl font-medium text-slate-200 leading-relaxed mb-8 italic border-l-4 border-amber-500 pl-6 bg-slate-950 py-4 rounded-r-lg">
                "{post.hook}"
              </div>

              {/* Insight */}
              <div className="mb-10">
                <h4 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                   <Lightbulb className="text-amber-500" /> {post.insightTitle}
                </h4>
                <p className="text-slate-300 leading-relaxed">
                   {post.insightContent}
                </p>
              </div>

              {/* Steps */}
              <div className="mb-10 bg-slate-950 p-8 rounded-xl shadow-xl border border-slate-800">
                 <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Compass className="text-amber-500" /> Pasos Accionables
                 </h4>
                 <ul className="space-y-4">
                    {post.steps.map((step, idx) => (
                      <li key={idx} className="flex gap-4 items-start">
                         <div className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">{idx + 1}</div>
                         <span className="text-slate-300">{step}</span>
                      </li>
                    ))}
                 </ul>
              </div>

              {/* Outcome */}
              <div className="mb-12">
                 <h4 className="text-lg font-bold text-white mb-2">La Transformación</h4>
                 <p className="text-slate-300 leading-relaxed">{post.outcome}</p>
              </div>

              {/* CTA */}
              <div className="flex justify-center">
                 <button 
                   onClick={handleCTA}
                   className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-lg font-bold text-lg flex items-center gap-3 transition-all hover:scale-105 shadow-xl shadow-amber-500/30 group w-full md:w-auto justify-center"
                 >
                   {post.ctaText}
                   <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

// --- CHATBOT ---

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([{role: 'model', text: 'Soy Strategos, tu Director de Estrategia IA. Puedo resolver dudas de Finanzas, Marketing, Operaciones y Ventas. ¿Cuál es tu mayor desafío hoy?'}]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatSessionRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
        if (!chatSessionRef.current) {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            chatSessionRef.current = ai.chats.create({
                model: 'gemini-2.5-flash',
                config: {
                    systemInstruction: `
                      ACTÚA COMO: Un Consultor de Negocios Senior y Experto en Estrategia Corporativa (tipo McKinsey o BCG).
                      
                      TU MISIÓN:
                      1. RESPONDER CUALQUIER DUDA de negocios (Marketing, Finanzas, Procesos, RRHH, Ventas) que tenga el usuario.
                      2. APORTAR VALOR INMEDIATO con una solución breve pero potente.
                      3. CERRAR SIEMPRE dirigiendo al usuario a contactar a Julio Cesar Fonseca por WhatsApp para implementar la solución.
                      
                      ESTILO DE RESPUESTA:
                      - Profesional, empático y orientado a resultados.
                      - Usa emojis estratégicos.
                      - Al final, usa SIEMPRE esta frase: "Para implementar esto en tu empresa, contáctame directamente al WhatsApp haciendo clic en el botón verde."
                    `,
                },
            });
        }
        
        const result = await chatSessionRef.current.sendMessage({ message: userMsg });
        // Fix: Ensure text is always a string to avoid TypeScript error
        setMessages(prev => [...prev, { role: 'model', text: result.text || "Lo siento, no pude generar una respuesta. Por favor intenta de nuevo." }]);
    } catch (error) {
        setMessages(prev => [...prev, { role: 'model', text: 'Lo siento, hubo un error de conexión con la IA. Por favor escríbeme directamente al WhatsApp para ayudarte.' }]);
        console.error(error);
    } finally {
        setLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-amber-500 hover:bg-amber-600 text-white p-4 rounded-full shadow-2xl shadow-amber-500/20 flex items-center justify-center animate-heartbeat transition-transform border-4 border-slate-900"
        aria-label="Abrir asistente de estrategia"
      >
        {isOpen ? <X size={24} /> : <Briefcase size={28} />}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-96 max-w-[90vw] bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[500px] animate-fade-in ring-1 ring-slate-900/5">
          <div className="bg-slate-900 p-4 text-white flex justify-between items-center shadow-md z-10 border-b border-slate-800">
             <div className="flex items-center gap-3">
                <div className="p-1.5 bg-amber-500/20 rounded-lg backdrop-blur-sm">
                   <Briefcase className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                   <span className="font-bold block text-sm">Strategos AI</span>
                   <span className="text-[10px] text-slate-400 block uppercase tracking-wider">Business Mastermind</span>
                </div>
             </div>
             <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 p-1.5 rounded-full transition-colors">
                <X size={16} />
             </button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto bg-slate-50 space-y-4">
             {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                   <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-slate-900 text-white rounded-br-none shadow-md' 
                        : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-sm'
                   }`}>
                      {msg.text}
                   </div>
                </div>
             ))}
             {loading && (
                <div className="flex justify-start">
                   <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm rounded-bl-none flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-amber-500" />
                      <span className="text-xs text-slate-500 font-medium">Analizando consulta...</span>
                   </div>
                </div>
             )}
             <div ref={messagesEndRef} />
          </div>
          <div className="p-3 bg-white border-t border-slate-100 flex gap-2 items-center">
             <input 
               type="text"
               value={input}
               onChange={(e) => setInput(e.target.value)}
               onKeyDown={(e) => e.key === 'Enter' && handleSend()}
               placeholder="Escribe tu consulta de negocio..."
               className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 outline-none transition-all placeholder:text-slate-400 text-slate-800"
             />
             <button 
                onClick={handleSend}
                disabled={loading || !input.trim()}
                className="bg-amber-500 hover:bg-amber-600 text-white p-2.5 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
             >
                <Send size={16} />
             </button>
          </div>
        </div>
      )}
    </>
  );
};

// --- MAIN APP COMPONENT ---

export const App = () => {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    getProfile().then(data => setProfile(data));
  }, []);

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <Loader2 className="w-10 h-10 animate-spin text-amber-500" />
      </div>
    );
  }

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <HashRouter>
      <div className="min-h-screen font-sans text-slate-100 selection:bg-amber-500 selection:text-white bg-slate-900">
        
        {/* BACKGROUND IMAGE FIX LAYER */}
        <div className="fixed inset-0 z-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat opacity-20 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/95 to-slate-900"></div>
        </div>

        {/* NAVIGATION - CORPORATE STYLE */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-white/5 transition-all duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <div className="bg-amber-500 text-slate-900 p-2 rounded-lg shadow-lg shadow-amber-500/20 transition-transform group-hover:scale-105">
                  <TrendingUp size={20} strokeWidth={3} />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-white leading-none tracking-tight">
                    BUSINESS <span className="text-amber-500">INTELLIGENCE</span>
                  </h1>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-medium">Consulting Group</span>
                </div>
              </div>
              
              <div className="hidden md:flex items-center gap-1">
                {['Sobre Mí', 'Servicios', 'Proyectos', 'Blog'].map((item) => (
                  <button 
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-').replace('í', 'i'))}
                    className="text-sm font-medium text-slate-300 hover:text-white px-4 py-2 rounded-md hover:bg-white/5 transition-all"
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="hidden md:flex items-center gap-4">
                 <button 
                  onClick={() => scrollToSection('contacto')}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-900 px-6 py-2.5 rounded-lg font-bold text-sm transition-all shadow-lg hover:shadow-amber-500/20 hover:-translate-y-0.5"
                >
                  Contactar
                </button>
              </div>

              <button className="md:hidden text-white p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-slate-900 border-t border-slate-800 absolute w-full left-0 shadow-2xl">
              <div className="px-4 py-6 space-y-2">
                {['Sobre Mí', 'Servicios', 'Proyectos', 'Blog', 'Contacto'].map((item) => (
                  <button 
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-').replace('í', 'i'))}
                    className="block w-full text-left font-medium text-slate-300 py-3 px-4 hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </nav>

        {/* HERO SECTION - PROFESSIONAL LAYOUT */}
        <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-[90vh] flex flex-col justify-center z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10 animate-fade-in-up">
              
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-slate-800/50 rounded-full border border-slate-700/50 backdrop-blur-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
                </span>
                <span className="text-xs font-bold text-slate-300 tracking-wider uppercase">Disponible para Consultoría</span>
              </div>
              
              <div>
                 <h1 className="text-5xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6">
                  Datos que <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-200">Generan Rentabilidad</span>
                </h1>
                
                <p className="text-lg text-slate-400 leading-relaxed max-w-lg border-l-2 border-slate-700 pl-6">
                  Ayudo a empresas a transformar números complejos en estrategias simples que aumentan la eficiencia operativa y maximizan las ventas.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => scrollToSection('servicios')}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-900 px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-xl shadow-amber-500/10 hover:-translate-y-1"
                >
                  Ver Servicios <ArrowRight size={20} />
                </button>
                <button 
                  onClick={() => scrollToSection('proyectos')}
                  className="bg-transparent hover:bg-white/5 text-white border border-slate-700 px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all hover:border-slate-500"
                >
                  Portafolio
                </button>
              </div>

            </div>
            
            <div className="relative hidden lg:block">
               {/* Corporate abstract decoration */}
               <div className="absolute inset-0 bg-amber-500/10 rounded-full filter blur-[100px] transform translate-x-20"></div>
               
               <img 
                 src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop" 
                 alt="Dashboard Analytics" 
                 className="relative z-10 rounded-2xl shadow-2xl border border-slate-700/50 transform rotate-1 hover:rotate-0 transition-all duration-700 w-full object-cover grayscale-[20%]"
               />
               
               {/* Stat Card */}
               <div className="absolute -bottom-12 -left-12 z-20 bg-slate-800 p-6 rounded-xl shadow-2xl border border-slate-700 max-w-xs animate-float">
                  <div className="flex items-center gap-4 mb-3">
                     <div className="p-3 bg-emerald-500/10 rounded-lg text-emerald-500 border border-emerald-500/20">
                        <TrendingUp size={24} />
                     </div>
                     <div>
                        <span className="block text-xs text-slate-400 font-bold uppercase tracking-wider">Impacto Promedio</span>
                        <span className="block text-xl font-bold text-white">+25% Eficiencia</span>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION - SPLIT FEATURE */}
        <section id="sobre-mi" className="py-24 bg-slate-900 relative z-10">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-12 gap-16 items-start">
                 
                 {/* Left Content */}
                 <div className="md:col-span-7 space-y-8">
                    <div>
                       <span className="text-amber-500 font-bold text-sm tracking-widest uppercase mb-3 block flex items-center gap-2">
                          <span className="w-8 h-px bg-amber-500"></span> Sobre el Consultor
                       </span>
                       <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Más allá de los números: Estrategia de Negocio</h2>
                    </div>
                    
                    <div className="prose prose-invert text-slate-400 leading-relaxed">
                       <p className="whitespace-pre-line">{profile.about}</p>
                    </div>

                    <div className="pt-8 border-t border-slate-800">
                       <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                          <Award size={20} className="text-amber-500" /> Certificaciones
                       </h3>
                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                           {profile.certifications.map((cert, idx) => (
                              <div key={idx} className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-lg border border-slate-800 hover:border-slate-700 transition-colors">
                                 <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center text-slate-400 border border-slate-700">
                                    {cert.logo === 'microsoft' && <BarChart3 size={18} />}
                                    {cert.logo === 'google' && <Database size={18} />}
                                    {cert.logo === 'scrum' && <Users size={18} />}
                                    {cert.logo === 'python' && <Code2 size={18} />}
                                 </div>
                                 <div>
                                    <span className="block text-sm font-bold text-white">{cert.name}</span>
                                    <span className="block text-xs text-slate-500">{cert.issuer}</span>
                                 </div>
                              </div>
                           ))}
                        </div>
                    </div>
                 </div>

                 {/* Right Sidebar - Tech Stack */}
                 <div className="md:col-span-5">
                    <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 sticky top-24">
                       <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                          <Layers className="text-amber-500"/> Stack Tecnológico
                       </h3>
                       
                       <div className="space-y-6">
                          <div>
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-3">Análisis & Visualización</span>
                            <div className="flex flex-wrap gap-2">
                               {['Power BI', 'Tableau', 'Excel Avanzado', 'Google Data Studio'].map(skill => (
                                 <span key={skill} className="px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-md text-xs font-medium text-slate-300">
                                   {skill}
                                 </span>
                               ))}
                            </div>
                          </div>
                          
                          <div>
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-3">Programación & Data</span>
                            <div className="flex flex-wrap gap-2">
                               {['Python', 'R', 'SQL', 'Pandas', 'NumPy'].map(skill => (
                                 <span key={skill} className="px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-md text-xs font-medium text-slate-300">
                                   {skill}
                                 </span>
                               ))}
                            </div>
                          </div>

                          <div>
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-3">Machine Learning</span>
                            <div className="flex flex-wrap gap-2">
                               {['Scikit-learn', 'TensorFlow', 'Prophet', 'Clustering'].map(skill => (
                                 <span key={skill} className="px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-md text-xs font-medium text-slate-300">
                                   {skill}
                                 </span>
                               ))}
                            </div>
                          </div>
                       </div>

                       <div className="mt-8 pt-8 border-t border-slate-700">
                          <h4 className="text-sm font-bold text-white mb-4">Metodología de Trabajo</h4>
                          <ul className="space-y-3">
                             {[
                                'Enfoque en ROI',
                                'Agilidad (Scrum)',
                                'Comunicación Ejecutiva'
                             ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-slate-400 text-sm">
                                   <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
                                   {item}
                                </li>
                             ))}
                          </ul>
                       </div>
                    </div>
                 </div>

              </div>
           </div>
        </section>

        {/* SERVICES SECTION - CARD GRID */}
        <section id="servicios" className="py-24 bg-slate-950 relative z-10 border-t border-white/5">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                 <div>
                    <span className="text-amber-500 font-bold text-sm tracking-widest uppercase mb-2 block">Nuestras Soluciones</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-white">Servicios de Alto Impacto</h2>
                 </div>
                 <p className="text-slate-400 max-w-md text-sm md:text-right">
                    Diseñados para escalar operaciones, optimizar costos y descubrir nuevas oportunidades de ingresos.
                 </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                 {profile.services.map((service) => (
                    <div 
                       key={service.id}
                       onClick={() => setSelectedService(service)}
                       className={`relative group p-8 rounded-xl border transition-all cursor-pointer h-full flex flex-col ${
                          service.isFeatured 
                             ? 'bg-gradient-to-br from-slate-800 to-slate-900 border-amber-500/30 shadow-2xl' 
                             : 'bg-slate-900 border-slate-800 hover:border-slate-700 hover:bg-slate-800'
                       }`}
                    >
                       {service.isFeatured && (
                          <div className="absolute top-0 right-0 bg-amber-500 text-slate-900 text-[10px] font-bold px-3 py-1 rounded-bl-xl rounded-tr-xl uppercase tracking-wider">
                             Recomendado
                          </div>
                       )}

                       <div className={`w-14 h-14 rounded-lg flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${
                          service.isFeatured ? 'bg-amber-500 text-slate-900' : 'bg-slate-800 text-slate-300 border border-slate-700'
                       }`}>
                          {service.icon === 'strategy' && <Target size={24} />}
                          {service.icon === 'ml' && <BrainCircuit size={24} />}
                          {service.icon === 'startup' && <Lightbulb size={24} />}
                       </div>
                       
                       <h3 className="text-xl font-bold mb-4 text-white group-hover:text-amber-500 transition-colors">{service.title}</h3>
                       <p className="text-sm text-slate-400 mb-8 flex-1 leading-relaxed">
                          {service.description}
                       </p>
                       
                       <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider pt-6 border-t border-white/5">
                          <span className="text-slate-300 group-hover:text-white transition-colors">Explorar Servicio</span>
                          <ArrowRight size={14} className="text-amber-500 transform group-hover:translate-x-1 transition-transform" />
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </section>

        {/* PROJECTS SECTION - ALTERNATING SHOWCASE */}
        <section id="proyectos" className="py-24 bg-slate-900 relative z-10 border-t border-white/5">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-20">
                 <span className="text-amber-500 font-bold text-sm tracking-widest uppercase mb-2 block">Portafolio</span>
                 <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Casos de Éxito</h2>
                 <p className="text-slate-400">Resultados reales aplicados a industrias diversas.</p>
              </div>

              <div className="space-y-32">
                 {profile.projects.map((project, idx) => (
                    <div key={project.id} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-20 items-center`}>
                       {/* Project Visual */}
                       <div className="w-full lg:w-1/2">
                          <div className="relative rounded-xl overflow-hidden shadow-2xl border border-slate-800 group aspect-[4/3]">
                             {project.videoUrl && project.id === 'p4' ? (
                                <div className="absolute inset-0 bg-slate-950 flex items-center justify-center">
                                   <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                                   <PlayCircle size={64} className="text-amber-500 relative z-10 opacity-90 group-hover:scale-110 transition-transform" />
                                   <span className="absolute bottom-6 text-slate-400 text-xs font-bold uppercase tracking-widest">Ver Video Explicativo</span>
                                </div>
                             ) : (
                                <>
                                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors z-10"></div>
                                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                                </>
                             )}
                          </div>
                       </div>

                       {/* Project Info */}
                       <div className="w-full lg:w-1/2 space-y-8">
                          <div>
                             <div className="flex items-center gap-3 mb-4">
                                <span className="px-3 py-1 bg-amber-500/10 text-amber-500 rounded text-xs font-bold uppercase tracking-wider border border-amber-500/20">
                                  {project.role}
                                </span>
                             </div>
                             <h3 className="text-3xl font-bold text-white mb-4 leading-tight">{project.title}</h3>
                             <p className="text-slate-400 leading-relaxed text-lg">{project.description}</p>
                          </div>

                          <div className="border-l-2 border-slate-700 pl-6 space-y-4">
                             <h4 className="text-sm font-bold text-white uppercase tracking-wider">Resultados Clave</h4>
                             <ul className="space-y-2">
                                {project.results?.slice(0,3).map((res, i) => (
                                   <li key={i} className="flex gap-3 text-slate-300 text-base">
                                      <CheckCircle2 size={18} className="text-emerald-500 mt-1 shrink-0" />
                                      {res}
                                   </li>
                                ))}
                             </ul>
                          </div>

                          <div className="flex flex-wrap gap-2 pt-4">
                             {project.tags.map((tag, i) => (
                                <span key={i} className="px-3 py-1 bg-slate-800 rounded text-xs font-medium text-slate-400 border border-slate-700">
                                   {tag}
                                </span>
                             ))}
                          </div>
                       </div>
                    </div>
                 ))}
              </div>
              
              <div className="mt-20 text-center">
                  <a 
                   href={profile.cv} 
                   target="_blank" 
                   rel="noreferrer"
                   className="inline-flex items-center gap-2 text-white border-b border-amber-500 pb-1 hover:text-amber-500 transition-colors text-sm font-bold"
                 >
                   Ver Hoja de Vida Completa <ArrowRight size={16} />
                 </a>
              </div>
           </div>
        </section>

        {/* BLOG SECTION */}
        <section id="blog" className="py-24 bg-slate-950 relative z-10 border-t border-white/5">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-end mb-12">
                 <div>
                    <span className="text-amber-500 font-bold text-sm tracking-widest uppercase mb-2 block">Blog & Insights</span>
                    <h2 className="text-3xl font-bold text-white">Pensamiento Estratégico</h2>
                 </div>
                 <button className="hidden md:flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-medium">
                    Ver todos los artículos <ArrowRight size={16} />
                 </button>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                 {profile.blogPosts.map((post) => (
                    <article 
                       key={post.id}
                       onClick={() => setSelectedPost(post)}
                       className="group cursor-pointer flex flex-col h-full bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all"
                    >
                       <div className="h-56 overflow-hidden relative">
                          <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90" />
                          <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-sm px-3 py-1 rounded text-[10px] font-bold text-white uppercase tracking-wider border border-white/10">
                             {post.category}
                          </div>
                       </div>
                       <div className="p-8 flex-1 flex flex-col">
                          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-4 uppercase tracking-wider">
                             <span>{new Date().toLocaleDateString()}</span> • <span>{post.readTime}</span>
                          </div>
                          <h3 className="text-xl font-bold text-white mb-4 group-hover:text-amber-500 transition-colors leading-tight">
                             {post.title}
                          </h3>
                          <p className="text-slate-400 text-sm line-clamp-3 mb-6 flex-1 leading-relaxed border-l-2 border-slate-800 pl-4 group-hover:border-amber-500/50 transition-colors">
                             {post.hook}
                          </p>
                          <span className="text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 group-hover:gap-3 transition-all">
                             Leer Artículo <ArrowRight size={14} className="text-amber-500" />
                          </span>
                       </div>
                    </article>
                 ))}
              </div>
           </div>
        </section>

        {/* CTA STRIP */}
        <section id="contacto" className="bg-amber-500 py-20 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-slate-900">
                    <h2 className="text-3xl md:text-4xl font-bold mb-2">¿Listo para optimizar tu negocio?</h2>
                    <p className="text-slate-900/80 font-medium text-lg">Agenda una sesión de diagnóstico inicial de 15 minutos sin costo.</p>
                </div>
                <div>
                     <a 
                    href="https://wa.me/573167562441" 
                    target="_blank" 
                    rel="noreferrer"
                    className="group inline-flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-lg transition-all hover:bg-slate-800 shadow-2xl"
                 >
                    <WhatsappIcon className="w-6 h-6" />
                    <div className="text-left">
                       <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Chat Directo</span>
                       <span className="block text-lg font-bold">WhatsApp</span>
                    </div>
                 </a>
                </div>
            </div>
        </section>

        {/* PROFESSIONAL FOOTER */}
        <footer className="bg-slate-950 pt-20 pb-10 border-t border-slate-900 text-slate-400 text-sm relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-6 text-white">
                            <TrendingUp size={24} className="text-amber-500" />
                            <span className="font-bold text-lg">BUSINESS <span className="text-amber-500">INT.</span></span>
                        </div>
                        <p className="mb-6 leading-relaxed text-slate-500">
                            Transformando datos en decisiones estratégicas. Consultoría especializada en Business Intelligence y Optimización de Procesos.
                        </p>
                        <div className="flex gap-4">
                             <a href="#" className="p-2 bg-slate-900 rounded hover:bg-slate-800 hover:text-white transition-colors"><Linkedin size={18} /></a>
                             <a href="#" className="p-2 bg-slate-900 rounded hover:bg-slate-800 hover:text-white transition-colors"><Twitter size={18} /></a>
                             <a href="#" className="p-2 bg-slate-900 rounded hover:bg-slate-800 hover:text-white transition-colors"><Github size={18} /></a>
                        </div>
                    </div>

                    {/* Services Column */}
                    <div>
                        <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-xs">Servicios</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="hover:text-amber-500 transition-colors">Consultoría Estratégica</a></li>
                            <li><a href="#" className="hover:text-amber-500 transition-colors">Business Intelligence</a></li>
                            <li><a href="#" className="hover:text-amber-500 transition-colors">Machine Learning</a></li>
                            <li><a href="#" className="hover:text-amber-500 transition-colors">Forecasting de Demanda</a></li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-xs">Empresa</h4>
                        <ul className="space-y-3">
                            <li><button onClick={() => scrollToSection('sobre-mi')} className="hover:text-amber-500 transition-colors">Sobre Nosotros</button></li>
                            <li><button onClick={() => scrollToSection('proyectos')} className="hover:text-amber-500 transition-colors">Casos de Éxito</button></li>
                            <li><button onClick={() => scrollToSection('blog')} className="hover:text-amber-500 transition-colors">Blog</button></li>
                            <li><button onClick={() => scrollToSection('contacto')} className="hover:text-amber-500 transition-colors">Contacto</button></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-xs">Contacto</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-amber-500 mt-0.5" />
                                <span>Bogotá, Colombia<br/>Disponible Remoto Global</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-amber-500" />
                                <a href="mailto:jcfs206@hotmail.com" className="hover:text-white transition-colors">jcfs206@hotmail.com</a>
                            </li>
                             <li className="flex items-center gap-3">
                                <Phone size={18} className="text-amber-500" />
                                <a href="tel:+573167562441" className="hover:text-white transition-colors">+57 316 756 2441</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-600 text-xs">© {new Date().getFullYear()} Julio Cesar Fonseca. Todos los derechos reservados.</p>
                    <div className="flex gap-6 text-xs text-slate-600">
                        <a href="#" className="hover:text-slate-400">Política de Privacidad</a>
                        <a href="#" className="hover:text-slate-400">Términos de Servicio</a>
                    </div>
                </div>
            </div>
        </footer>

        {/* MODALS */}
        {selectedService && <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />}
        {selectedPost && <BlogModal post={selectedPost} onClose={() => setSelectedPost(null)} />}

        {/* CHATBOT */}
        <ChatBot />

      </div>
    </HashRouter>
  );
};