import React, { useState } from 'react';

interface AccordionItemProps {
    title: string;
    children: React.ReactNode;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ title, children }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-white/20">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center p-5 text-left text-lg font-semibold hover:bg-white/10 transition-colors"
            >
                <span>{title}</span>
                <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-45' : 'rotate-0'}`}>+</span>
            </button>
            <div className={`overflow-hidden transition-all duration-500 ${isOpen ? 'max-h-40' : 'max-h-0'}`}>
                <div className="p-5 pt-0 text-gray-300">
                    {children}
                </div>
            </div>
        </div>
    );
}

export const AftermathSection: React.FC = () => {
  return (
    <section id="aftermath" className="min-h-screen flex items-center justify-center p-4 relative">
        <div className="container mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-4 text-white relative glitch-text" data-text="Последствия Утечки">Последствия Утечки</h2>
            <p className="text-xl md:text-2xl text-gray-300 mb-12">
                Одна успешная атака может привести к множественным негативным последствиям для бизнеса.
            </p>

            <div className="max-w-3xl mx-auto text-left bg-black/20 backdrop-blur-lg rounded-xl border border-white/20 shadow-2xl">
                <AccordionItem title="[ + ] Финансовые потери">
                    Штрафы регуляторов (GDPR), падение стоимости акций, судебные иски от клиентов и сотрудников.
                </AccordionItem>
                <AccordionItem title="[ + ] Репутационный ущерб">
                    Потеря доверия клиентов и партнеров. Негативное освещение в СМИ, усложняющее привлечение инвестиций.
                </AccordionItem>
                <AccordionItem title="[ + ] Внутренний коллапс">
                    Деморализация команды, утечка квалифицированных кадров, раскрытие коммерческой тайны конкурентам.
                </AccordionItem>
            </div>
        </div>
    </section>
  );
};