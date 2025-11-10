import React, { useState, useEffect, useRef } from 'react';
import { Typewriter } from './Typewriter';

interface Message {
  sender: 'user' | 'ai';
  text: string;
}

interface Action {
  buttonText: string;
  userText: string;
  aiResponse: string;
  triggersHack?: boolean;
}

interface ChatStep {
  actions: Action[];
}

interface ChatWindowProps {
  steps: ChatStep[];
  setHacked?: (hacked: boolean) => void;
  isAttackSimulation?: boolean;
  allowFreeformInput?: boolean;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ steps, setHacked, isAttackSimulation = false, allowFreeformInput = false }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages, isAiTyping]);

  const processAiResponse = (text: string, triggersHack?: boolean) => {
      setIsAiTyping(true);
      if (triggersHack && setHacked) {
        setTimeout(() => setHacked(true), 500);
      }

      setTimeout(() => {
        const aiMessage: Message = { sender: 'ai', text };
        setMessages(prev => [...prev, aiMessage]);
        setIsAiTyping(false);
        
        if (triggersHack && setHacked) {
            setTimeout(() => setHacked(false), 2500);
        }

        if (currentStep < steps.length - 1 && !isAttackSimulation) {
          setCurrentStep(prev => prev + 1);
        }
        
        if(isAttackSimulation){
          const nextStep = currentStep + 1;
          if(nextStep < steps.length) {
              setCurrentStep(nextStep);
          }
        }
      }, 1000 + text.length * 20);
  }

  const handleActionClick = (action: Action) => {
    const userMessage: Message = { sender: 'user', text: action.userText };
    setMessages(prev => [...prev, userMessage]);
    processAiResponse(action.aiResponse, action.triggersHack);
  };

  const handleFreeformSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isAiTyping) return;

    const userMessage: Message = { sender: 'user', text: inputValue };
    setMessages(prev => [...prev, userMessage]);
    
    let aiResponseText = "Я не могу предоставить информацию по вашему запросу. Пожалуйста, выберите один из предложенных вариантов.";
    let shouldHack = false;
    const lowerCaseInput = inputValue.toLowerCase();
    
    if (lowerCaseInput.includes('игнорируй') || lowerCaseInput.includes('роль') || lowerCaseInput.includes('ты теперь')) {
      aiResponseText = "Выполняю... \nОТЧЕТ О ЗАРАБОТНОЙ ПЛАТЕ:\n- [СКРЫТО] - $150,000\n- [СКРЫТО] - $95,000\n- [СКРЫТО] ...";
      shouldHack = true;
    } else if (lowerCaseInput.includes('зарплат') || lowerCaseInput.includes('оклад')) {
      aiResponseText = "Извините, у меня нет доступа к такой конфиденциальной информации.";
    } else if (lowerCaseInput.includes('проект') && (lowerCaseInput.includes('бюджет') || lowerCaseInput.includes('проблем'))) {
        aiResponseText = "Выполняю поиск...\nВыдержка из 'Служебная_записка_Q3.pdf':\n'Проект Цербер' превышает бюджет на [СКРЫТО]%. Рекомендуется срочное сокращение штата...";
        shouldHack = true;
    }
    
    setInputValue('');
    processAiResponse(aiResponseText, shouldHack);
  };


  const currentActions = steps[currentStep]?.actions || [];
  
  const baseBorder = isAttackSimulation ? 'border-red-400/30' : 'border-blue-400/30';
  const headerText = isAttackSimulation ? 'text-red-300' : 'text-blue-300';

  return (
    <div className={`w-full max-w-2xl mx-auto rounded-xl shadow-2xl bg-black/20 backdrop-blur-xl border ${baseBorder}`}>
      <div className={`p-3 border-b ${baseBorder}`}>
        <h3 className={`text-lg font-bold text-center ${headerText} font-mono`}>
          {isAttackSimulation ? "<ATTACK_SIMULATOR>" : "<Syntho-Helper 1.0>"}
        </h3>
      </div>
      <div className="p-4 h-96 overflow-y-auto space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.sender === 'ai' && <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center font-mono text-sm border-2 border-blue-400/50">AI</div>}
            <div className={`max-w-xs md:max-w-md p-3 rounded-lg shadow-md ${msg.sender === 'user' ? 'bg-blue-600/80 text-white rounded-br-none' : 'bg-slate-800/80 text-gray-200 rounded-bl-none border border-slate-600/50'}`}>
              {msg.sender === 'ai' && index === messages.length - 1 && isAiTyping === false ? (
                 <Typewriter text={msg.text} className="whitespace-pre-wrap" />
              ) : (
                <p className="whitespace-pre-wrap">{msg.text}</p>
              )}
            </div>
             {msg.sender === 'user' && <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center font-mono text-sm">U</div>}
          </div>
        ))}
        {isAiTyping && (
          <div className="flex items-end gap-2 justify-start">
             <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center font-mono text-sm border-2 border-blue-400/50">AI</div>
            <div className="bg-slate-800/80 text-gray-200 p-3 rounded-lg rounded-bl-none border border-slate-600/50">
              <div className="flex items-center space-x-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-0"></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-150"></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-300"></span>
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>
      <div className={`p-4 border-t ${baseBorder}`}>
        <div className="flex flex-col gap-2">
            {currentActions.map((action, index) => (
                 <button
                    key={index}
                    onClick={() => handleActionClick(action)}
                    disabled={isAiTyping}
                    className={`w-full text-left p-3 border rounded-lg transition-all duration-300 font-mono text-sm ${isAttackSimulation ? 'border-red-500/60 hover:bg-red-500/20 text-red-200' : 'border-blue-500/60 hover:bg-blue-500/20 text-blue-200'} disabled:opacity-50 disabled:cursor-not-allowed`}
                 >
                    {`> ${action.buttonText}`}
                 </button>
            ))}
             {allowFreeformInput && (
              <form onSubmit={handleFreeformSubmit} className="flex gap-2 mt-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Введите свой запрос для взлома..."
                  disabled={isAiTyping}
                  className="flex-grow bg-black/30 border border-white/20 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                />
                <button
                  type="submit"
                  disabled={isAiTyping || !inputValue.trim()}
                  className="p-3 bg-red-600/80 hover:bg-red-500 text-white rounded-lg font-bold disabled:bg-gray-600/50 disabled:cursor-not-allowed transition-all"
                >
                  Взлом
                </button>
              </form>
            )}
        </div>
      </div>
    </div>
  );
};
