import React, { useState, useCallback } from 'react';
import { Timer } from './components/Timer';
import { QuestionCard } from './components/QuestionCard';
import { QUESTIONS, TEXT_CHUNKS } from './constants';
import { AppPhase, PhaseConfig, Question } from './types';

// Configuration for each phase of the application
const PHASE_CONFIG: Record<AppPhase, PhaseConfig> = {
  [AppPhase.START]: {
    phase: AppPhase.START,
    durationSeconds: 0,
    showText: false,
    showQuestions: false,
    textChunkIds: [],
    label: "Welcome"
  },
  [AppPhase.READING_1]: {
    phase: AppPhase.READING_1,
    durationSeconds: 60,
    showText: true,
    showQuestions: false,
    textChunkIds: [1],
    label: "Reading (Part 1)"
  },
  [AppPhase.ANSWERING_1]: {
    phase: AppPhase.ANSWERING_1,
    durationSeconds: 72, // 1.2 minutes
    showText: true,
    showQuestions: true,
    textChunkIds: [1],
    label: "Answering (Part 1)"
  },
  [AppPhase.READING_2]: {
    phase: AppPhase.READING_2,
    durationSeconds: 60,
    showText: true,
    showQuestions: false,
    textChunkIds: [2],
    label: "Reading (Part 2)"
  },
  [AppPhase.ANSWERING_2]: {
    phase: AppPhase.ANSWERING_2,
    durationSeconds: 72,
    showText: true,
    showQuestions: true,
    textChunkIds: [2],
    label: "Answering (Part 2)"
  },
  [AppPhase.READING_3]: {
    phase: AppPhase.READING_3,
    durationSeconds: 60,
    showText: true,
    showQuestions: false,
    textChunkIds: [3],
    label: "Reading (Part 3)"
  },
  [AppPhase.ANSWERING_3]: {
    phase: AppPhase.ANSWERING_3,
    durationSeconds: 72,
    showText: true,
    showQuestions: true,
    textChunkIds: [3],
    label: "Answering (Part 3)"
  },
  [AppPhase.READING_4]: {
    phase: AppPhase.READING_4,
    durationSeconds: 60,
    showText: true,
    showQuestions: false,
    textChunkIds: [4],
    label: "Reading (Part 4)"
  },
  [AppPhase.ANSWERING_4]: {
    phase: AppPhase.ANSWERING_4,
    durationSeconds: 72,
    showText: true,
    showQuestions: true,
    textChunkIds: [4],
    label: "Answering (Part 4)"
  },
  [AppPhase.FINAL_REVIEW]: {
    phase: AppPhase.FINAL_REVIEW,
    durationSeconds: 150, // 2.5 minutes
    showText: true,
    showQuestions: true,
    textChunkIds: [1, 2, 3, 4],
    label: "Final Review"
  },
  [AppPhase.RESULT]: {
    phase: AppPhase.RESULT,
    durationSeconds: 0,
    showText: true,
    showQuestions: true, // Show for review purposes
    textChunkIds: [1, 2, 3, 4],
    label: "Results"
  }
};

const PHASE_ORDER = [
  AppPhase.START,
  AppPhase.READING_1,
  AppPhase.ANSWERING_1,
  AppPhase.READING_2,
  AppPhase.ANSWERING_2,
  AppPhase.READING_3,
  AppPhase.ANSWERING_3,
  AppPhase.READING_4,
  AppPhase.ANSWERING_4,
  AppPhase.FINAL_REVIEW,
  AppPhase.RESULT
];

export default function App() {
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  
  const currentPhase = PHASE_ORDER[currentPhaseIndex];
  const config = PHASE_CONFIG[currentPhase];
  
  const handleNextPhase = useCallback(() => {
    if (currentPhaseIndex < PHASE_ORDER.length - 1) {
      setCurrentPhaseIndex(prev => prev + 1);
      window.scrollTo(0, 0);
    }
  }, [currentPhaseIndex]);

  const handleAnswerChange = (qId: number, val: string) => {
    setAnswers(prev => ({ ...prev, [qId]: val }));
  };

  const calculateScore = () => {
    let correctCount = 0;
    QUESTIONS.forEach(q => {
      const userAns = answers[q.id]?.trim().toLowerCase();
      const correct = q.correctAnswer;
      if (!userAns) return;
      
      let isCorrect = false;
      if (Array.isArray(correct)) {
        isCorrect = correct.some(c => c.toLowerCase() === userAns);
      } else {
        isCorrect = correct.toLowerCase() === userAns;
      }
      
      if (isCorrect) correctCount++;
    });
    
    return (correctCount / QUESTIONS.length) * 10;
  };

  // Split questions for 3-column layout
  const col1Questions = QUESTIONS.slice(0, 10);
  const col3Questions = QUESTIONS.slice(10, 20);

  // Filter text chunks based on phase
  const visibleChunks = TEXT_CHUNKS.filter(chunk => config.textChunkIds.includes(chunk.id));

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-screen-2xl mx-auto px-4 py-3 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-blue-900">IELTS Reading Practice</h1>
            <p className="text-xs text-gray-500">{config.label}</p>
          </div>
          
          <div className="flex items-center gap-4">
             {config.phase !== AppPhase.START && config.phase !== AppPhase.RESULT && (
                <Timer 
                  duration={config.durationSeconds} 
                  onTimeUp={handleNextPhase} 
                  isActive={true} 
                />
             )}
             
             {config.phase === AppPhase.RESULT && (
                <div className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold text-lg">
                  Score: {calculateScore().toFixed(1)} / 10
                </div>
             )}

            {config.phase === AppPhase.FINAL_REVIEW && (
               <button 
                 onClick={handleNextPhase}
                 className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-medium text-sm transition-colors"
               >
                 Submit Early
               </button>
            )}
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 h-1">
          <div 
            className="bg-blue-600 h-1 transition-all duration-500" 
            style={{ width: `${(currentPhaseIndex / (PHASE_ORDER.length - 1)) * 100}%` }}
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-6 max-w-[1920px] mx-auto w-full">
        
        {config.phase === AppPhase.START && (
          <div className="max-w-2xl mx-auto mt-20 text-center space-y-8">
            <h2 className="text-4xl font-bold text-gray-800">Ready to begin?</h2>
            <div className="bg-white p-8 rounded-xl shadow-lg text-left space-y-4">
              <p className="text-lg">This practice session simulates a rigorous reading workflow:</p>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                <li>You will read the text in segments.</li>
                <li>Each segment has a strict reading timer (Reading Phase).</li>
                <li>Followed by an answering timer (Answering Phase).</li>
                <li>Finally, you will review the full text and answers.</li>
                <li>Total Questions: 20</li>
              </ul>
            </div>
            <button 
              onClick={handleNextPhase}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xl font-bold px-12 py-4 rounded-full shadow-lg transform transition hover:scale-105"
            >
              Start Test
            </button>
          </div>
        )}

        {/* Reading Only Phase (Center Text) */}
        {config.showText && !config.showQuestions && (
           <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-sm border border-gray-200">
             {visibleChunks.map(chunk => (
               <div key={chunk.id} className="mb-8">
                 {chunk.id === 1 && <h2 className="text-2xl font-bold mb-4 font-serif">{chunk.title}</h2>}
                 <div className="reading-text text-lg text-gray-800 whitespace-pre-wrap">
                   {chunk.content}
                 </div>
               </div>
             ))}
           </div>
        )}

        {/* Split View (Questions | Text | Questions) */}
        {config.showText && config.showQuestions && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-140px)]">
            
            {/* Column 1: Questions 1-10 */}
            <div className="lg:col-span-3 bg-white rounded-lg shadow-sm border border-gray-200 overflow-y-auto p-4 custom-scrollbar">
              <h3 className="font-bold text-gray-400 uppercase text-xs tracking-wider mb-4 sticky top-0 bg-white py-2 border-b">Questions 1-10</h3>
              {col1Questions.map(q => (
                <QuestionCard 
                  key={q.id} 
                  question={q} 
                  userAnswer={answers[q.id] || ''} 
                  onChange={(val) => handleAnswerChange(q.id, val)}
                  showCorrect={config.phase === AppPhase.RESULT}
                />
              ))}
            </div>

            {/* Column 2: Text Passage */}
            <div className="lg:col-span-6 bg-white rounded-lg shadow-sm border border-gray-200 overflow-y-auto p-8 custom-scrollbar">
               {visibleChunks.map(chunk => (
               <div key={chunk.id} className="mb-8">
                 <h4 className="text-xl font-bold mb-2 text-blue-800 border-b pb-2">{chunk.title}</h4>
                 <div className="reading-text text-base text-gray-800 whitespace-pre-wrap leading-7">
                   {chunk.content}
                 </div>
               </div>
             ))}
            </div>

            {/* Column 3: Questions 11-20 */}
            <div className="lg:col-span-3 bg-white rounded-lg shadow-sm border border-gray-200 overflow-y-auto p-4 custom-scrollbar">
              <h3 className="font-bold text-gray-400 uppercase text-xs tracking-wider mb-4 sticky top-0 bg-white py-2 border-b">Questions 11-20</h3>
              {col3Questions.map(q => (
                <QuestionCard 
                  key={q.id} 
                  question={q} 
                  userAnswer={answers[q.id] || ''} 
                  onChange={(val) => handleAnswerChange(q.id, val)}
                  showCorrect={config.phase === AppPhase.RESULT}
                />
              ))}
            </div>

          </div>
        )}
      </main>
      
      {/* Result Phase Footer/Modal */}
      {config.phase === AppPhase.RESULT && (
         <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 flex justify-center items-center shadow-lg">
           <button 
             onClick={() => window.location.reload()}
             className="bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-700"
           >
             Try Again
           </button>
         </div>
      )}
    </div>
  );
}