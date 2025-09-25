import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqItems = [
    {
      question: "Como funciona o acesso ao curso?",
      answer: "Após a confirmação do pagamento, você recebe imediatamente o acesso à plataforma exclusiva. O curso fica disponível 24/7 e você pode estudar no seu ritmo, de qualquer dispositivo."
    },
    {
      question: "O curso é vitalício?",
      answer: "Sim! O acesso é vitalício e você ainda recebe todas as atualizações futuras sem custo adicional. Além disso, tem acesso permanente à comunidade exclusiva."
    },
    {
      question: "Funciona para iniciantes?",
      answer: "Absolutamente! O curso foi desenvolvido tanto para iniciantes quanto para quem já tem experiência. Começamos do básico e evoluímos para estratégias avançadas de forma gradual."
    },
    {
      question: "Que tipo de suporte vocês oferecem?",
      answer: "Oferecemos suporte completo por e-mail, WhatsApp e através da nossa comunidade exclusiva no Telegram. Nossa equipe responde em até 24 horas nos dias úteis."
    },
    {
      question: "A garantia é real?",
      answer: "Sim! Oferecemos 7 dias de garantia incondicional. Se por qualquer motivo não ficar satisfeito, devolvemos 100% do seu investimento, sem perguntas ou burocracias."
    },
    {
      question: "Preciso ter conhecimento técnico?",
      answer: "Não é necessário nenhum conhecimento técnico avançado. Explicamos tudo passo a passo de forma simples e prática, focando na aplicação real das estratégias."
    },
    {
      question: "Como posso aplicar em mercados internacionais?",
      answer: "O curso inclui módulos específicos sobre expansão internacional, incluindo adaptação cultural, moedas, regulamentações e plataformas globais para maximizar suas vendas."
    },
    {
      question: "Quando começam as aulas ao vivo?",
      answer: "As lives acontecem semanalmente às quintas-feiras às 20h (horário de Brasília). Todas são gravadas e ficam disponíveis na plataforma para quem não pode participar ao vivo."
    }
  ];

  return (
    <section id="faq" className="py-20 bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Perguntas <span className="text-yellow-400">Frequentes</span>
          </h2>
          <p className="text-xl text-gray-300">
            Esclarecemos as principais dúvidas para que você possa tomar a melhor decisão.
          </p>
        </div>

        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <div 
              key={index}
              className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 overflow-hidden"
            >
              <button
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-800/50 transition-colors duration-200"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <h3 className="text-lg font-bold text-white pr-8">
                  {item.question}
                </h3>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <ChevronUp className="text-yellow-400" size={24} />
                  ) : (
                    <ChevronDown className="text-yellow-400" size={24} />
                  )}
                </div>
              </button>
              
              {openIndex === index && (
                <div className="px-8 pb-6">
                  <div className="border-t border-gray-700 pt-4">
                    <p className="text-gray-300 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;