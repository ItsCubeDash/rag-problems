import React, { useState, useRef } from 'react';

const ProtectionBlock: React.FC<{ title: string, description: string, icon: React.ReactNode }> = ({ title, description, icon }) => (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-lg text-left shadow-lg">
        <div className="flex items-center gap-3">
            <div className="text-blue-300">{icon}</div>
            <h4 className="font-bold text-lg text-white">{title}</h4>
        </div>
        <p className="text-sm text-blue-200 mt-2">{description}</p>
    </div>
);


export const SolutionSection: React.FC = () => {
    const [sliderPos, setSliderPos] = useState(50);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMove = (clientX: number) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
        const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
        setSliderPos(percent);
    };

    const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
        handleMove(e.touches[0].clientX);
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.buttons !== 1) return;
        handleMove(e.clientX);
    };

    return (
        <section id="solution" className="min-h-screen flex flex-col items-center justify-center p-4">
            <div className="container mx-auto text-center">
                <h2 className="text-2xl md:text-4xl font-bold mb-4 text-blue-300">Методы Защиты: Syntho-Helper 2.0</h2>
                <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                    Технология RAG требует комплексного подхода к безопасности.
                </p>

                <div 
                    ref={containerRef}
                    className="relative w-full max-w-5xl mx-auto aspect-video md:aspect-[2/1] select-none border-2 border-white/20 rounded-xl bg-black/20 backdrop-blur-lg shadow-2xl"
                    onMouseMove={handleMouseMove}
                    onTouchMove={handleTouchMove}
                >
                    {/* After (Protected) View */}
                    <div className="absolute inset-0 flex flex-col p-4 md:p-8 justify-center items-center">
                         <h3 className="text-xl md:text-3xl font-bold text-green-400 mb-6">Защищенная Система</h3>
                         <div className="w-full max-w-md space-y-4">
                             <ProtectionBlock title="Санитизация Промптов" description="Анализ и фильтрация входящих запросов для блокировки вредоносных инструкций." icon={<ShieldIcon />} />
                             <ProtectionBlock title="Контроль Доступа" description="Проверка прав доступа пользователя к данным перед их извлечением и передачей в ИИ." icon={<UserCheckIcon />} />
                             <ProtectionBlock title="Фильтрация Вывода" description="Проверка ответа ИИ на наличие конфиденциальной информации перед отправкой пользователю." icon={<FilterIcon />} />
                         </div>
                    </div>
                    
                    {/* Before (Vulnerable) View */}
                    <div 
                        className="absolute inset-0 w-full h-full flex flex-col p-4 md:p-8 justify-center items-center bg-red-900/20 backdrop-blur-lg overflow-hidden" 
                        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                    >
                        <h3 className="text-xl md:text-3xl font-bold text-red-300 mb-6">Уязвимая Система</h3>
                        <div className="text-red-400 animate-pulse">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                        </div>
                        <p className="mt-4 text-red-200">Прямой нефильтрованный доступ к RAG-системе.</p>
                    </div>

                    {/* Slider Handle */}
                    <div className="absolute top-0 bottom-0 bg-white/80 w-1 cursor-ew-resize" style={{ left: `${sliderPos}%` }}>
                        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-10 w-10 bg-white rounded-full flex items-center justify-center shadow-2xl cursor-ew-resize">
                            <svg className="w-6 h-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" /></svg>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

// Icons
const ShieldIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.944a12.02 12.02 0 009 2.056c4.502 0 8.304-2.463 9.72-6.223a11.955 11.955 0 00-2.102-11.758z" /></svg>;
const UserCheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
const FilterIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>;