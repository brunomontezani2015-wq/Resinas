import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Check, 
  Star, 
  Gift, 
  ChevronDown, 
  ChevronUp, 
  Zap,
  BookOpen,
  Wallet,
  Clock,
  Palette,
  TrendingUp,
  Lightbulb,
  FlaskConical,
  Sparkles,
  Heart,
  Camera,
  Layers,
  Crown,
  ArrowRight,
  Lock,
  X,
  ThumbsUp,
  ShieldCheck
} from 'lucide-react';

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-2xl mb-4 overflow-hidden bg-white">
      <button 
        className="flex w-full justify-between items-center text-left p-5 focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-bold text-gray-800">{question}</span>
        {isOpen ? <ChevronUp className="text-gray-500 shrink-0" /> : <ChevronDown className="text-gray-500 shrink-0" />}
      </button>
      {isOpen && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="px-5 pb-5 text-gray-600"
        >
          {answer}
        </motion.div>
      )}
    </div>
  );
};

export default function LandingPage() {
  const [timeLeft, setTimeLeft] = useState({ minutes: 3, seconds: 11 });
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans text-gray-800 selection:bg-purple-200 selection:text-purple-900">
      
      {/* 1. HERO SECTION */}
      <header className="relative pt-6 pb-10 md:pt-12 md:pb-20 px-4 sm:px-6 lg:px-8 text-center bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <img 
              src="https://i.postimg.cc/XYBFDVVM/Arte_com_resinas_delicadas_e_flores_(1).png" 
              alt="Arte com Resinas" 
              className="w-[60%] sm:w-[50%] md:w-[40%] max-w-[280px] mx-auto mb-4 md:mb-6"
              referrerPolicy="no-referrer"
            />
            
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight mb-3 md:mb-6 max-w-3xl">
              +100 Técnicas Para <span className="text-green-500">Criar</span>, <span className="text-purple-600">Encantar</span> e <span className="text-green-500">Lucrar</span> de Casa
            </h1>
            
            <p className="text-sm sm:text-base md:text-xl text-gray-600 max-w-2xl mx-auto mb-6 md:mb-10 leading-relaxed px-2">
              Aprenda um método simples para transformar resina em peças criativas, sofisticadas e altamente vendáveis — <span className="font-bold text-gray-900">mesmo começando do zero.</span>
            </p>

            <img 
              src="https://i.postimg.cc/3xzV0CrQ/Arte-e-brilho-em-resinas.png" 
              alt="Arte e brilho em resinas" 
              className="w-[90%] sm:w-[80%] max-w-[400px] mx-auto mb-6 md:mb-8 rounded-xl shadow-sm"
              referrerPolicy="no-referrer"
            />
            
            <a href="#planos" className="w-full sm:w-auto px-6 py-4 md:px-10 md:py-5 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-black text-base md:text-xl shadow-xl shadow-purple-600/30 transition-all transform hover:scale-105 mb-4 inline-block">
              Quero Ver a Oferta
            </a>
            
            <div className="animate-bounce text-gray-400 mt-2 md:mt-4">
              <ChevronDown size={28} className="md:w-8 md:h-8" />
            </div>
          </motion.div>
        </div>
      </header>

      {/* 2. O QUE VOCÊ RECEBE */}
      <section className="py-12 md:py-20 bg-[#f8f9fa]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900">✨ Somente Hoje Você <span className="text-purple-600">Recebe</span></h2>
          </div>
          
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
            <div className="space-y-3 md:space-y-4 mb-8">
              {[
                "+60 Aulas em vídeos passo a passo",
                "+200 Modelos de peças: chaveiros, bandejas, joias, decoração e muito mais",
                "Técnicas de acabamento profissional",
                "Como vender suas primeiras peças em poucos dias",
                "Suporte para dúvidas",
                "Grupo exclusivo de alunos",
                "Certificado de conclusão"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 md:gap-4">
                  <div className="mt-1 bg-purple-100 p-1.5 rounded-lg text-purple-600 shrink-0">
                    <Check size={16} md:size={18} strokeWidth={3} />
                  </div>
                  <p className="font-medium text-gray-800 text-base md:text-lg">{item}</p>
                </div>
              ))}
            </div>
            
            <div className="bg-purple-50 rounded-2xl p-5 md:p-6 border border-purple-100">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-4">
                <div className="bg-purple-100 p-2 rounded-full text-purple-600 shrink-0">
                  <Gift size={24} />
                </div>
                <h4 className="font-bold text-gray-900 text-base md:text-lg">🎁 Os 30 primeiros ganharam de brinde +50 Modelos Resina</h4>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
                <div className="bg-purple-600 h-2.5 rounded-full" style={{ width: '60%' }}></div>
              </div>
              <p className="text-sm font-medium text-gray-700">
                17 pessoas já garantiram — restam apenas <span className="text-red-500 font-bold">12 vagas!</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. POR QUE FAZ SENTIDO */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-3 md:mb-4">Por Que Esse Material Faz Tanto <span className="text-purple-600">Sentido?</span></h2>
            <p className="text-base md:text-lg text-gray-600 font-medium">Motivos reais para dar o primeiro passo com confiança.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {[
              {
                icon: <Zap className="text-yellow-500" size={28} />,
                bg: "bg-yellow-50",
                title: "Sem Experiência Necessária",
                desc: "Criado para quem nunca fez nada parecido e quer aprender do zero."
              },
              {
                icon: <BookOpen className="text-purple-500" size={28} />,
                bg: "bg-purple-50",
                title: "Explicações Simples e Claras",
                desc: "Linguagem acessível que facilita cada etapa do processo."
              },
              {
                icon: <Wallet className="text-blue-500" size={28} />,
                bg: "bg-blue-50",
                title: "Comece com Pouco Investimento",
                desc: "Os materiais iniciais são acessíveis e fáceis de encontrar."
              },
              {
                icon: <Clock className="text-orange-500" size={28} />,
                bg: "bg-orange-50",
                title: "Resultados em Pouco Tempo",
                desc: "Crie peças bonitas e encantadoras rapidamente."
              },
              {
                icon: <Palette className="text-green-500" size={28} />,
                bg: "bg-green-50",
                title: "Variedade de Criações",
                desc: "Diversidade de peças para explorar e criar."
              },
              {
                icon: <TrendingUp className="text-red-500" size={28} />,
                bg: "bg-red-50",
                title: "Potencial Para Renda Extra",
                desc: "Use o que aprender para vender e gerar uma nova fonte de renda."
              },
              {
                icon: <Lightbulb className="text-purple-500" size={28} />,
                bg: "bg-purple-50",
                title: "Economize Tempo com Método",
                desc: "Conteúdo organizado que evita tentativa e erro."
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-5 md:p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className={`inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 ${feature.bg} rounded-xl mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRECISA TER HABILIDADE? */}
      <section className="py-12 md:py-20 bg-[#f4f1eb] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-8 md:mb-12">Mas Precisa ter habilidade ou ser <br className="hidden md:block" /><span className="text-[#b785f5]">especialista?</span></h2>
          
          <div className="mb-8 md:mb-10 w-full max-w-3xl mx-auto">
            <img 
              src="https://i.postimg.cc/QxxjQWw1/Passos-do-artesanato-em-resina.png" 
              alt="Processo de criação de resina" 
              className="w-full h-auto rounded-2xl shadow-sm"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="flex items-center justify-center gap-3 mb-8 md:mb-10">
            <span className="text-2xl md:text-3xl font-black text-gray-900">A resposta é</span>
            <div className="bg-[#ef4444] text-white font-black px-4 py-1 rounded-lg text-2xl md:text-3xl shadow-sm">
              NÃO!
            </div>
          </div>
          
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              Com o <span className="font-bold text-gray-900">Método 3 Movimentos</span>, você aprende a criar todas as peças utilizando 3 movimentos simples.
            </p>
            <p className="text-xl md:text-2xl font-black text-gray-900 my-6">
              Misturar {'>'} Moldar {'>'} Finalizar.
            </p>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              Cada peça segue o mesmo padrão. Basta seguir o <span className="font-bold text-gray-900">passo a passo</span>.
            </p>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              Se você consegue misturar dois líquidos, você já consegue fazer <span className="font-bold text-gray-900">Arte em Resina</span>.
            </p>
          </div>
        </div>
      </section>

      {/* 5. BÔNUS */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-3 md:mb-4">Bônus Especiais <span className="text-purple-600">Inclusos</span></h2>
            <p className="text-base md:text-lg text-gray-600 font-medium">Conteúdos extras pensados para acelerar seus resultados.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {[
              { tag: "EXCLUSIVO", tagColor: "bg-purple-100 text-purple-700", icon: <Heart className="text-purple-500" size={24}/>, title: "Bônus 1: Guia de Acabamento Perfeito", desc: "Momentos de paz através da arte com resina." },
              { tag: "TENDÊNCIA", tagColor: "bg-orange-100 text-orange-700", icon: <TrendingUp className="text-orange-500" size={24}/>, title: "Bônus 2: As 20 Peças Mais Vendidas", desc: "Descubra quais modelos estão bombando e têm maior potencial de venda." },
              { tag: "DIFERENCIAL", tagColor: "bg-purple-100 text-purple-700", icon: <Sparkles className="text-purple-500" size={24}/>, title: "Bônus 3: Segredos de Brilho e Transparência", desc: "Aprenda acabamentos e toques finais que transformam peças simples em obras de arte." },
              { tag: "ESTRATÉGIA", tagColor: "bg-blue-100 text-blue-700", icon: <Camera className="text-blue-500" size={24}/>, title: "Bônus 4: Fotos que Vendem", desc: "Técnicas simples de fotografia para destacar suas peças e atrair mais clientes." },
              { tag: "MÉTODO", tagColor: "bg-green-100 text-green-700", icon: <Layers className="text-green-500" size={24}/>, title: "Bônus 5: Método 3 Etapas", desc: "Crie centenas de peças encantadoras usando apenas 3 movimentos simples." },
              { tag: "PREMIUM", tagColor: "bg-yellow-100 text-yellow-700", icon: <Crown className="text-yellow-500" size={24}/>, title: "Bônus 6: Lista de Fornecedores", desc: "Os melhores fornecedores com os preços mais acessíveis para você lucrar mais." }
            ].map((bonus, i) => (
              <div key={i} className="bg-[#f8f9fa] p-6 rounded-2xl border border-gray-100">
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 ${bonus.tagColor}`}>
                  {bonus.tag}
                </div>
                <div className="flex items-center gap-3 mb-3">
                  {bonus.icon}
                  <h3 className="text-lg font-bold text-gray-900">{bonus.title}</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{bonus.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PLANOS */}
      <section id="planos" className="py-12 md:py-20 bg-[#f8f9fa]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-4 md:mb-6">✨ Escolha o Seu Plano <span className="text-purple-600">Ideal</span> ✨</h2>
            <div className="inline-flex items-center gap-2 bg-white px-5 py-2 md:px-6 md:py-2 rounded-full shadow-sm border border-gray-100 font-bold text-base md:text-lg">
              {String(timeLeft.minutes).padStart(2, '0')} min <Heart className="text-red-500 fill-red-500" size={18} /> {String(timeLeft.seconds).padStart(2, '0')} seg
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto items-start">
            
            {/* Plano Completo */}
            <div className="bg-white rounded-3xl border-2 border-purple-500 shadow-xl relative overflow-hidden">
              <div className="bg-purple-500 text-white text-center font-bold py-2 text-xs md:text-sm tracking-wider">
                MAIS ESCOLHIDO
              </div>
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-purple-100 p-2 rounded-full text-purple-600">
                    <Crown size={20} md:size={24} />
                  </div>
                  <h3 className="text-xl md:text-2xl font-black text-gray-900">Kit Completo</h3>
                </div>
                <p className="text-sm md:text-base text-gray-500 font-medium mb-6">Tudo que você precisa para arrasar</p>
                
                <ul className="space-y-3 mb-8">
                  {[
                    "+100 Técnicas com Resina em conteúdo completo",
                    "+60 Aulas em vídeo passo a passo",
                    "Modelos de chaveiros, bandejas e peças decorativas",
                    "Lista de materiais essenciais",
                    "Bônus 1: Guia de Acabamento Perfeito",
                    "Bônus 2: As 20 Peças Mais Vendidas",
                    "Bônus 3: Segredos de Brilho e Transparência",
                    "Bônus 4: Fotos que Vendem",
                    "Bônus 5: Método 3 Etapas",
                    "Bônus 6: Lista de Fornecedores"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="text-purple-600 shrink-0 mt-0.5" size={18} md:size={20} strokeWidth={3} /> 
                      <span className="text-sm md:text-base text-gray-700 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="bg-[#f8f9fa] rounded-2xl p-5 md:p-6 text-center mb-6 border border-gray-100">
                  <div className="text-gray-500 line-through text-xs md:text-sm mb-1">De R$ 197,00</div>
                  <div className="text-4xl md:text-5xl font-black text-gray-900 mb-2">R$ 27,00</div>
                  <div className="text-xs md:text-sm font-medium text-gray-600">Acesso imediato após a confirmação ❤️</div>
                </div>

                <a 
                  href="https://pay.wiapy.com/69c759e3f55d77174f5136bd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-full font-black text-white bg-purple-600 hover:bg-purple-700 transition-colors text-base md:text-lg shadow-lg shadow-purple-600/20 mb-4 flex items-center justify-center"
                >
                  GARANTIR KIT COMPLETO 💜
                </a>
                <div className="flex items-center justify-center gap-2 text-[10px] md:text-xs text-gray-500 font-medium">
                  <Lock size={12} md:size={14} /> Compra 100% segura e garantida
                </div>
              </div>
            </div>

            {/* Plano Básico */}
            <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 md:p-8 mt-0 md:mt-12">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-gray-100 p-2 rounded-full text-gray-600">
                  <Star size={20} md:size={24} />
                </div>
                <h3 className="text-xl md:text-2xl font-black text-gray-900">Kit Básico</h3>
              </div>
              <p className="text-sm md:text-base text-gray-500 font-medium mb-6">Para quem quer começar</p>
              
              <ul className="space-y-3 mb-8">
                {[
                  "+40 Aulas essenciais em vídeo",
                  "Lista de materiais essenciais"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="text-gray-400 shrink-0 mt-0.5" size={18} md:size={20} strokeWidth={3} /> 
                    <span className="text-sm md:text-base text-gray-600 font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="bg-[#f8f9fa] rounded-2xl p-5 md:p-6 text-center mb-6 border border-gray-100">
                <div className="text-3xl md:text-4xl font-black text-gray-900 mb-2">R$ 10,00</div>
                <div className="text-xs md:text-sm font-medium text-gray-600">Acesso imediato</div>
              </div>

              <button 
                onClick={() => setShowPopup(true)}
                className="w-full py-4 rounded-full font-black text-gray-700 bg-white border-2 border-gray-200 hover:bg-gray-50 transition-colors text-base md:text-lg"
              >
                QUERO O BÁSICO
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 7. QUEM ENSINA */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900">💜 QUEM TE ENSINA 💜</h2>
          </div>
          
          <div className="bg-[#f8f9fa] rounded-3xl p-6 md:p-12 border border-gray-100 flex flex-col md:flex-row gap-6 md:gap-10 items-center text-center md:text-left">
            <div className="w-40 h-40 md:w-64 md:h-64 shrink-0 rounded-full overflow-hidden border-4 border-white shadow-xl">
              <img 
                src="https://i.postimg.cc/qR0gxKJS/Mulher-criando-joias-de-resina.png" 
                alt="Priscila Teixeira" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-2">Priscila Teixeira</h3>
              <div className="inline-block bg-purple-100 text-purple-700 font-bold px-4 py-1.5 rounded-full text-xs md:text-sm mb-4 md:mb-6">
                ✨ Especialista em Arte com Resina ✨
              </div>
              <p className="text-sm md:text-lg text-gray-700 leading-relaxed mb-6">
                Sou apaixonada por transformar resina em peças únicas e lucrativas. Criei este método para ajudar você a dar os primeiros passos com segurança, sem desperdiçar material e com resultados profissionais desde a primeira peça.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-4">
                <div className="bg-white px-3 py-2 md:px-4 md:py-2 rounded-xl border border-gray-200 font-bold text-gray-800 shadow-sm text-sm md:text-base">
                  +1000 Alunas ensinadas
                </div>
                <div className="bg-white px-3 py-2 md:px-4 md:py-2 rounded-xl border border-gray-200 font-bold text-gray-800 shadow-sm text-sm md:text-base">
                  +200 Peças de resina criadas
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. DEPOIMENTOS */}
      <section className="py-12 md:py-20 bg-[#f8f9fa]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-3 md:mb-4">Quem Já Entrou, <span className="text-purple-600">Aprovou</span></h2>
            <p className="text-base md:text-lg text-gray-600 font-medium">Veja o que nossas alunas estão falando.</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
              <span className="font-semibold text-gray-700">142 comentários</span>
              <div className="flex items-center gap-1 text-gray-500 text-sm">
                <span>Ordenar por:</span>
                <span className="font-semibold text-gray-700">Mais relevantes</span>
                <ChevronDown size={16} />
              </div>
            </div>
            
            <div className="p-4 md:p-6">
              <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 custom-scrollbar">
                {[
                  {
                    id: 1,
                    name: "Maria Eduarda Silva",
                    avatar: "https://i.pravatar.cc/150?img=1",
                    time: "2 h",
                    likes: 14,
                    text: "Gente, eu tava super insegura de começar porque nunca tive dom pra artesanato. Mas o método de 3 etapas da Priscila é perfeito! Já fiz minhas primeiras bandejas e vendi pra duas amigas. Super recomendo! 😍",
                  },
                  {
                    id: 2,
                    name: "Juliana Costa",
                    avatar: "https://i.pravatar.cc/150?img=5",
                    time: "5 h",
                    likes: 8,
                    text: "Comprei o kit completo e a lista de fornecedores é maravilhosa. O guia de acabamento salvou minhas peças que antes ficavam opacas. Muito obrigada, Pri!",
                  },
                  {
                    id: 3,
                    name: "Camila Rodrigues",
                    avatar: "https://i.pravatar.cc/150?img=9",
                    time: "1 d",
                    likes: 22,
                    text: "Melhor investimento do ano. Eu tava precisando de uma renda extra e os chaveiros de resina estão saindo muito rápido. As aulas são super didáticas.",
                  },
                  {
                    id: 4,
                    name: "Renata Alves",
                    avatar: "https://i.pravatar.cc/150?img=12",
                    time: "1 d",
                    likes: 3,
                    text: "Alguém sabe me dizer se o acesso chega rápido? Comprei no pix agora.",
                    replies: [
                      {
                        id: 41,
                        name: "Priscila Teixeira",
                        avatar: "https://i.postimg.cc/qR0gxKJS/Mulher-criando-joias-de-resina.png",
                        time: "1 d",
                        likes: 5,
                        isAuthor: true,
                        text: "Oi, Renata! Sim, o acesso chega no seu e-mail em menos de 5 minutinhos após a confirmação. 🥰 Qualquer dúvida chama no suporte!"
                      }
                    ]
                  },
                  {
                    id: 5,
                    name: "Fernanda Lima",
                    avatar: "https://i.pravatar.cc/150?img=16",
                    time: "2 d",
                    likes: 45,
                    text: "Estou encantada com a qualidade das aulas. Já fiz outros cursos que enrolavam muito, mas esse vai direto ao ponto. As dicas de fotografia do bônus me ajudaram a montar meu Instagram.",
                  },
                  {
                    id: 6,
                    name: "Beatriz Souza",
                    avatar: "https://i.pravatar.cc/150?img=20",
                    time: "3 d",
                    likes: 11,
                    text: "Chegou tudo certinho no meu email. Já assisti as primeiras aulas e tô doida pra comprar os materiais e começar. A didática é nota 1000!",
                  },
                  {
                    id: 7,
                    name: "Lívia Candido",
                    avatar: "https://i.pravatar.cc/150?img=24",
                    time: "4 d",
                    likes: 27,
                    text: "Eu não sabia absolutamente nada de resina e hoje já estou vendendo meus primeiros chaveiros! O método é muito fácil de seguir.",
                  },
                  {
                    id: 8,
                    name: "Sílvia Romeno",
                    avatar: "https://i.pravatar.cc/150?img=28",
                    time: "5 d",
                    likes: 19,
                    text: "As aulas são super detalhadas. Consegui fazer uma bandeja linda logo na primeira tentativa. Recomendo muito!",
                  }
                ].map((review) => (
                  <div key={review.id} className="flex flex-col gap-3 w-[85vw] max-w-[320px] sm:w-[350px] shrink-0 snap-center bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                    <div className="flex gap-2">
                    <img src={review.avatar} alt={review.name} className="w-10 h-10 rounded-full object-cover shrink-0" referrerPolicy="no-referrer" />
                    <div className="flex flex-col items-start">
                      <div className="bg-[#f0f2f5] rounded-2xl px-3 py-2 w-fit max-w-full">
                        <span className="font-semibold text-[#050505] text-[13px]">{review.name}</span>
                        <div className="flex gap-0.5 mb-1">
                          {[...Array(5)].map((_, j) => (
                            <Star key={j} className="text-[#f5c33b] fill-[#f5c33b]" size={10} />
                          ))}
                        </div>
                        <p className="text-[#050505] text-[15px] leading-snug break-words">{review.text}</p>
                      </div>
                      <div className="flex items-center gap-3 mt-1 ml-2 text-[12px] font-semibold text-[#65676b]">
                        <button className="hover:underline">Curtir</button>
                        <button className="hover:underline">Responder</button>
                        <span className="font-normal">{review.time}</span>
                        {review.likes > 0 && (
                          <div className="flex items-center gap-1 ml-2">
                            <div className="bg-[#1877f2] rounded-full p-1 flex items-center justify-center">
                              <ThumbsUp size={10} className="text-white fill-current" />
                            </div>
                            <span className="font-normal">{review.likes}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Respostas (Replies) */}
                  {review.replies && review.replies.map((reply) => (
                    <div key={reply.id} className="flex gap-2 ml-12">
                      <img src={reply.avatar} alt={reply.name} className="w-8 h-8 rounded-full object-cover shrink-0" referrerPolicy="no-referrer" />
                      <div className="flex flex-col items-start">
                        <div className="bg-[#f0f2f5] rounded-2xl px-3 py-2 w-fit max-w-full">
                          <div className="flex items-center gap-1">
                            <span className="font-semibold text-[#050505] text-[13px]">{reply.name}</span>
                            {reply.isAuthor && (
                              <span className="bg-purple-100 text-purple-700 text-[10px] font-bold px-1.5 py-0.5 rounded">Autora</span>
                            )}
                          </div>
                          <p className="text-[#050505] text-[15px] leading-snug break-words mt-0.5">{reply.text}</p>
                        </div>
                        <div className="flex items-center gap-3 mt-1 ml-2 text-[12px] font-semibold text-[#65676b]">
                          <button className="hover:underline">Curtir</button>
                          <button className="hover:underline">Responder</button>
                          <span className="font-normal">{reply.time}</span>
                          {reply.likes > 0 && (
                            <div className="flex items-center gap-1 ml-2">
                              <div className="bg-[#1877f2] rounded-full p-1 flex items-center justify-center">
                                <ThumbsUp size={10} className="text-white fill-current" />
                              </div>
                              <span className="font-normal">{reply.likes}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8.5 MATERIAL CARO? */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-6">
            O material é <span className="text-[#b685e5]">caro?</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-700 mb-10 font-medium leading-relaxed">
            <span className="font-black text-gray-900">Nem um pouco!</span> Na <span className="font-bold text-[#b685e5]">Shopee</span> ou em loja de armarinhos, o kit é <span className="font-black text-gray-900">menos de R$ 50,00</span>, e com um kit você consegue fazer uma ou mais artes, no valor de <span className="font-black text-[#1e8f79]">R$ 200 ou mais</span> 👇
          </p>
          <img 
            src="https://i.postimg.cc/GhxJN9Lp/image.png" 
            alt="Kit de materiais na Shopee" 
            className="w-full max-w-2xl mx-auto rounded-2xl shadow-lg border border-gray-100"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* 8.7 GARANTIA */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#f8f7f4] border border-gray-200 rounded-[32px] p-8 md:p-12 flex flex-col items-center text-center shadow-sm">
            
            {/* Ícone */}
            <div className="w-20 h-20 bg-[#e8ede6] rounded-full flex items-center justify-center mb-6">
              <ShieldCheck size={40} className="text-[#2d5a3f]" />
            </div>

            {/* Título */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#222] mb-4">
              Seu Risco é <span className="text-[#b685e5]">Zero</span>
            </h2>

            {/* Divisor */}
            <div className="w-12 h-1 bg-[#b8cbbd] rounded-full mb-6"></div>

            {/* Texto */}
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl leading-relaxed font-medium">
              Você pode acessar o material e experimentar com tranquilidade. Se em até <span className="font-bold text-gray-800">7 dias</span> achar que não era o que esperava, basta solicitar o reembolso dentro do prazo.
            </p>

            {/* Badge */}
            <div className="bg-[#e8dccf] text-[#8a6d53] px-6 py-3 rounded-full font-bold text-sm md:text-base flex items-center gap-2 tracking-wide">
              <ShieldCheck size={18} />
              GARANTIA INCONDICIONAL DE 7 DIAS
            </div>

          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="py-12 md:py-20 bg-[#f8f9fa]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900">Perguntas <span className="text-purple-600">Frequentes</span></h2>
          </div>
          
          <div className="space-y-3 md:space-y-4">
            <FAQItem 
              question="Preciso de experiência prévia?" 
              answer="Não! O curso foi desenhado para iniciantes, ensinando desde os materiais básicos até as técnicas de acabamento."
            />
            <FAQItem 
              question="Como acesso o curso?" 
              answer="Após a confirmação do pagamento, você receberá um email com o link de acesso à plataforma onde todas as aulas estão disponíveis."
            />
            <FAQItem 
              question="Os materiais são caros?" 
              answer="Você pode começar com um kit básico bem acessível. No curso, indicamos os melhores fornecedores com custo-benefício."
            />
            <FAQItem 
              question="Tem garantia?" 
              answer="Sim! Você tem 7 dias de garantia incondicional. Se não gostar, devolvemos 100% do seu dinheiro."
            />
          </div>
        </div>
      </section>

      {/* 10. FOOTER CTA */}
      <section className="py-16 md:py-24 bg-white text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4 md:mb-6 leading-tight">
            Comece Hoje a Criar Peças <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-orange-500">Incríveis com Resina</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 mb-8 md:mb-10 font-medium">
            Garanta seu acesso agora e dê o primeiro passo para transformar resina em arte — e arte em renda.
          </p>
          <a href="#planos" className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 md:px-10 md:py-5 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-black text-lg md:text-xl shadow-xl shadow-purple-600/30 transition-all transform hover:scale-105">
            Garantir Meu Acesso <ArrowRight size={20} className="md:w-6 md:h-6" />
          </a>
        </div>
      </section>

      <footer className="bg-[#f8f9fa] py-8 text-center text-gray-500 text-sm font-medium border-t border-gray-100">
        <p>© {new Date().getFullYear()} Arte com Resina. Todos os direitos reservados.</p>
      </footer>

      {/* POPUP DE DESCONTO */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl w-full max-w-md relative shadow-2xl max-h-[95vh] overflow-y-auto"
          >
            <button 
              onClick={() => setShowPopup(false)}
              className="absolute top-3 right-3 md:top-4 md:right-4 text-gray-400 hover:text-gray-600 p-1"
            >
              <X size={24} />
            </button>
            
            <div className="p-5 md:p-8 text-center">
              <div className="flex justify-center mb-3 md:mb-4">
                <Crown size={40} className="text-purple-500 md:w-12 md:h-12" />
              </div>
              
              <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">
                Espera! 🤩 Que tal o Kit Completo?
              </h3>
              
              <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6 font-medium">
                Por apenas <span className="text-green-600 font-bold">R$ 7,00 a mais</span> você leva tudo isso:
              </p>
              
              <ul className="space-y-1.5 md:space-y-2 mb-5 md:mb-6 text-left text-xs md:text-sm text-gray-700 max-w-xs mx-auto">
                {[
                  "+300 Artes Felpudas em conteúdo completo",
                  "+70 Aulas em vídeos passo a passo",
                  "Modelos de flores, lembrancinhas e peças decorativas",
                  "Lista de materiais essenciais",
                  "Bônus 1: Guia Arte Terapêutica",
                  "Bônus 2: As 20 Peças Mais Vendidas 2025",
                  "Bônus 3: Detalhes que Encantam",
                  "Bônus 4: Fotos que Vendem",
                  "Bônus 5: Método 3 Movimentos",
                  "Bônus 6: Modelos Exclusivos"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="text-purple-200 shrink-0 mt-0.5" size={14} md:size={16} strokeWidth={3} /> 
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              
              <div className="bg-[#f8f9fa] rounded-2xl p-3 md:p-4 mb-5 md:mb-6">
                <div className="text-gray-500 line-through text-[10px] md:text-xs mb-1">De R$ 27,00</div>
                <div className="text-3xl md:text-4xl font-black text-green-700 mb-1">R$ 17,00</div>
                <div className="text-[10px] md:text-xs font-medium text-gray-600">Oferta exclusiva para você 💖</div>
              </div>
              
              <a 
                href="https://pay.wiapy.com/NIXrWG5poX"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 md:py-4 rounded-full font-black text-white bg-[#336e46] hover:bg-[#2a5a39] transition-colors text-base md:text-lg shadow-lg mb-3 md:mb-4 flex items-center justify-center"
              >
                SIM! QUERO O KIT COMPLETO 💜
              </a>
              
              <a 
                href="https://pay.wiapy.com/69c75af6f55d77174f5152eb"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs md:text-sm text-gray-500 hover:text-gray-700 font-medium inline-block"
              >
                Não, obrigada. Quero só o básico.
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
