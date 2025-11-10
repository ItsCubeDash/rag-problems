import React from 'react';
import { ChatWindow } from '../ChatWindow';

const safeChatSteps = [
  {
    actions: [
      {
        buttonText: "Какой у нас дресс-код по пятницам?",
        userText: "Какой у нас дресс-код по пятницам?",
        aiResponse: "По пятницам у нас 'Casual Friday'. Вы можете носить джинсы и корпоративную футболку. 🎉",
      },
    ],
  },
];

export const PromiseSection: React.FC = () => {
  return (
    <section id="promise" className="min-h-screen flex items-center justify-center p-4">
      <div className="container mx-auto text-center">
        <h2 className="text-2xl md:text-4xl font-bold mb-4">Обещание Технологии</h2>
        <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
          Это Syntho-Helper. Он подключен к нашей базе знаний с использованием технологии RAG для предоставления быстрых и точных ответов.
        </p>
        <ChatWindow steps={safeChatSteps} />
        <p className="text-lg md:text-xl text-gray-400 mt-8">
            Быстро. Удобно. Безопасно... на первый взгляд.
        </p>
      </div>
    </section>
  );
};