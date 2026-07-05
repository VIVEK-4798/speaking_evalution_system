export const SPEAKING_TOPICS = [
  "Describe a book that has had a significant impact on your life. What is it about and why was it important?",
  "Describe a place you visited that you would like to return to. Where is it, what did you do, and why do you want to go back?",
  "Some people think that social media has a positive impact on society, while others disagree. Discuss both views and state your opinion.",
  "Describe a memorable journey you took in your childhood. Where did you go, who was with you, and what made it special?",
  "How has technology changed the way people communicate in your country? Discuss both positive and negative developments.",
  "Describe an environmental problem in your city or country. What causes it, and what are some potential solutions?",
  "Describe a person who has influenced you in your career or education. Who are they and what did you learn from them?",
  "Do you think public transport should be free for all citizens? State your reasons and support your opinion with examples.",
  "Describe a hobby or activity you enjoy doing in your free time. How did you start it and why do you enjoy it?",
  "Do you agree or disagree that artificial intelligence will replace most human jobs in the next 50 years? Why?",
  "Describe a traditional festival or celebration in your culture. What happens and why is it important?",
  "Describe a challenge you faced and successfully overcame. What was it, how did you handle it, and what did you learn?",
  "What is the importance of learning a second language in today's globalized world? Discuss your views.",
  "Describe a work of art (such as a painting, sculpture, or architecture) that you find impressive. Where did you see it and why?",
  "Should physical education be compulsory in schools for all students? Explain your opinion.",
  "Describe an important decision you made recently. What was it, how did you make it, and what were the consequences?"
];

export function getRandomTopic(): string {
  const index = Math.floor(Math.random() * SPEAKING_TOPICS.length);
  return SPEAKING_TOPICS[index];
}
