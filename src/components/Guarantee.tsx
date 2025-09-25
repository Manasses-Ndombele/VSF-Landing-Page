import React from 'react';
import { Shield, CheckCircle, ArrowRight } from 'lucide-react';

const Guarantee: React.FC = () => {
  return (
    <section id="garantia" className="py-20 bg-gradient-to-r from-yellow-400 to-yellow-500 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000' fill-opacity='0.1'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Guarantee Badge */}
          <div className="inline-flex items-center bg-black/10 backdrop-blur-sm text-black px-8 py-3 rounded-full font-bold text-xl mb-8">
            <Shield className="mr-3" size={32} />
            GARANTIA INCONDICIONAL
          </div>

          <h2 className="text-5xl md:text-7xl font-bold text-black mb-8 leading-tight">
            7 DIAS DE
            <span className="block">GARANTIA TOTAL</span>
          </h2>

          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-2xl md:text-3xl text-black/80 font-medium mb-8 leading-relaxed">
              Se nos próximos 7 dias você não ficar <strong>100% satisfeito</strong> com o curso, 
              devolvemos todo seu dinheiro sem perguntas ou burocracias.
            </p>

            <div className="bg-black/10 backdrop-blur-sm rounded-3xl p-8 border border-black/20">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-20 h-20 bg-black/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="text-black" size={40} />
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">
                    Sem Perguntas
                  </h3>
                  <p className="text-black/70">
                    Não fazemos perguntas. Se não gostar, é só pedir o reembolso.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-20 h-20 bg-black/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="text-black" size={40} />
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">
                    Sem Burocracias
                  </h3>
                  <p className="text-black/70">
                    Processo simples e rápido. Reembolso em até 5 dias úteis.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-20 h-20 bg-black/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="text-black" size={40} />
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">
                    100% Garantido
                  </h3>
                  <p className="text-black/70">
                    Total segurança no seu investimento. Risco zero para você.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Final CTA */}
          <div className="space-y-6">
            <p className="text-2xl font-bold text-black mb-8">
              Não deixe essa oportunidade passar. 
              <span className="block">Comece sua jornada rumo ao sucesso global!</span>
            </p>

            <button className="group bg-black hover:bg-gray-800 text-yellow-400 font-bold text-2xl rounded-full py-4 px-8 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl shadow-lg mb-6">
              ENTRAR PARA O VENDAS SEM FRONTEIRAS
            </button>

            <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8 text-black/70 text-lg">
              <div className="flex items-center space-x-2">
                <Shield size={20} />
                <span>Compra 100% segura</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle size={20} />
                <span>Acesso imediato</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle size={20} />
                <span>Suporte especializado</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Guarantee;