import React from 'react';

const SynthoCorpLogo: React.FC = () => (
    <div className="relative w-32 h-32 md:w-48 md:h-48 flex items-center justify-center">
        <div className="absolute w-full h-full border border-blue-400/50 rounded-full animate-spin" style={{ animationDuration: '10s' }}></div>
        <div className="absolute w-10/12 h-10/12 border-t border-blue-400/50 rounded-full animate-spin" style={{ animationDuration: '12s', animationDirection: 'reverse' }}></div>
        <div className="absolute w-8/12 h-8/12 border-b border-blue-400/50 rounded-full animate-spin" style={{ animationDuration: '15s' }}></div>
        <div className="text-center">
            <h2 className="text-2xl md:text-4xl font-bold text-white tracking-wider font-mono">SC</h2>
            <p className="text-xs md:text-sm text-blue-300">SynthoCorp</p>
        </div>
    </div>
);


interface UtopiaSectionProps {
    showScrollHint: boolean;
}

export const UtopiaSection: React.FC<UtopiaSectionProps> = ({ showScrollHint }) => {
    return (
        <section id="utopia" className="min-h-screen flex flex-col items-center justify-center text-center p-4 relative">
            <div className="relative z-10 flex flex-col items-center justify-center">
                <SynthoCorpLogo />
                <h1 className="text-3xl md:text-5xl font-bold mt-8 max-w-4xl leading-tight text-white animate-fade-in-down">
                    RAG-утечки: когда корпоративная база знаний становится источником риска.
                </h1>
                <p className="text-lg md:text-xl text-blue-200 mt-4 max-w-3xl animate-fade-in-up">
                    SynthoCorp представляет Syntho-Helper 1.0 — ИИ-ассистента, интегрированного с корпоративной базой знаний.
                </p>
            </div>
            {showScrollHint && (
                <div className="absolute bottom-10 z-10 animate-bounce">
                    <span className="text-sm text-gray-400">Листайте вниз</span>
                    <svg className="w-6 h-6 text-gray-400 mx-auto mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                </div>
            )}
        </section>
    );
};