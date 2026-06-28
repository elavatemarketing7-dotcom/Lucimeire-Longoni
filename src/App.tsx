import React, { useState, useEffect, useRef } from "react";
import { 
  Sparkles, 
  Heart, 
  MapPin, 
  MessageCircle, 
  Instagram, 
  CheckCircle2, 
  ArrowRight, 
  X, 
  ChevronRight, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Award, 
  ShieldCheck, 
  Clock, 
  Check, 
  ChevronLeft, 
  User, 
  Menu,
  HelpCircle,
  ThumbsUp,
  ExternalLink
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { 
  EXPERT_INFO, 
  QUIZ_QUESTIONS, 
  GALLERY_BEFORE_AFTER, 
  GALLERY_LOVE_HARMONY, 
  PATIENT_REVIEWS, 
  TRUST_CARDS, 
  FAQS,
  Question
} from "./types";

// Reusable Auto-Scrolling Infinite Carousel Component
interface AutoScrollContainerProps {
  children: React.ReactNode[];
  speed?: number; // Pixels per frame (0.5 to 1.5 is standard)
  gapClass?: string;
}

function AutoScrollContainer({ children, speed = 0.6, gapClass = "gap-4 md:gap-6" }: AutoScrollContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || children.length === 0) return;

    let animationId: number;
    let currentScroll = container.scrollLeft;

    const step = () => {
      if (!container) return;

      if (!isHovered) {
        currentScroll += speed;
        
        // Since content is duplicated, the half point of scrollWidth is exactly the original set's width
        const halfWidth = container.scrollWidth / 2;
        if (currentScroll >= halfWidth) {
          currentScroll -= halfWidth;
        }
        container.scrollLeft = currentScroll;
      } else {
        currentScroll = container.scrollLeft;
      }

      animationId = requestAnimationFrame(step);
    };

    animationId = requestAnimationFrame(step);

    const handleScroll = () => {
      if (container) {
        currentScroll = container.scrollLeft;
      }
    };
    container.addEventListener("scroll", handleScroll);

    return () => {
      cancelAnimationFrame(animationId);
      container?.removeEventListener("scroll", handleScroll);
    };
  }, [isHovered, speed, children.length]);

  const duplicatedChildren = [...children, ...children];

  return (
    <div className="relative w-full overflow-hidden my-4 py-2">
      {/* Premium dark fade gradients on both edges */}
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none"></div>

      <div
        ref={containerRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={() => setIsHovered(true)}
        onTouchEnd={() => setIsHovered(false)}
        className={`flex overflow-x-auto py-3 px-16 select-none scrollbar-none snap-none [&::-webkit-scrollbar]:hidden ${gapClass}`}
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {duplicatedChildren.map((child, idx) => (
          <div key={idx} className="shrink-0 transform transition-transform duration-300">
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  // Navigation Menu Active Section State
  const [activeSection, setActiveSection] = useState("home");
  
  // Quiz Overlay States
  const [isQuizOpen, setIsQuizOpen] = useState(true);
  const [quizStep, setQuizStep] = useState<"welcome" | "questions" | "analyzing" | "result">("welcome");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isQuizTransitioning, setIsQuizTransitioning] = useState(false);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [analysisMessage, setAnalysisMessage] = useState("Analisando suas respostas...");

  // Lightbox State
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Video State
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Mobile menu (optional, but let's keep navigation simple and scrollable)
  const [scrolled, setScrolled] = useState(false);

  // Monitor scroll for sticky header shadows and active sections
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ["sobre", "provas", "harmonizacao", "localizacao", "contato"];
      const scrollPosition = window.scrollY + 150;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Quiz analyzing loading simulation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (quizStep === "analyzing") {
      setAnalysisProgress(0);
      const messages = [
        "Analisando suas respostas...",
        "Cruzando dados anatômicos de rejuvenescimento...",
        "Avaliando nível de naturalidade facial ideal...",
        "Verificando compatibilidade com o Método Longoni...",
        "Ajustando plano estético exclusivo..."
      ];
      
      let messageIdx = 0;
      interval = setInterval(() => {
        setAnalysisProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setQuizStep("result");
            }, 300);
            return 100;
          }
          
          // Rotate messages
          if (prev > 0 && prev % 25 === 0 && messageIdx < messages.length - 1) {
            messageIdx++;
            setAnalysisMessage(messages[messageIdx]);
          }
          
          return prev + 2;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [quizStep]);

  // Scroll to section function
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  // Video handlers
  const togglePlayVideo = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(err => {
          console.log("Autoplay / Play prevented: ", err);
        });
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  const toggleMuteVideo = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isVideoMuted;
      setIsVideoMuted(!isVideoMuted);
    }
  };

  // Format WhatsApp Link based on answers
  const getWhatsAppQuizLink = (isDirect = false) => {
    if (isDirect) {
      return EXPERT_INFO.whatsappUrl;
    }
    
    // Format answers text
    let answersText = "";
    QUIZ_QUESTIONS.forEach((q) => {
      const answerKey = answers[q.id];
      const option = q.options.find(o => o.key === answerKey);
      answersText += `• *${q.text}*\n  R: ${option ? option.text : "Não respondida"}\n\n`;
    });

    const baseText = `Olá, Dra. Lucimeire! Realizei a minha Avaliação Facial e o meu resultado foi COMPATÍVEL com o seu método. Gostaria de agendar minha consulta personalizada!\n\n*Minhas Respostas:*\n${answersText}`;
    const encodedText = encodeURIComponent(baseText);
    return `https://api.whatsapp.com/send/?phone=5565999653079&text=${encodedText}&type=phone_number&app_absent=0`;
  };

  const handleSelectOption = (questionId: number, optionKey: string) => {
    if (isQuizTransitioning) return;
    setIsQuizTransitioning(true);

    setAnswers(prev => ({ ...prev, [questionId]: optionKey }));
    
    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setTimeout(() => {
        setCurrentQuestionIndex(prev => prev + 1);
        setIsQuizTransitioning(false);
      }, 200);
    } else {
      setTimeout(() => {
        setQuizStep("analyzing");
        setIsQuizTransitioning(false);
      }, 200);
    }
  };

  const handlePrevQuestion = () => {
    if (isQuizTransitioning) return;
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-gray-200 font-sans selection:bg-gold-500 selection:text-black overflow-x-hidden">
      
      {/* 1. QUIZ OVERLAY (Overlaid on top of the main site with backdrop blur) */}
      <AnimatePresence>
        {isQuizOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-hidden bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 md:p-6"
            id="quiz-overlay"
          >
            {/* The name of the hero is always visible on the top of the quiz */}
            <div className="text-center px-4 mb-4 shrink-0">
              <span className="font-serif text-base md:text-lg tracking-[0.2em] uppercase text-gold-300 font-semibold drop-shadow-md">
                {EXPERT_INFO.name}
              </span>
              <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-zinc-500 mt-1">
                Harmonização Facial de Alta Performance
              </p>
            </div>

            {/* QUIZ CONTAINER - Compact and highly mobile-first optimized */}
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="w-full max-w-md max-h-[85vh] sm:max-h-[82vh] flex flex-col bg-gradient-to-b from-[#0D0D0D] to-[#050505] border border-gold-500/20 rounded-2xl shadow-2xl overflow-hidden"
            >
              
              {/* Top bar with the floating Hero Photo in a gold-accented frame */}
              <div className="relative p-4 pt-5 border-b border-gold-500/10 bg-[#0D0D0D]/80 flex flex-col items-center shrink-0">
                
                {/* Floating photo of the expert in a beautiful luxury frame */}
                <div className="relative mb-1.5">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gold-400 shadow-lg shadow-gold-500/20 relative">
                    <img 
                      src={EXPERT_INFO.photos.primary} 
                      alt={EXPERT_INFO.name} 
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 bg-green-500 w-3 h-3 rounded-full border-2 border-[#0D0D0D] flex items-center justify-center" title="Doutora Online">
                    <span className="w-1 h-1 bg-white rounded-full animate-pulse"></span>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-[10px] text-gold-400 tracking-wider uppercase font-medium">Avaliação Facial Exclusiva</p>
                </div>
              </div>

              {/* QUIZ STEP: WELCOME */}
              {quizStep === "welcome" && (
                <div className="p-4 sm:p-5 text-center space-y-4 overflow-y-auto flex-1 scrollbar-none">
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-base sm:text-lg md:text-xl text-white font-medium leading-relaxed">
                      Descubra qual tratamento do meu método é perfeito para você.
                    </h3>
                    <p className="text-[11px] sm:text-xs text-gray-400 leading-relaxed">
                      Em menos de 1 minuto, nosso assistente virtual traçará um pré-diagnóstico personalizado com base nos seus objetivos de rejuvenescimento e naturalidade.
                    </p>
                  </div>

                  <div className="space-y-2 pt-1">
                    <button
                      onClick={() => setQuizStep("questions")}
                      id="btn-start-quiz"
                      className="w-full py-2.5 px-4 bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-black font-semibold rounded-xl transition duration-300 shadow-lg shadow-gold-500/20 flex items-center justify-center gap-2 text-xs transform active:scale-[0.98]"
                    >
                      <span>Iniciar Minha Avaliação</span>
                      <ArrowRight size={14} />
                    </button>

                    <button
                      onClick={() => {
                        setIsQuizOpen(false);
                      }}
                      id="btn-direct-site"
                      className="w-full py-2 px-4 bg-white/5 hover:bg-white/10 text-gray-300 font-medium rounded-xl transition duration-300 text-[11px] border border-white/10 transform active:scale-[0.98]"
                    >
                      Pular Avaliação e Ir para o Site
                    </button>

                    <a
                      href={EXPERT_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 px-4 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] font-semibold rounded-xl transition duration-300 text-[11px] flex items-center justify-center gap-2 border border-[#25D366]/20"
                    >
                      <MessageCircle size={14} />
                      <span>Falar Direto no WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}

              {/* QUIZ STEP: QUESTIONS */}
              {quizStep === "questions" && QUIZ_QUESTIONS[currentQuestionIndex] && (
                <div className="p-4 sm:p-5 space-y-3 overflow-y-auto flex-1 scrollbar-none">
                  {/* Progress Indicators */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[8px] sm:text-[9px] text-gray-400 uppercase tracking-widest font-semibold">
                      <div className="flex items-center gap-1">
                        {currentQuestionIndex > 0 && (
                          <button 
                            onClick={handlePrevQuestion}
                            className="p-1 hover:text-gold-400 transition"
                          >
                            <ChevronLeft size={12} />
                          </button>
                        )}
                        <span>Pergunta {currentQuestionIndex + 1} de {QUIZ_QUESTIONS.length}</span>
                      </div>
                      <span className="text-gold-400">{Math.round(((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100)}%</span>
                    </div>
                    {/* Golden Progress Bar */}
                    <div className="h-0.5 bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-gold-600 to-gold-400 transition-all duration-300"
                        style={{ width: `${((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Question Title */}
                  <h4 className="font-serif text-xs sm:text-sm text-white leading-relaxed font-medium min-h-[36px] flex items-center">
                    {QUIZ_QUESTIONS[currentQuestionIndex].text}
                  </h4>

                  {/* Options List */}
                  <div className="space-y-1.5">
                    {QUIZ_QUESTIONS[currentQuestionIndex].options.map((option) => (
                      <button
                        key={option.key}
                        onClick={() => handleSelectOption(QUIZ_QUESTIONS[currentQuestionIndex].id, option.key)}
                        className={`w-full text-left py-2.5 px-3 rounded-lg border transition-all duration-200 flex items-center gap-2.5 group transform active:scale-[0.99] ${
                          answers[QUIZ_QUESTIONS[currentQuestionIndex].id] === option.key
                            ? "border-gold-400 bg-gold-500/10 text-white shadow-lg shadow-gold-500/5"
                            : "border-white/10 bg-white/[0.02] hover:border-gold-500/30 hover:bg-white/[0.04] text-gray-300"
                        }`}
                      >
                        <span className={`w-4.5 h-4.5 rounded-md flex items-center justify-center text-[10px] font-bold shrink-0 transition-colors ${
                          answers[QUIZ_QUESTIONS[currentQuestionIndex].id] === option.key
                            ? "bg-gold-400 text-black"
                            : "bg-white/5 text-gray-400 group-hover:bg-gold-500/20 group-hover:text-gold-300"
                        }`}>
                          {option.key}
                        </span>
                        <span className="text-[11px] sm:text-xs leading-normal font-medium">{option.text}</span>
                      </button>
                    ))}
                  </div>

                  {/* Option to skip and enter the site */}
                  <div className="pt-0.5 flex justify-center">
                     <button
                       onClick={() => setIsQuizOpen(false)}
                       className="text-[8px] uppercase tracking-widest text-gray-500 hover:text-gold-400 transition"
                     >
                       Pular quiz e visitar site completo
                     </button>
                  </div>
                </div>
              )}

              {/* QUIZ STEP: ANALYZING LOADING BAR */}
              {quizStep === "analyzing" && (
                <div className="p-4 sm:p-5 text-center space-y-4 overflow-y-auto flex-1 scrollbar-none">
                  <div className="py-2 flex flex-col items-center justify-center">
                    {/* Interactive pulse circular animation */}
                    <div className="relative w-14 h-14 mb-3">
                      <div className="absolute inset-0 rounded-full border-2 border-gold-400/20 animate-ping"></div>
                      <div className="absolute inset-1.5 rounded-full border border-gold-400/40 animate-pulse"></div>
                      <div className="absolute inset-3 rounded-full bg-gradient-to-tr from-gold-600 to-gold-400 flex items-center justify-center shadow-lg shadow-gold-500/20">
                        <Sparkles size={18} className="text-black animate-spin-slow" />
                      </div>
                    </div>

                    <h4 className="font-serif text-sm sm:text-base text-white font-medium">
                      {analysisMessage}
                    </h4>
                    <p className="text-[10px] text-gray-400 mt-1">
                      Aguarde enquanto desenhamos sua rota estética...
                    </p>
                  </div>

                  {/* Analyzing progress bar */}
                  <div className="space-y-1">
                    <div className="h-0.5 bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-gold-600 to-gold-400 transition-all duration-100"
                        style={{ width: `${analysisProgress}%` }}
                      ></div>
                    </div>
                    <span className="text-[10px] text-gold-400 font-mono font-semibold">{analysisProgress}%</span>
                  </div>
                </div>
              )}

              {/* QUIZ STEP: RESULT (Highly persuasive, compacted for mobile) */}
              {quizStep === "result" && (
                <div className="p-4 sm:p-5 text-center space-y-3 overflow-y-auto flex-1 scrollbar-none">
                  {/* Result Header Badge */}
                  <div className="inline-flex items-center gap-1.5 py-0.5 px-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-[8px] sm:text-[9px] uppercase tracking-widest font-bold shrink-0">
                    <CheckCircle2 size={10} />
                    <span>Perfil Compatível. Você é a Paciente ideal.</span>
                  </div>

                  {/* Result statement */}
                  <div className="space-y-0.5 shrink-0">
                    <p className="text-[11px] sm:text-xs text-gray-300 leading-relaxed font-medium">
                      "Com base nas suas respostas, o Método da <span className="text-gold-300 font-semibold">{EXPERT_INFO.name}</span> consegue entregar exatamente a naturalidade e segurança que você procura."
                     </p>
                  </div>

                  {/* Persuasive three buttons in same design format */}
                  <div className="space-y-1.5 pt-1 shrink-0">
                    <a
                      href={getWhatsAppQuizLink(false)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 px-3 bg-[#25D366] hover:bg-[#20ba56] text-black font-bold rounded-xl transition duration-300 flex items-center justify-center gap-1.5 text-[10px] shadow-lg shadow-[#25D366]/20 transform active:scale-[0.98]"
                    >
                      <MessageCircle size={13} />
                      <span>1 - ENVIAR MINHA AVALIAÇÃO À DRA</span>
                    </a>

                    <a
                      href={getWhatsAppQuizLink(true)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 px-3 bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-black font-bold rounded-xl transition duration-300 flex items-center justify-center gap-1.5 text-[10px] shadow-lg shadow-gold-500/20 transform active:scale-[0.98]"
                    >
                      <Sparkles size={12} />
                      <span>2 - CHAMAR NO WHATSAPP SEM COMPROMISSO</span>
                    </a>

                    <button
                      onClick={() => {
                        setIsQuizOpen(false);
                      }}
                      className="w-full py-1.5 px-3 bg-white/5 hover:bg-white/10 text-gray-300 font-semibold rounded-xl transition duration-300 text-[9px] border border-white/10 transform active:scale-[0.98]"
                    >
                      3 - NÃO ENVIAR E CONTINUAR NO SITE
                    </button>
                  </div>
                </div>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* 2. STICKY BRAND HEADER & TICKER */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? "bg-[#050505]/95 shadow-lg border-b border-white/5 backdrop-blur-md" : "bg-transparent"}`}>
        
        {/* Luxury top ticker / slow scrolling indicator marquee */}
        <div className="bg-gradient-to-r from-gold-950 via-gold-900 to-gold-950 py-1.5 overflow-hidden border-b border-gold-500/20">
          <div className="animate-marquee whitespace-nowrap flex gap-8 text-[9px] tracking-[0.2em] uppercase text-gold-200 font-semibold">
            <span>Naturalidade Exclusiva •</span>
            <span>Segurança Médica •</span>
            <span>Avaliação Anatômica Individualizada •</span>
            <span>Dra. Lucimeire Longoni •</span>
            <span>Harmonização Facial Sem Exageros •</span>
            
            <span>Naturalidade Exclusiva •</span>
            <span>Segurança Médica •</span>
            <span>Avaliação Anatômica Individualizada •</span>
            <span>Dra. Lucimeire Longoni •</span>
            <span>Harmonização Facial Sem Exageros •</span>
          </div>
        </div>

        {/* Header content and Horizontal Navigation (Prompt 2: Logradouro) */}
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-col md:flex-row items-center justify-between gap-3">
          
          <div className="flex items-center justify-between w-full md:w-auto">
            <div className="flex items-center gap-2.5">
              <span className="font-serif text-base tracking-[0.15em] uppercase font-bold text-white">
                DRA. LUCIMEIRE LONGONI
              </span>
            </div>
            
            {/* Show Quick Quiz reopen button if they closed it */}
            {!isQuizOpen && (
              <button 
                onClick={() => {
                  setQuizStep("welcome");
                  setIsQuizOpen(true);
                }}
                className="md:hidden flex items-center gap-1.5 py-1 px-3 bg-gold-500/10 hover:bg-gold-500/20 border border-gold-500/30 rounded-full text-gold-300 text-[10px] uppercase tracking-widest font-semibold transition"
              >
                <Sparkles size={10} className="animate-pulse" />
                <span>Quiz</span>
              </button>
            )}
          </div>

          {/* HORIZONTAL NAV (Logradouro passando devagar / touch scroll) */}
          <nav className="w-full md:w-auto overflow-x-auto scrollbar-none py-1 flex items-center gap-1 md:gap-2 px-1 border-t border-white/5 md:border-0 justify-start md:justify-end">
            <button 
              onClick={() => scrollToSection("sobre")}
              className={`px-3 py-1.5 rounded-full text-[11px] font-medium uppercase tracking-wider whitespace-nowrap transition-all ${
                activeSection === "sobre" ? "bg-gold-500 text-black shadow-md shadow-gold-500/10" : "text-gray-400 hover:text-white"
              }`}
            >
              Sobre Mim
            </button>
            <button 
              onClick={() => scrollToSection("provas")}
              className={`px-3 py-1.5 rounded-full text-[11px] font-medium uppercase tracking-wider whitespace-nowrap transition-all ${
                activeSection === "provas" ? "bg-gold-500 text-black shadow-md shadow-gold-500/10" : "text-gray-400 hover:text-white"
              }`}
            >
              Prova Visual
            </button>
            <button 
              onClick={() => scrollToSection("harmonizacao")}
              className={`px-3 py-1.5 rounded-full text-[11px] font-medium uppercase tracking-wider whitespace-nowrap transition-all ${
                activeSection === "harmonizacao" ? "bg-gold-500 text-black shadow-md shadow-gold-500/10" : "text-gray-400 hover:text-white"
              }`}
            >
              Harmonização de ❤️
            </button>
            <button 
              onClick={() => scrollToSection("localizacao")}
              className={`px-3 py-1.5 rounded-full text-[11px] font-medium uppercase tracking-wider whitespace-nowrap transition-all ${
                activeSection === "localizacao" ? "bg-gold-500 text-black shadow-md shadow-gold-500/10" : "text-gray-400 hover:text-white"
              }`}
            >
              Onde nos Encontrar
            </button>
            <button 
              onClick={() => scrollToSection("contato")}
              className={`px-3 py-1.5 rounded-full text-[11px] font-medium uppercase tracking-wider whitespace-nowrap transition-all ${
                activeSection === "contato" ? "bg-gold-500 text-black shadow-md shadow-gold-500/10" : "text-gray-400 hover:text-white"
              }`}
            >
              Contato
            </button>
          </nav>

        </div>
      </header>


      {/* 3. HERO SECTION (Dobra Principal) */}
      <section className="relative overflow-hidden pt-6 pb-16 md:py-24 bg-[#050505]" id="home">
        
        {/* Subtle decorative lights */}
        <div className="absolute top-1/4 right-0 w-[300px] h-[300px] bg-gold-600/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-1/3 left-0 w-[250px] h-[250px] bg-emerald-500/3 rounded-full blur-[80px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left side text / CTA */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left order-2 lg:order-1">
              
              <div className="inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full bg-gold-500/10 border border-gold-400/20 text-gold-300 text-xs tracking-wider uppercase font-semibold">
                <Sparkles size={12} className="animate-pulse" />
                <span>Especialista em Naturalidade Facial</span>
              </div>

              <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl text-white font-medium tracking-tight leading-[1.15]">
                Eu sou a <br className="hidden md:inline" />
                <span className="text-gold-300 font-semibold bg-gradient-to-r from-gold-300 to-gold-100 bg-clip-text text-transparent">
                  Dra. Lucimeire Longoni
                </span>
              </h1>

              <p className="text-sm md:text-base text-zinc-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Desenvolvo tratamentos faciais sob medida focados na naturalidade, restaurando sua juventude e contornos originais sem fórmulas genéricas ou transformações artificiais. Descubra a sua versão mais radiante e autoconfiante de forma totalmente segura.
              </p>

              {/* CTAs */}
              <div className="space-y-4 max-w-md mx-auto lg:mx-0 pt-2">
                <a
                  href={EXPERT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 px-6 bg-[#25D366] hover:bg-[#20ba56] text-black font-bold rounded-xl transition duration-300 flex items-center justify-center gap-2 shadow-xl shadow-[#25D366]/20 transform active:scale-[0.98] group"
                >
                  <MessageCircle size={18} className="fill-black" />
                  <span className="text-sm uppercase tracking-wider">Agendar Consulta no WhatsApp</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>

                <p className="text-[11px] uppercase tracking-widest text-zinc-500 font-semibold text-center">
                  ✨ Sem Compromisso • Avaliação Exclusiva
                </p>

                {/* Direct quick button to open Quiz if closed */}
                {!isQuizOpen && (
                  <button
                    onClick={() => {
                      setQuizStep("welcome");
                      setIsQuizOpen(true);
                    }}
                    className="w-full py-3 px-6 bg-[#0D0D0D]/80 hover:bg-[#151515] text-gold-300 font-semibold rounded-xl transition duration-300 text-xs flex items-center justify-center gap-2 border border-gold-500/20 shadow-md shadow-black/40"
                  >
                    <Sparkles size={14} className="text-gold-400" />
                    <span>Iniciar Avaliação de Compatibilidade (Quiz)</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right side expert photo with luxury frame and shadows */}
            <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
              <div className="relative w-full max-w-[340px] md:max-w-[400px]">
                
                {/* Visual accents */}
                <div className="absolute -inset-1.5 bg-gradient-to-b from-gold-500 to-gold-700 rounded-2xl blur-md opacity-20 animate-pulse"></div>
                
                <div className="relative bg-gradient-to-b from-[#0D0D0D] to-[#050505] p-2.5 rounded-2xl border border-gold-500/30 shadow-2xl overflow-hidden aspect-[4/5]">
                  
                  {/* Floating badge */}
                  <div className="absolute top-4 right-4 z-10 bg-black/75 border border-gold-500/30 py-1.5 px-3 rounded-full text-[9px] uppercase tracking-wider font-bold text-gold-300 backdrop-blur-md flex items-center gap-1">
                    <Check size={10} className="text-gold-400" />
                    <span>Dra. Lucimeire Longoni</span>
                  </div>

                  <img 
                    src={EXPERT_INFO.photos.primary} 
                    alt="Dra. Lucimeire Longoni" 
                    className="w-full h-full object-cover object-top rounded-xl filter contrast-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-[#050505] to-transparent p-5 flex items-end justify-center">
                    <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold bg-black/60 px-4 py-1.5 rounded-full border border-gold-500/10">
                      Harmonização Facial • SJ do Quatro Marcos
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SEÇÃO DE APRESENTAÇÃO DO PROCEDIMENTO (Vídeo em Destaque) */}
      <section className="py-12 bg-gradient-to-b from-[#050505] to-[#0D0D0D] border-t border-white/5 relative">
        <div className="max-w-5xl mx-auto px-4">
          
          <div className="bg-[#0D0D0D]/60 border border-gold-500/10 rounded-2xl p-5 md:p-8 shadow-xl">
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
              
              {/* Custom Video Player (Colocado bem no começo, se destacando) */}
              <div className="md:col-span-6 relative aspect-video md:aspect-[4/3] rounded-xl overflow-hidden bg-black shadow-lg border border-white/10 group">
                
                {/* HTML5 Local Video Player utilizing direct Imgur video link */}
                <video 
                  ref={videoRef}
                  src={EXPERT_INFO.videoUrl}
                  poster={EXPERT_INFO.photos.secondary} // Poster / Thumbnail image
                  autoPlay
                  loop
                  playsInline
                  muted={isVideoMuted}
                  className="w-full h-full object-cover pointer-events-none"
                  referrerPolicy="no-referrer"
                />

                {/* Floating controls overlay - Only Mute/Unmute Control */}
                <div className="absolute bottom-3 right-3 z-20">
                  <button 
                    onClick={toggleMuteVideo}
                    className="py-2 px-3.5 bg-black/75 hover:bg-black/90 text-gold-300 hover:text-gold-200 rounded-full border border-gold-500/20 transition shadow-lg flex items-center gap-1.5 text-xs font-semibold backdrop-blur-sm"
                    title={isVideoMuted ? "Ativar som" : "Desativar som"}
                  >
                    {isVideoMuted ? (
                      <>
                        <VolumeX size={14} className="animate-pulse" />
                        <span>Ativar Som</span>
                      </>
                    ) : (
                      <>
                        <Volume2 size={14} />
                        <span>Mudo</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Mute indicator label */}
                {isVideoMuted && (
                  <div className="absolute top-3 right-3 bg-black/75 border border-gold-500/10 py-1 px-2.5 rounded-full text-[9px] uppercase tracking-wider text-gold-300 flex items-center gap-1.5 pointer-events-none backdrop-blur-sm shadow-md">
                    <VolumeX size={10} />
                    <span>Vídeo sem som</span>
                  </div>
                )}

              </div>

              {/* Text Side */}
              <div className="md:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-gold-400 font-semibold">
                  <span className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-ping"></span>
                  <span>Arte, Ciência & Delicadeza</span>
                </div>
                
                <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
                  Descubra como a beleza pode ser realçada com técnica, sensibilidade e propósito. Resultados naturais e transformadores. Aperte o play e sinta a diferença de ser cuidada por quem entende que sua beleza é única, e merece atenção especial.
                </p>

                <div className="pt-2">
                  <a
                    href={EXPERT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300 hover:text-gold-100 transition group"
                  >
                    <span>Quero agendar uma sessão explicativa</span>
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* 5. QUEM SOU EU (Autoridade Pessoal) */}
      <section className="py-20 bg-[#050505] relative" id="sobre">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Image side */}
            <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
              <div className="relative w-full max-w-[340px] md:max-w-[380px]">
                
                {/* Floating frame decor */}
                <div className="absolute top-4 -left-4 w-full h-full border border-gold-500/20 rounded-2xl pointer-events-none"></div>
                
                <div className="relative bg-gradient-to-b from-[#0D0D0D] to-[#050505] rounded-2xl border border-gold-500/20 shadow-xl overflow-hidden aspect-[3/4]">
                  <img 
                    src={EXPERT_INFO.photos.secondary} 
                    alt="Dra. Lucimeire Longoni em ação" 
                    className="w-full h-full object-cover filter brightness-[1.02] contrast-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 inset-x-0 h-1/4 bg-gradient-to-t from-black to-transparent p-4 flex items-end">
                    <p className="text-[10px] uppercase tracking-widest text-gold-300 font-semibold bg-black/60 px-3 py-1 rounded border border-white/5">
                      Excelência Técnica • Foco em Você
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Text side */}
            <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">Minha Filosofia de Trabalho</span>
                <h2 className="font-serif text-3xl md:text-4xl text-white font-medium leading-tight">
                  Beleza que gera conexão. <br />
                  Resultados que respeitam você.
                </h2>
              </div>

              <div className="space-y-4 text-xs md:text-sm text-zinc-400 leading-relaxed">
                <p>
                  Olá, eu sou a <strong>Dra. Lucimeire Longoni</strong>. Entendo que o seu rosto é o seu principal cartão de visita, e cada linha expressa uma história. Minha missão não é criar rostos padronizados ou artificiais, mas sim resgatar a sua autoconfiança de forma leve e elegante.
                </p>
                <p>
                  Trabalho com um método exclusivo de Harmonização Facial, planejado cuidadosamente a partir de uma minuciosa análise tridimensional das suas proporções e necessidades. Isso me permite agir exatamente nos pontos necessários para rejuvenescer e realçar seus traços, preservando sua naturalidade.
                </p>
              </div>

              {/* Unique bullet differentiators */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                
                <div className="flex items-start gap-2.5 p-3.5 bg-[#0D0D0D]/40 rounded-xl border border-white/5">
                  <CheckCircle2 size={16} className="text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Anatomia Individual</h4>
                    <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                      Planejamento focado em respeitar sua fisionomia natural, sem modificações radicais.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3.5 bg-[#0D0D0D]/40 rounded-xl border border-white/5">
                  <CheckCircle2 size={16} className="text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Produtos Premium</h4>
                    <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                      Apenas preenchedores e estimuladores de colágeno das marcas mais renomadas do mercado mundial.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3.5 bg-[#0D0D0D]/40 rounded-xl border border-white/5">
                  <CheckCircle2 size={16} className="text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Pós-Procedimento Ativo</h4>
                    <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                      Acompanhamento atencioso e direto comigo em todas as etapas de recuperação e cicatrização.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3.5 bg-[#0D0D0D]/40 rounded-xl border border-white/5">
                  <CheckCircle2 size={16} className="text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Atendimento Privado</h4>
                    <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                      Um ambiente calmo e silencioso pensado para a sua máxima privacidade e conforto total.
                    </p>
                  </div>
                </div>

              </div>

              <div className="pt-2">
                <a
                  href={EXPERT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-3 px-6 bg-gradient-to-r from-gold-600 to-gold-400 text-black font-bold rounded-xl text-xs uppercase tracking-wider hover:from-gold-500 hover:to-gold-300 transition shadow-lg shadow-gold-500/15"
                >
                  <MessageCircle size={14} className="fill-black" />
                  <span>Saber Mais Sobre meu Método</span>
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* 6. BLOCO "RESULTADOS REAIS" (Prova Visual Forte) */}
      <section className="py-20 bg-gradient-to-b from-[#050505] to-[#0D0D0D] border-t border-white/5" id="provas">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">Transformações com Naturalidade</span>
            <h2 className="font-serif text-3xl md:text-4xl text-white font-medium">
              Resultados Reais
            </h2>
            <p className="text-xs text-zinc-400 max-w-lg mx-auto leading-relaxed">
              Clique sobre as imagens para visualizar com foco em tela cheia os detalhes anatômicos e a delicadeza dos resultados obtidos.
            </p>
          </div>

          {/* SLIDER DE IMAGENS - Antes e Depois (Deslizando Automático) */}
          <AutoScrollContainer speed={0.25}>
            {GALLERY_BEFORE_AFTER.map((imgUrl, idx) => (
              <div 
                key={idx}
                onClick={() => setLightboxImage(imgUrl)}
                className="group relative w-64 h-64 md:w-80 md:h-80 rounded-xl overflow-hidden bg-[#0D0D0D] border border-white/10 hover:border-gold-500/40 cursor-pointer transition duration-300 transform hover:scale-[1.02]"
                title="Clique para ver imagem ampliada"
              >
                <img 
                  src={imgUrl} 
                  alt={`Resultado Real ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter brightness-95 group-hover:brightness-100"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                
                {/* Elegant overlay badge */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="py-1.5 px-3 bg-black/80 border border-gold-500/30 text-gold-300 text-[10px] uppercase tracking-wider rounded-lg font-bold">
                    Ver Zoom
                  </span>
                </div>
                
                <div className="absolute bottom-2 left-2 bg-black/60 border border-white/5 px-2 py-0.5 rounded text-[8px] uppercase tracking-wider text-gray-300 font-mono">
                  Ref: #{idx + 1}
                </div>
              </div>
            ))}
          </AutoScrollContainer>

          {/* DISCRETE WARNING */}
          <div className="mt-8 text-center">
            <p className="text-[11px] text-zinc-500 italic max-w-md mx-auto">
              *Os resultados são de caráter estritamente individual e variam de pessoa para pessoa. Cada planejamento facial é desenhado especificamente para as características únicas do paciente.
            </p>
          </div>

        </div>
      </section>


      {/* 7. BLOCO "HARMONIZAÇÃO DE ❤️" (Provas de Coração / Provas de 💚) */}
      <section className="py-20 bg-[#050505] relative" id="harmonizacao">
        
        <div className="absolute top-1/3 left-10 w-48 h-48 bg-gold-400/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4">
          
          <div className="text-center space-y-3 mb-12">
            <div className="inline-flex items-center gap-1.5 justify-center text-gold-400">
              <Heart size={14} className="fill-gold-400 animate-pulse text-gold-500" />
              <span className="text-xs uppercase tracking-widest font-semibold">Cuidado Estético com Amor</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-white font-medium">
              Harmonização de ❤️
            </h2>
            <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
              Depoimentos visuais e registros de momentos de transformação de pacientes que encontraram a autoconfiança perfeita através de carinho e técnica dedicada.
            </p>
          </div>

          {/* SLIDER DE PROVAS DE CORAÇÃO (Deslizando Automático) */}
          <AutoScrollContainer speed={0.3}>
            {GALLERY_LOVE_HARMONY.map((imgUrl, idx) => (
              <div 
                key={idx}
                onClick={() => setLightboxImage(imgUrl)}
                className="group relative w-48 h-48 md:w-60 md:h-60 rounded-xl overflow-hidden bg-[#0D0D0D] border border-white/10 hover:border-gold-500/30 cursor-pointer transition duration-300 transform hover:scale-[1.02]"
                title="Clique para ver ampliado"
              >
                <img 
                  src={imgUrl} 
                  alt={`Harmonização de S2 ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="p-1 bg-black/85 rounded-full text-gold-400 border border-gold-500/20">
                    <Heart size={16} className="fill-gold-400" />
                  </span>
                </div>
              </div>
            ))}
          </AutoScrollContainer>

          {/* (DEIXE A GALERIA PRONTA PARA EU ADICIONAR MAIS LINKS DEPOIS) */}
          {/* Note: Additional placeholder block showing readiness to insert more links directly in code */}
          <div className="mt-8 pt-6 border-t border-white/5 flex justify-center">
            <span className="text-[10px] uppercase tracking-widest text-zinc-500 flex items-center gap-1.5 bg-[#0D0D0D]/40 px-4 py-2 rounded-full border border-white/5">
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
              Galeria Expansível: Pronta para receber mais conexões e registros
            </span>
          </div>

        </div>
      </section>


      {/* 8. SEÇÃO DE COMENTÁRIOS DE PACIENTES */}
      <section className="py-20 bg-gradient-to-b from-[#050505] to-[#0D0D0D]">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">O que as pacientes dizem</span>
            <h2 className="font-serif text-3xl md:text-4xl text-white font-medium">
              Comentários de Pacientes
            </h2>
            <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
              Veja prints reais de conversas espontâneas e feedbacks compartilhados por nossas pacientes após a consulta.
            </p>
          </div>

          {/* Slider of review screenshots (Deslizando Automático) */}
          <AutoScrollContainer speed={0.22}>
            {PATIENT_REVIEWS.map((imgUrl, idx) => (
              <div 
                key={idx}
                onClick={() => setLightboxImage(imgUrl)}
                className="w-56 h-70 md:w-64 md:h-80 bg-black/40 border border-gold-500/10 hover:border-gold-500/30 rounded-xl overflow-hidden p-2.5 transition duration-300 cursor-pointer hover:shadow-xl hover:shadow-black/40"
                title="Clique para ver feedback ampliado"
              >
                <div className="w-full h-full bg-black/80 rounded-lg overflow-hidden relative group flex items-center justify-center">
                  <img 
                    src={imgUrl} 
                    alt={`Feedback Paciente ${idx + 1}`} 
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors pointer-events-none"></div>
                  
                  {/* Zoom hint overlay */}
                  <div className="absolute bottom-2 right-2 bg-black/85 border border-white/10 px-2 py-1 rounded text-[8px] uppercase tracking-wider text-gold-300">
                    Zoom Relato
                  </div>
                </div>
              </div>
            ))}
          </AutoScrollContainer>

        </div>
      </section>


      {/* 9. POR QUE CONFIAR EM MIM (Cards com Diferenciais) */}
      <section className="py-20 bg-[#050505] relative">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">Os pilares da excelência estática</span>
            <h2 className="font-serif text-3xl md:text-4xl text-white font-medium">
              Por Que Confiar Em Mim
            </h2>
            <p className="text-xs text-zinc-400 max-w-lg mx-auto leading-relaxed">
              Trabalho pautada pela honestidade clínica e segurança médica absoluta, proporcionando um caminho tranquilo até a realização dos seus objetivos de beleza.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TRUST_CARDS.map((card, idx) => {
              // Custom icons for each pilar
              const icons = [
                <ShieldCheck className="text-gold-400" size={24} />,
                <User className="text-gold-400" size={24} />,
                <CheckCircle2 className="text-gold-400" size={24} />,
                <Award className="text-gold-400" size={24} />,
                <Sparkles className="text-gold-400" size={24} />,
                <Clock className="text-gold-400" size={24} />
              ];

              return (
                <div 
                  key={idx}
                  className="bg-gradient-to-b from-[#0D0D0D] to-[#050505] border border-white/5 rounded-2xl p-6 space-y-4 hover:border-gold-500/20 transition duration-300 hover:-y-1 shadow-lg shadow-black/20"
                >
                  <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center border border-gold-400/20">
                    {icons[idx] || <CheckCircle2 className="text-gold-400" size={24} />}
                  </div>
                  
                  <h3 className="font-serif text-base text-white font-medium tracking-wide">
                    {card.title}
                  </h3>
                  
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>


      {/* 10. CTA INTERMEDIÁRIO */}
      <section className="py-16 bg-gradient-to-r from-gold-950 via-[#0D0D0D] to-gold-950 border-y border-gold-500/20 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold-500/5 via-transparent to-transparent pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6 relative">
          <h3 className="font-serif text-2xl md:text-3xl text-white font-medium leading-normal">
            Você não precisa de transformações radicais. <br />
            Você só precisa realçar o que já é belo em você.
          </h3>
          
          <p className="text-xs md:text-sm text-zinc-300 max-w-xl mx-auto leading-relaxed">
            Elimine as dúvidas, as inseguranças e o medo do artificial. Agende uma avaliação presencial honesta e descubra exatamente o que a ciência da estética moderna pode fazer pela sua autoestima.
          </p>

          <div className="pt-2">
            <a
              href={EXPERT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-4 px-8 bg-[#25D366] hover:bg-[#20ba56] text-black font-bold rounded-xl text-xs uppercase tracking-wider transition shadow-lg shadow-[#25D366]/20 transform active:scale-[0.98]"
            >
              <MessageCircle size={16} className="fill-black" />
              <span>Agendar Minha Consulta de Avaliação</span>
            </a>
            <p className="text-[10px] uppercase tracking-widest text-zinc-500 mt-3 font-semibold">
              ✨ Sem compromisso inicial. Atendimento 100% individualizado.
            </p>
          </div>
        </div>
      </section>


      {/* 11. BLOCO "COMO FUNCIONA A PRIMEIRA CONSULTA" */}
      <section className="py-20 bg-[#050505]">
        <div className="max-w-5xl mx-auto px-4">
          
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">Simplicidade e Clareza</span>
            <h2 className="font-serif text-3xl md:text-4xl text-white font-medium">
              Como Funciona a Primeira Consulta?
            </h2>
            <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
              Três passos simples até traçarmos o plano perfeito para realçar a sua beleza natural.
            </p>
          </div>

          {/* Steps Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            
            {/* Visual connector lines for desktop */}
            <div className="hidden md:block absolute top-10 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-gold-500/40 via-gold-400/20 to-gold-500/40 pointer-events-none z-0"></div>

            {/* Step 1 */}
            <div className="text-center space-y-4 relative z-10 group">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-gold-600 to-gold-400 text-black flex items-center justify-center font-bold text-lg mx-auto shadow-lg shadow-gold-500/10 group-hover:scale-105 transition duration-300">
                01
              </div>
              <h3 className="font-serif text-base text-white font-medium uppercase tracking-wider">
                Contato no WhatsApp
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Você clica nos botões, envia sua mensagem ou o quiz respondido. Minha assistente agendará um horário compatível com sua rotina rapidamente.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center space-y-4 relative z-10 group">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-gold-600 to-gold-400 text-black flex items-center justify-center font-bold text-lg mx-auto shadow-lg shadow-gold-500/10 group-hover:scale-105 transition duration-300">
                02
              </div>
              <h3 className="font-serif text-base text-white font-medium uppercase tracking-wider">
                Diagnóstico e Fotos
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Em consultório, realizamos uma análise tridimensional minuciosa do seu rosto, avaliamos frouxidão, volume perdido e simetrias fotográficas.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center space-y-4 relative z-10 group">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-gold-600 to-gold-400 text-black flex items-center justify-center font-bold text-lg mx-auto shadow-lg shadow-gold-500/10 group-hover:scale-105 transition duration-300">
                03
              </div>
              <h3 className="font-serif text-base text-white font-medium uppercase tracking-wider">
                Plano Estético Sob Medida
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Alinhamos as expectativas reais e indicamos o produto e dosagem ideal. Você recebe as aplicações em um ambiente totalmente silencioso e confortável.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* 12. BLOCO "MAIS PROVAS" (Expert + Bastidores) */}
      <section className="py-20 bg-[#050505] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">Os Bastidores da Excelência</span>
            <h2 className="font-serif text-3xl md:text-4xl text-white font-medium">
              A Dra. Lucimeire em Ação
            </h2>
            <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
              Registros da rotina clínica, planejamento fotográfico detalhado e constante busca por atualizações técnicas.
            </p>
          </div>

          {/* Bastidores gallery using the provided expert photo links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            
            {/* Foto 1 */}
            <div className="bg-[#0D0D0D]/40 border border-white/5 rounded-2xl p-3.5 space-y-3 shadow-lg group">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-950 relative">
                <img 
                  src={EXPERT_INFO.photos.primary} 
                  alt="Planejamento Fotográfico Facial" 
                  className="w-full h-full object-cover object-top transition duration-500 group-hover:scale-103"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
              </div>
              <div className="px-1">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Atendimento Altamente Personalizado</h4>
                <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                  Conversamos calmamente para entender cada uma das suas queixas antes de propor qualquer intervenção.
                </p>
              </div>
            </div>

            {/* Foto 2 */}
            <div className="bg-[#0D0D0D]/40 border border-white/5 rounded-2xl p-3.5 space-y-3 shadow-lg group">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-950 relative">
                <img 
                  src={EXPERT_INFO.photos.secondary} 
                  alt="Estudo e Planejamento Anatômico" 
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-103"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
              </div>
              <div className="px-1">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Estudo e Planejamento Anatômico</h4>
                <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                  Utilização de técnicas avançadas para mapear as zonas de luz e sombra do seu rosto, assegurando resultados harmoniosos.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* 13. MAPA DO ENDEREÇO DA CLÍNICA (Para o cliente achar a clínica facilmente) */}
      <section className="py-20 bg-gradient-to-b from-[#050505] to-[#0D0D0D] border-t border-white/5" id="localizacao">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Info side */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">Onde nos Encontrar</span>
                <h2 className="font-serif text-3xl text-white font-medium leading-tight">
                  Venha nos Visitar
                </h2>
                <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
                  Estamos localizados em uma área central de fácil acesso em São José dos Quatro Marcos, oferecendo máxima discrição, estacionamento facilitado e conforto.
                </p>
              </div>

              {/* Address details */}
              <div className="space-y-4 text-xs md:text-sm text-zinc-300">
                <div className="flex items-start gap-3">
                  <MapPin className="text-gold-400 shrink-0 mt-0.5" size={18} />
                  <div>
                    <h4 className="font-bold text-white text-xs uppercase tracking-wider">Cidade de Atendimento</h4>
                    <p className="text-xs text-zinc-400 mt-1">
                      S. J. dos Quatro Marcos - Mato Grosso (MT) <br />
                      Fácil acesso na região para o seu conforto total.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Instagram className="text-gold-400 shrink-0 mt-0.5" size={18} />
                  <div>
                    <h4 className="font-bold text-white text-xs uppercase tracking-wider">Instagram Oficial</h4>
                    <a 
                      href={EXPERT_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-gold-300 hover:underline inline-flex items-center gap-1 mt-1"
                    >
                      <span>@dralucimeirelongoni</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://maps.google.com/?q=S%C3%A3o+Jos%C3%A9+dos+Quatro+Marcos+-+MT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-3 px-6 bg-[#0D0D0D] hover:bg-[#151515] text-white font-bold rounded-xl text-xs uppercase tracking-wider border border-white/10 transition shadow-md"
                >
                  <MapPin size={14} className="text-gold-400" />
                  <span>Traçar Rota no Waze ou Google Maps</span>
                </a>
              </div>
            </div>

            {/* Interactive map side */}
            <div className="lg:col-span-7">
              <div className="relative rounded-2xl overflow-hidden border border-gold-500/20 shadow-2xl bg-slate-950 aspect-[16/10] sm:aspect-[16/9]">
                
                {/* Embedded Responsive Map */}
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15383.674900871329!2d-58.1729606558482!3d-15.623910398048685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x937000e318ca53b9%3A0xe964a26e84be4ef8!2sS%C3%A3o%20Jos%C3%A9%20dos%20Quatro%20Marcos%20-%20MT!5e0!3m2!1spt-BR!2sbr!4v1719438000000!5m2!1spt-BR!2sbr" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(1.2)" }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mapa Clínica Dra. Lucimeire Longoni"
                  className="w-full h-full"
                ></iframe>
                
                {/* Visual dark styling layer */}
                <div className="absolute inset-0 pointer-events-none border border-black/10 rounded-2xl"></div>

              </div>
            </div>

          </div>

        </div>
      </section>


      {/* 14. CTA FINAL (Decisão) */}
      <section className="py-24 bg-gradient-to-b from-[#0D0D0D] to-[#050505] border-t border-white/5 relative" id="contato">
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gold-600/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-4 text-center space-y-8 relative">
          
          <div className="inline-flex items-center gap-2 py-1 px-3 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-xs tracking-wider uppercase font-semibold">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping"></span>
            <span>Atendimento Presencial Disponível Esta Semana</span>
          </div>

          <h2 className="font-serif text-3xl md:text-5xl text-white font-medium leading-[1.15] tracking-tight">
            Seu rosto merece o <br />
            <span className="text-gold-300 font-semibold bg-gradient-to-r from-gold-300 to-gold-100 bg-clip-text text-transparent">
              Cuidado Exclusivo
            </span> de uma especialista.
          </h2>

          <p className="text-xs md:text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Dê o primeiro passo hoje. Entre em contato pelo WhatsApp para agendar sua consulta presencial. Estarei pronta para ouvir suas queixas e criar uma Rota Estética única para as suas proporções faciais.
          </p>

          <div className="pt-2 space-y-4 max-w-md mx-auto">
            
            <a
              href={EXPERT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-6 bg-[#25D366] hover:bg-[#20ba56] text-black font-bold rounded-xl transition duration-300 flex items-center justify-center gap-2 shadow-xl shadow-[#25D366]/20 transform active:scale-[0.98] group text-sm"
            >
              <MessageCircle size={18} className="fill-black" />
              <span className="uppercase tracking-wider">Agendar Consulta via WhatsApp</span>
            </a>

            {/* Reopen quiz link helper */}
            <button
              onClick={() => {
                setQuizStep("welcome");
                setIsQuizOpen(true);
              }}
              className="text-xs text-gold-300 hover:text-gold-100 transition inline-flex items-center gap-1 text-[11px] tracking-wider uppercase font-semibold"
            >
              <Sparkles size={12} className="text-gold-400" />
              <span>Refazer Avaliação Facial (Quiz)</span>
            </button>

            <p className="text-[10px] text-zinc-500 italic">
              SJ dos Quatro Marcos - MT | Consultas sob agendamento privativo
            </p>

          </div>

        </div>
      </section>


      {/* 15. RODAPÉ SIMPLES */}
      <footer className="bg-[#050505] py-12 border-t border-white/5 text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="text-center md:text-left space-y-1">
            <span className="font-serif text-sm tracking-wider uppercase text-zinc-300 font-bold block">
              DRA. LUCIMEIRE LONGONI
            </span>
            <p className="text-[11px] text-zinc-400">
              Especialista em Harmonização Facial • S. J. dos Quatro Marcos - MT
            </p>
          </div>

          {/* Expert Name with custom cursive elegant Signature Style font */}
          <div className="text-center py-2">
            <span className="font-signature text-3xl md:text-4xl text-gold-300/80 drop-shadow-md">
              Lucimeire Longoni
            </span>
          </div>

          <div className="flex flex-col items-center md:items-end gap-3">
            <div className="flex gap-4">
              <a 
                href={EXPERT_INFO.instagramUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-white/5 hover:bg-white/10 hover:text-white rounded-full transition border border-white/5 text-zinc-400"
                title="Instagram Reels"
              >
                <Instagram size={16} />
              </a>
              <a 
                href={EXPERT_INFO.whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-white/5 hover:bg-white/10 hover:text-white rounded-full transition border border-white/5 text-zinc-400"
                title="WhatsApp Direct"
              >
                <MessageCircle size={16} />
              </a>
            </div>
            
            <p className="text-[10px] text-zinc-600 text-center md:text-right">
              © {new Date().getFullYear()} Dra. Lucimeire Longoni. Todos os direitos reservados.
            </p>
          </div>

        </div>
      </footer>


      {/* 16. LIGHTBOX / MODAL VIEW (Single Image Fullscreen on Click) */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
          >
            <button 
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition"
            >
              <X size={20} />
            </button>

            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative max-w-3xl max-h-[85vh] rounded-xl overflow-hidden border border-white/10 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={lightboxImage} 
                alt="Visualização ampliada da prova social" 
                className="max-w-full max-h-[85vh] object-contain"
                referrerPolicy="no-referrer"
              />
              
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <span className="py-1 px-4 bg-black/85 border border-gold-500/20 text-gold-300 text-[10px] uppercase tracking-widest font-bold rounded-full">
                  Resultado Real - Preservando a Anatomia Original
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
