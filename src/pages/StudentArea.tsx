import React, { useState, useEffect } from 'react';
import { 
  LogOut, 
  ChevronDown, 
  ChevronUp, 
  ExternalLink,
  DollarSign,
  Gift,
  PlayCircle,
  ArrowLeft,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import PricingCalculatorModal from '../components/PricingCalculatorModal';
import { modulesData } from '../data/modules';

const ModuleCard = ({ icon: Icon, iconColor, iconBg, title, lessons, completedLessons, onSelectLesson, moduleIndex }: any) => {
  const [isOpen, setIsOpen] = useState(false);
  const completedCount = lessons.filter((l: any) => completedLessons.includes(l.id)).length;
  const progress = (completedCount / lessons.length) * 100;

  return (
    <div className="bg-white rounded-2xl p-5 mb-4 shadow-sm border border-gray-100">
      <div 
        className="flex items-center justify-between cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${iconBg}`}>
            <Icon className={iconColor} size={24} />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-lg">{title}</h3>
            <p className="text-gray-500 text-sm">{completedCount}/{lessons.length} aulas concluídas</p>
          </div>
        </div>
        <div className="text-gray-400">
          {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </div>
      
      {/* Progress bar */}
      <div className="mt-4 h-1.5 w-full bg-[#e8e4dc] rounded-full overflow-hidden">
        <div 
          className="h-full bg-[#b68bd1] rounded-full transition-all duration-300" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {isOpen && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="pt-4 mt-2 border-t border-gray-50 flex flex-col gap-1"
        >
          {lessons.map((lesson: any, lessonIndex: number) => {
            const isCompleted = completedLessons.includes(lesson.id);
            return (
              <div 
                key={lesson.id}
                onClick={() => onSelectLesson({ moduleIndex, lessonIndex })}
                className="flex items-center gap-3 py-3 px-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <div className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center ${isCompleted ? 'border-green-500 bg-green-500' : 'border-gray-300'}`}>
                  {isCompleted && <CheckCircle2 size={12} className="text-white" />}
                </div>
                <PlayCircle size={18} className={isCompleted ? "text-green-500" : "text-gray-400"} />
                <span className={`text-sm font-medium ${isCompleted ? 'text-gray-500 line-through' : 'text-gray-700'}`}>
                  Aula {lessonIndex + 1}: {lesson.title}
                </span>
              </div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
};

export default function StudentArea() {
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [completedLessons, setCompletedLessons] = useState<number[]>(() => {
    const saved = localStorage.getItem('completedLessons');
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedLesson, setSelectedLesson] = useState<{moduleIndex: number, lessonIndex: number} | null>(null);

  useEffect(() => {
    localStorage.setItem('completedLessons', JSON.stringify(completedLessons));
  }, [completedLessons]);

  const totalClasses = modulesData.reduce((acc, mod) => acc + mod.lessons.length, 0);
  const totalCompleted = completedLessons.length;
  const overallProgress = totalClasses === 0 ? 0 : (totalCompleted / totalClasses) * 100;

  const handleToggleComplete = (lessonId: number) => {
    setCompletedLessons(prev => 
      prev.includes(lessonId) 
        ? prev.filter(id => id !== lessonId)
        : [...prev, lessonId]
    );
  };

  const handleNextLesson = () => {
    if (!selectedLesson) return;
    
    const { moduleIndex, lessonIndex } = selectedLesson;
    const currentModule = modulesData[moduleIndex];
    
    if (lessonIndex < currentModule.lessons.length - 1) {
      // Next lesson in same module
      setSelectedLesson({ moduleIndex, lessonIndex: lessonIndex + 1 });
    } else if (moduleIndex < modulesData.length - 1) {
      // First lesson in next module
      setSelectedLesson({ moduleIndex: moduleIndex + 1, lessonIndex: 0 });
    } else {
      // Finished all modules, go back to dashboard
      setSelectedLesson(null);
    }
  };

  // Extract YouTube video ID
  const getYouTubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  if (selectedLesson) {
    const { moduleIndex, lessonIndex } = selectedLesson;
    const currentModule = modulesData[moduleIndex];
    const lesson = currentModule.lessons[lessonIndex];
    const isCompleted = completedLessons.includes(lesson.id);
    const videoId = getYouTubeId(lesson.url);

    return (
      <div className="min-h-screen bg-[#f5f3ef] font-sans text-gray-800 pb-20">
        <header className="bg-[#f5f3ef] px-4 py-4 flex items-center gap-4 sticky top-0 z-10">
          <button 
            onClick={() => setSelectedLesson(null)}
            className="w-10 h-10 bg-[#e8e4dc] rounded-full flex items-center justify-center hover:bg-[#dcd6cb] transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Aula {lessonIndex + 1}</h1>
        </header>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <div className="text-sm text-gray-500 mb-4 flex flex-wrap gap-1">
            <button onClick={() => setSelectedLesson(null)} className="hover:text-[#b68bd1]">Início</button>
            <span>/</span>
            <span>Módulo {moduleIndex + 1}: {currentModule.title}</span>
            <span>/</span>
            <span className="text-[#b68bd1] font-medium">Aula {lessonIndex + 1}</span>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 mb-6">
            <div className="aspect-video bg-black relative w-full">
              {videoId ? (
                <iframe 
                  className="absolute top-0 left-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${videoId}?rel=0`} 
                  title={lesson.title}
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white">
                  Vídeo indisponível
                </div>
              )}
            </div>
            
            <div className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">Aula {lessonIndex + 1}</h2>
                  <p className="text-gray-600">Módulo {moduleIndex + 1}: {currentModule.title}</p>
                  <p className="text-gray-800 font-medium mt-2">{lesson.title}</p>
                </div>
                
                <button 
                  onClick={() => handleToggleComplete(lesson.id)}
                  className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-colors w-full sm:w-auto ${
                    isCompleted 
                      ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                      : 'bg-[#2e7d32] text-white hover:bg-[#1b5e20]'
                  }`}
                >
                  <CheckCircle2 size={20} />
                  {isCompleted ? 'Concluída' : 'Marcar como Concluída'}
                </button>
              </div>
            </div>
          </div>

          <button 
            onClick={handleNextLesson}
            className="w-full bg-white border border-gray-200 hover:border-[#b68bd1] hover:text-[#b68bd1] text-gray-700 py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
          >
            Próxima aula &rarr;
          </button>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f3ef] font-sans text-gray-800 pb-20">
      {/* Header */}
      <header className="bg-[#f5f3ef] px-6 py-6 flex justify-between items-center sticky top-0 z-10">
        <h1 className="text-2xl font-black text-gray-900">Área de Alunas</h1>
        <Link to="/" className="flex items-center gap-2 bg-[#e8e4dc] hover:bg-[#dcd6cb] text-gray-700 px-4 py-2 rounded-full text-sm font-bold transition-colors">
          <LogOut size={16} /> Sair
        </Link>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-2">
        <div className="mb-8">
          <h2 className="text-3xl font-black text-gray-900 mb-2">Olá, bem-vinda! 👋</h2>
          <p className="text-gray-600 text-lg">Continue de onde parou ou explore um novo módulo.</p>
        </div>

        {/* Progress Card */}
        <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm border border-gray-100">
          <div className="flex justify-between items-end mb-3">
            <span className="text-gray-700 font-medium">Seu progresso</span>
            <span className="text-[#b68bd1] font-bold">{totalCompleted}/{totalClasses} aulas</span>
          </div>
          <div className="h-3 w-full bg-[#e8e4dc] rounded-full overflow-hidden mb-2">
            <div 
              className="h-full bg-[#b68bd1] rounded-full transition-all duration-500" 
              style={{ width: `${overallProgress}%` }}
            ></div>
          </div>
          <div className="text-right text-sm text-gray-500 font-medium">
            {Math.round(overallProgress)}% completo
          </div>
        </div>

        {/* Modules List */}
        <div className="mb-6">
          {modulesData.map((mod, index) => (
            <ModuleCard 
              key={index} 
              {...mod} 
              moduleIndex={index}
              completedLessons={completedLessons}
              onSelectLesson={setSelectedLesson}
            />
          ))}
        </div>

        {/* Bonus Card */}
        <div className="bg-white rounded-2xl p-6 mb-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-12 h-12 rounded-full flex items-center justify-center bg-red-50">
              <Gift className="text-red-500" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg">Módulo Bônus</h3>
              <p className="text-gray-500 text-sm">Material extra para você se destacar</p>
            </div>
          </div>
          <button className="w-full flex items-center justify-center gap-2 bg-[#b68bd1] hover:bg-[#a875c4] text-white py-3.5 rounded-xl font-bold transition-colors">
            <ExternalLink size={18} /> Acessar Material Bônus
          </button>
        </div>

        {/* Calculator Card */}
        <div 
          onClick={() => setIsCalculatorOpen(true)}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4 cursor-pointer hover:shadow-md transition-shadow"
        >
          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-green-50">
            <DollarSign className="text-green-600" size={24} />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-lg">Calculadora de Preço</h3>
            <p className="text-gray-500 text-sm">Descubra o preço ideal das suas peças</p>
          </div>
        </div>
      </main>

      <PricingCalculatorModal 
        isOpen={isCalculatorOpen} 
        onClose={() => setIsCalculatorOpen(false)} 
      />
    </div>
  );
}
