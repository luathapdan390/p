import React from 'react';
import { Question, QuestionType } from '../types';

interface QuestionCardProps {
  question: Question;
  userAnswer: string;
  onChange: (val: string) => void;
  showCorrect?: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ question, userAnswer, onChange, showCorrect = false }) => {
  
  const isCorrect = (val: string) => {
    if (Array.isArray(question.correctAnswer)) {
      return question.correctAnswer.some(a => a.toLowerCase().trim() === val.toLowerCase().trim());
    }
    return question.correctAnswer.toLowerCase().trim() === val.toLowerCase().trim();
  };

  const correctDisplay = Array.isArray(question.correctAnswer) ? question.correctAnswer.join(' / ') : question.correctAnswer;
  const userGotIt = isCorrect(userAnswer);

  return (
    <div className={`mb-6 p-4 rounded-lg border ${showCorrect ? (userGotIt ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50') : 'border-gray-200 bg-white'}`}>
      <div className="flex justify-between items-start mb-2">
        <span className="font-bold text-gray-700 mr-2">Q{question.id}</span>
        {showCorrect && (
          <span className={`text-sm font-semibold ${userGotIt ? 'text-green-600' : 'text-red-600'}`}>
            {userGotIt ? 'CORRECT' : 'WRONG'}
          </span>
        )}
      </div>
      
      <p className="mb-3 text-sm text-gray-800 leading-relaxed">{question.text}</p>

      {/* Input Types */}
      {question.type === QuestionType.MATCHING_HEADINGS && (
        <select
          value={userAnswer}
          onChange={(e) => onChange(e.target.value)}
          disabled={showCorrect}
          className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="">Select a heading...</option>
          {question.options?.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      )}

      {question.type === QuestionType.TRUE_FALSE_NOT_GIVEN && (
        <div className="flex flex-col gap-2">
          {['TRUE', 'FALSE', 'NOT GIVEN'].map((opt) => (
            <label key={opt} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name={`q-${question.id}`}
                value={opt}
                checked={userAnswer === opt}
                onChange={(e) => onChange(e.target.value)}
                disabled={showCorrect}
                className="text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">{opt}</span>
            </label>
          ))}
        </div>
      )}

      {question.type === QuestionType.SUMMARY_COMPLETION && (
        <input
          type="text"
          value={userAnswer}
          onChange={(e) => onChange(e.target.value)}
          disabled={showCorrect}
          placeholder="Type answer..."
          className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none"
        />
      )}

      {showCorrect && !userGotIt && (
        <div className="mt-2 text-xs text-red-500 font-semibold">
          Answer: {correctDisplay}
        </div>
      )}
    </div>
  );
};