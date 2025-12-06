export enum QuestionType {
  MATCHING_HEADINGS = 'MATCHING_HEADINGS',
  TRUE_FALSE_NOT_GIVEN = 'TRUE_FALSE_NOT_GIVEN',
  SUMMARY_COMPLETION = 'SUMMARY_COMPLETION'
}

export interface Question {
  id: number;
  type: QuestionType;
  text: string;
  options?: string[]; // For dropdowns or headings list
  correctAnswer: string | string[]; // Array for multiple acceptable string answers
}

export interface TextChunk {
  id: number;
  title: string;
  content: string;
}

export enum AppPhase {
  START = 'START',
  READING_1 = 'READING_1',
  ANSWERING_1 = 'ANSWERING_1',
  READING_2 = 'READING_2',
  ANSWERING_2 = 'ANSWERING_2',
  READING_3 = 'READING_3',
  ANSWERING_3 = 'ANSWERING_3',
  READING_4 = 'READING_4',
  ANSWERING_4 = 'ANSWERING_4',
  FINAL_REVIEW = 'FINAL_REVIEW',
  RESULT = 'RESULT'
}

export interface PhaseConfig {
  phase: AppPhase;
  durationSeconds: number; // 0 for infinite
  showText: boolean;
  showQuestions: boolean;
  textChunkIds: number[]; // Which chunks to show
  label: string;
}