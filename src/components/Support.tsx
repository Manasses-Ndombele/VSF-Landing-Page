import React from 'react';
import { Headphones, Mail, MessageCircle, Users } from 'lucide-react';

const Support: React.FC = () => {
  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex items-center justify-center">
            <div className="relative">
              <div className="w-64 h-64 bg-gradient-to-r from-yellow-400/20 to-blue-600/20 rounded-full flex items-center justify-center">
                <Headphones className="text-yellow-400" size={120} />
              </div>
              
              {/* Floating support badges */}
              <div className="absolute -top-4 -right-8 bg-black/90 backdrop-blur-sm p-3 rounded-xl border border-yellow-400/30 rotate-12">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-white text-sm font-medium">Online 24/7</span>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-8 bg-black/90 backdrop-blur-sm p-3 rounded-xl border border-yellow-400/30 -rotate-12">
                <div className="text-center">
                  <div className="text-yellow-400 font-bold text-lg">&lt;2h</div>
                  <div className="text-gray-300 text-xs">tempo resposta</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Suporte que realmente <span className="text-yellow-400">funciona</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Nossa equipe está sempre disponível para garantir que você tenha a melhor experiência 
              de aprendizado e tire o máximo proveito do curso.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-black/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-800 hover:border-yellow-400/30 transition-all duration-300">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-yellow-400/10 rounded-lg flex items-center justify-center">
                    <Mail className="text-yellow-400" size={20} />
                  </div>
                  <h3 className="text-white font-bold">E-mail</h3>
                </div>
                <p className="text-gray-300 text-sm">
                  Suporte técnico e dúvidas sobre o conteúdo respondidas em até 24h.
                </p>
              </div>

              <div className="bg-black/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-800 hover:border-yellow-400/30 transition-all duration-300">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-yellow-400/10 rounded-lg flex items-center justify-center">
                    <MessageCircle className="text-yellow-400" size={20} />
                  </div>
                  <h3 className="text-white font-bold">WhatsApp</h3>
                </div>
                <p className="text-gray-300 text-sm">
                  Atendimento direto para questões urgentes e suporte personalizado.
                </p>
              </div>

              <div className="md:col-span-2">
                <div className="bg-black/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-800 hover:border-yellow-400/30 transition-all duration-300">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-yellow-400/10 rounded-lg flex items-center justify-center">
                      <Users className="text-yellow-400" size={20} />
                    </div>
                    <h3 className="text-white font-bold">Comunidade Exclusiva</h3>
                  </div>
                  <p className="text-gray-300 text-sm">
                    Grupo privado no Telegram com networking, troca de experiências e suporte entre alunos. 
                    Mentores ativos diariamente para orientações em tempo real.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Support;