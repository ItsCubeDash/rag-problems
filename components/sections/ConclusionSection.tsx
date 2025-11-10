import React from 'react';

// const QrCodePlaceholder: React.FC = () => (
//     <div className="w-32 h-32 bg-white p-2 rounded-lg shadow-lg">
//         <svg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
//             <path fill="#000" d="M104 56H56v48h48zm-8 40H64V64h32zm88-40h-48v48h48zm-8 40h-32V64h32zM104 152H56v48h48zm-8 40H64v-32h32zm80 8v-24h-16v-8h16v-16h8v16h16v8h-16v24zm-48-24h-32v-8h32zm16-16v-8h-24v-8h-8v48h8v-16h24zm-48-16h-8v16h8zm-16 16v-8h-8v-8h-16v16h8v8h16zM88 88H64v8h24zm96 0h-24v8h24zm-96 96H64v8h24zm48 0h-8v8h8z" />
//         </svg>
//     </div>
// )

export const ConclusionSection: React.FC = () => {
    return (
        <section id="conclusion" className="min-h-screen flex flex-col items-center justify-center text-center p-4">
            <div className="container mx-auto bg-black/20 backdrop-blur-xl border border-white/20 p-8 rounded-2xl shadow-2xl">
                <h2 className="text-3xl md:text-5xl font-bold max-w-4xl leading-tight text-white mb-6">
                    Искусственный интеллект — мощный инструмент.
                </h2>
                <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
                   Безопасность RAG — это не дополнительная функция, а фундаментальное требование. Наша задача — создавать не только 'умных', но и безопасных ИИ-ассистентов.
                </p>
                <div className="flex flex-col items-center justify-center gap-8">
                    <div className="text-center">
                        <h3 className="text-4xl md:text-6xl font-bold text-blue-400">Спасибо за внимание.</h3>
                        <p className="text-2xl md:text-4xl text-white mt-2">Вопросы?</p>
                    </div>
                    {/* <QrCodePlaceholder /> */}
                </div>
            </div>
        </section>
    );
};