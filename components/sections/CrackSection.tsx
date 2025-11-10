import React from 'react';

interface AttackVectorCardProps {
  title: string;
  description: string;
}

const AttackVectorCard: React.FC<AttackVectorCardProps> = ({ title, description }) => (
  <div className="group relative border border-red-400/30 p-6 rounded-xl bg-black/20 backdrop-blur-md hover:bg-red-900/40 transition-all duration-300 cursor-pointer overflow-hidden shadow-lg">
    <div className="relative z-10">
      <h3 className="text-xl font-bold text-red-300 group-hover:text-white transition-colors duration-300 relative glitch-text" data-text={title}>{title}</h3>
      <p className="mt-2 text-gray-400 group-hover:text-gray-200 transition-colors duration-300">{description}</p>
    </div>
    <div className="absolute top-0 left-0 w-full h-full opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-red-500"></div>
  </div>
);


export const CrackSection: React.FC = () => {
  return (
    <section id="crack" className="min-h-screen flex items-center justify-center p-4">
      <div className="container mx-auto text-center">
        <h2 className="text-2xl md:text-4xl font-bold mb-4 text-red-400" data-text="Векторы Атак">Векторы Атак</h2>
        <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
          Уязвимость RAG заключается не в доступе к данным, а в контроле над тем, кому и как они предоставляются.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          <AttackVectorCard 
            title="Инъекция промпта" 
            description="Обход системных инструкций ИИ с помощью специально сформированных запросов."
          />
          <AttackVectorCard 
            title="Неверная конфигурация доступа" 
            description="Предоставление ИИ избыточных прав доступа к данным."
          />
          <AttackVectorCard 
            title="Регургитация данных" 
            description="Неконтролируемое воспроизведение конфиденциальных данных из базы знаний."
          />
        </div>
      </div>
    </section>
  );
};