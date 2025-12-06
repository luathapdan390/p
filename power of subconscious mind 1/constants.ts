import { Question, QuestionType, TextChunk } from './types';

export const TEXT_CHUNKS: TextChunk[] = [
  {
    id: 1,
    title: "Intro & The Big Questions",
    content: `How This Book Can Work Miracles in Your Life
I have seen miracles happen to men and women in all walks of life all over the world. Miracles will happen to you, too—when you begin using the magic power of your subconscious mind. This book is designed to teach you that your habitual thinking and imagery mold, fashion, and create your destiny; for as a man thinketh in his subconscious mind, so is he.

Do you know the answers?
Why is one man sad and another man happy? Why is one man joyous and prosperous and another man poor and miserable? Why is one man fearful and anxious and another full of faith and confidence? Why does one man have a beautiful, luxurious home while another man lives out a meager existence in a slum? Why is one man a great success and another an abject failure? Why is one speaker outstanding and immensely popular and another mediocre and unpopular? Why is one man a genius in his work or profession while the other man toils and moils all his life without doing or accomplishing anything worth while? Why is one man healed of a so-called incurable disease and another isn’t? Why is it so many good, kind religious people suffer the tortures of the damned in their mind and body? Why is it many immoral and irreligious people succeed and prosper and enjoy radiant health? Why is one woman happily married and her sister very unhappy and frustrated? Is there an answer to these questions in the workings of your conscious and subconscious minds? There most certainly is.`
  },
  {
    id: 2,
    title: "Reason for Writing",
    content: `Reason for writing this book
It is for the express purpose of answering and clarifying the above questions and many others of a similar nature that motivated me to write this book. I have endeavored to explain the great fundamental truths of your mind in the simplest language possible. I believe that it is perfectly possible to explain the basic, foundational, and fundamental laws of life and of your mind in ordinary everyday language. You will find that the language of this book is that used in your daily papers, current periodicals, in your business offices, in your home, and in the daily workshop. I urge you to study this book and apply the techniques outlined therein; and as you do, I feel absolutely convinced that you will lay hold of a miracle-working power that will lift you up from confusion, misery, melancholy, and failure, and guide you to your true place, solve your difficulties, sever you from emotional and physical bondage, and place you on the royal road to freedom, happiness, and peace of mind. This miracle-working power of your subconscious mind can heal you of your sickness, make you vital and strong again. In learning how to use your inner powers, you will open the prison door of fear and enter into a life described by Paul as the glorious liberty of the sons of God.`
  },
  {
    id: 3,
    title: "Releasing Power & Prayer",
    content: `Releasing the miracle-working power
A personal healing will ever be the most convincing evidence of our subconscious powers. Over forty-two years ago I resolved a malignancy—in medical terminology it was called a sarcoma—by using the healing power of my subconscious mind which created me and still maintains and governs all my vital functions. The technique I applied is elaborated on in this book, and I feel sure that it will help others to trust the same Infinite Healing Presence lodged in the subconscious depths of all men. Through the kindly offices of my doctor friend, I suddenly realized that it was natural to assume that the Creative Intelligence which made all my organs, fashioned my body, and started my to the effectiveness of prayer. What of the many humble prayers of children, the simple thanksgiving of grace at the table daily, the faithful devotions wherein the individual seeks only communion with God? My work with people has made it necessary for me to study the various approaches to prayer. I have experienced the power of prayer in my own life, and I have talked and worked with many people who also have enjoyed the help of prayer. The problem usually is how to tell others how to pray. People who are in trouble have difficulty in thinking and acting reasonably. They need an easy formula to follow, an obviously workable pattern that is simple and specific. Often they must be led to approach the emergency.`
  },
  {
    id: 4,
    title: "Unique Features & Beliefs",
    content: `Unique feature of this book
The unique feature of this book is its down-to-earth practicality. Here you are presented with simple, usable techniques and formulas which you can easily apply in your workaday world. I have taught these simple processes to men and women all over the world, and recently over a thousand men and women of all religious affiliations attended a special class in Los Angeles where I presented the highlights of what is offered in the pages of this book. Many came from distances of two hundred miles for each class lesson. The special features of this book will appeal to you because they show you why oftentimes you get the opposite of what you prayed for and reveal to you the reasons why. People have asked me in all parts of the world and thousands of times, “Why is it I have prayed and prayed and got no answer?” In this book you will find the reasons for this common complaint. The many ways of impressing the subconscious mind and getting the right answers make this an extraordinarily valuable book and an ever-present help in time of trouble.

What do you believe?
It is not the thing believed in that brings an answer to man’s prayer; the answer to prayer results when the individual’s subconscious mind responds to the mental picture or thought in his mind. This law of belief is operating in all religions of the world heart, could heal its own handiwork. The ancient proverb says, “The doctor dresses the wound and God heals it.”

Wonders happen when you pray effectively
Scientific prayer is the harmonious interaction of the conscious and subconscious levels of mind scientifically directed for a specific purpose... (Remaining text included for context implicit in full view)`
  }
];

export const HEADINGS_OPTIONS = [
  "i. The Universal Nature of Belief and Its Psychological Truth",
  "ii. The Author's Personal Testimony to Subconscious Power",
  "iii. Big Questions About Life's Inequalities and Differences",
  "iv. Practicality and the Book's Distinctive Features",
  "v. A Call to Action and the Promise of Transformative Results",
  "vi. Scientific Prayer: The Harmonious Interaction of Mind Levels",
  "vii. The Fundamental Aim and Rationale for Writing",
  "viii. The Power of Habitual Thought and the Source of Miracles"
];

export const QUESTIONS: Question[] = [
  // Section 1: Matching Headings
  {
    id: 1,
    type: QuestionType.MATCHING_HEADINGS,
    text: "Section A (Paragraph 1)",
    options: HEADINGS_OPTIONS,
    correctAnswer: "viii. The Power of Habitual Thought and the Source of Miracles"
  },
  {
    id: 2,
    type: QuestionType.MATCHING_HEADINGS,
    text: "Section B (Paragraph 2: Do you know the answers?)",
    options: HEADINGS_OPTIONS,
    correctAnswer: "iii. Big Questions About Life's Inequalities and Differences"
  },
  {
    id: 3,
    type: QuestionType.MATCHING_HEADINGS,
    text: "Section C (Paragraph 3: Reason for writing this book)",
    options: HEADINGS_OPTIONS,
    correctAnswer: "vii. The Fundamental Aim and Rationale for Writing"
  },
  {
    id: 4,
    type: QuestionType.MATCHING_HEADINGS,
    text: "Section D (Paragraph 4: Releasing the miracle-working power)",
    options: HEADINGS_OPTIONS,
    correctAnswer: "ii. The Author's Personal Testimony to Subconscious Power"
  },
  {
    id: 5,
    type: QuestionType.MATCHING_HEADINGS,
    text: "Section E (Paragraph 5: Unique feature of this book)",
    options: HEADINGS_OPTIONS,
    correctAnswer: "iv. Practicality and the Book's Distinctive Features"
  },
  // Section 2: True/False/Not Given
  {
    id: 6,
    type: QuestionType.TRUE_FALSE_NOT_GIVEN,
    text: "The book's core message is that an individual's destiny is shaped by their habitual imagery and thinking.",
    correctAnswer: "TRUE"
  },
  {
    id: 7,
    type: QuestionType.TRUE_FALSE_NOT_GIVEN,
    text: "The author suggests that most good, kind religious individuals lead lives free from mental and physical suffering.",
    correctAnswer: "FALSE"
  },
  {
    id: 8,
    type: QuestionType.TRUE_FALSE_NOT_GIVEN,
    text: "The author intentionally avoided using common, everyday language in the book to maintain an academic tone.",
    correctAnswer: "FALSE"
  },
  {
    id: 9,
    type: QuestionType.TRUE_FALSE_NOT_GIVEN,
    text: "The author resolved a condition called sarcoma over four decades ago using the self-healing power of his subconscious mind.",
    correctAnswer: "TRUE"
  },
  {
    id: 10,
    type: QuestionType.TRUE_FALSE_NOT_GIVEN,
    text: "The special class in Los Angeles was attended by more than 2,000 individuals in total.",
    correctAnswer: "FALSE" // Text says "over a thousand"
  },
  {
    id: 11,
    type: QuestionType.TRUE_FALSE_NOT_GIVEN,
    text: "The concept of 'Scientific prayer' requires the conscious and subconscious minds to work together in a focused, deliberate manner.",
    correctAnswer: "TRUE"
  },
  {
    id: 12,
    type: QuestionType.TRUE_FALSE_NOT_GIVEN,
    text: "The author asserts that the specific religious affiliation is the primary factor determining whether a prayer is answered.",
    correctAnswer: "FALSE"
  },
  {
    id: 13,
    type: QuestionType.TRUE_FALSE_NOT_GIVEN,
    text: "The main reason many people get the opposite of what they prayed for is explained in the book.",
    correctAnswer: "TRUE"
  },
  {
    id: 14,
    type: QuestionType.TRUE_FALSE_NOT_GIVEN,
    text: "The university professor mentioned lacked a clear desire for perfect health, which prevented his healing.",
    correctAnswer: "FALSE"
  },
  {
    id: 15,
    type: QuestionType.TRUE_FALSE_NOT_GIVEN,
    text: "The author recommends reading the book multiple times, but he specifies that five reads are necessary for maximum benefit.",
    correctAnswer: "NOT GIVEN"
  },
  // Section 3: Summary Completion
  {
    id: 16,
    type: QuestionType.SUMMARY_COMPLETION,
    text: "The author claims that miracles occur when individuals access the hidden, 16___________________ of their subconscious mind.",
    correctAnswer: ["magic power", "miracle-working power"]
  },
  {
    id: 17,
    type: QuestionType.SUMMARY_COMPLETION,
    text: "A major reason for writing this book was to provide 17___________________ to questions about why people have such different life experiences.",
    correctAnswer: ["answers", "answering", "clarification"]
  },
  {
    id: 18,
    type: QuestionType.SUMMARY_COMPLETION,
    text: "The author was motivated to explain the foundational laws of life using 18___________________.",
    correctAnswer: ["ordinary everyday language", "simplest language"]
  },
  {
    id: 19,
    type: QuestionType.SUMMARY_COMPLETION,
    text: "The unique selling point of this book is its 19___________________...",
    correctAnswer: ["down-to-earth practicality", "practicality"]
  },
  {
    id: 20,
    type: QuestionType.SUMMARY_COMPLETION,
    text: "...which includes straightforward, 20___________________ that readers can easily implement in their daily lives.",
    correctAnswer: ["techniques and formulas", "techniques", "formulas"]
  }
];