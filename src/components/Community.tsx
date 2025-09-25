import React from 'react';
import { MessageCircle, Users, Zap } from 'lucide-react';

const Community: React.FC = () => {
  return (
    <section id="comunidade" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Faça parte de uma <span className="text-yellow-400">comunidade exclusiva</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Aprenda, compartilhe e cresça junto com outros vendedores digitais que estão 
              conquistando mercados ao redor do mundo.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-yellow-400/10 rounded-lg flex items-center justify-center">
                  <Users className="text-yellow-400" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Networking Global</h3>
                  <p className="text-gray-300">Conecte-se com empreendedores de diferentes países e culturas.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-yellow-400/10 rounded-lg flex items-center justify-center">
                  <MessageCircle className="text-yellow-400" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Suporte 24/7</h3>
                  <p className="text-gray-300">Tire suas dúvidas e receba feedback em tempo real.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-yellow-400/10 rounded-lg flex items-center justify-center">
                  <Zap className="text-yellow-400" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Lives Exclusivas</h3>
                  <p className="text-gray-300">Participe de sessões ao vivo com especialistas e casos de sucesso.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3183190/pexels-photo-3183190.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Comunidade conectada"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400/20 to-blue-600/20 rounded-2xl" />
              
              {/* Floating Cards */}
              <div className="absolute -top-4 -right-4 bg-black/90 backdrop-blur-sm p-4 rounded-xl border border-yellow-400/30">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-white text-sm font-medium">1,847 membros online</span>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-black/90 backdrop-blur-sm p-4 rounded-xl border border-yellow-400/30">
                <div className="text-center">
                  <div className="text-yellow-400 font-bold text-lg">+50 países</div>
                  <div className="text-gray-300 text-sm">representados</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;