import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Logo and Description */}
          <div className="lg:col-span-2">
            <img 
              src="/logo curso.png" 
              alt="Vendas Sem Fronteiras" 
              className="h-16 w-auto mb-6"
            />
            <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
              Transforme sua carreira digital e expanda seus negócios para qualquer lugar do mundo. 
              Junte-se aos milhares de empreendedores que já alcançaram o sucesso global.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: <Facebook size={20} />, href: "#" },
                { icon: <Instagram size={20} />, href: "#" },
                { icon: <Youtube size={20} />, href: "#" },
                { icon: <Linkedin size={20} />, href: "#" }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-gray-800 hover:bg-yellow-400 text-gray-300 hover:text-black rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Links Rápidos</h3>
            <ul className="space-y-3">
              {[
                { label: "O que vou aprender?", href: "#aprender" },
                { label: "Comunidade", href: "#comunidade" },
                { label: "Depoimentos", href: "#depoimentos" },
                { label: "Módulos", href: "#modulos" },
                { label: "FAQ", href: "#faq" }
              ].map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => document.getElementById(link.href.substring(1))?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-gray-300 hover:text-yellow-400 transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Contato & Suporte</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Mail className="text-yellow-400 flex-shrink-0 mt-1" size={18} />
                <div>
                  <p className="text-gray-300 text-sm">E-mail:</p>
                  <a href="mailto:suporte@vendassemfronteiras.com" className="text-white hover:text-yellow-400 transition-colors">
                    suporte@vendassemfronteiras.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Phone className="text-yellow-400 flex-shrink-0 mt-1" size={18} />
                <div>
                  <p className="text-gray-300 text-sm">WhatsApp:</p>
                  <a href="https://wa.me/244923224456" className="text-white hover:text-yellow-400 transition-colors">
                    +244 923 224 456
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="text-yellow-400 flex-shrink-0 mt-1" size={18} />
                <div>
                  <p className="text-gray-300 text-sm">Localização:</p>
                  <p className="text-white">São Paulo, Luanda</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-gray-400 text-center md:text-left">
              <p>© {currentYear} - <a href="https://manassesndombele.vercel.app/" className="underline">Manassés Ndombele</a>. Todos os direitos reservados.</p>
            </div>

            {/* Legal Links */}
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Termos de Uso
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Política de Reembolso
              </a>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-8 pt-8 border-t border-gray-800">
            <p className="text-gray-500 text-sm text-center leading-relaxed">
              <strong>Aviso Legal:</strong> Os resultados apresentados não garantem que você terá os mesmos resultados. 
              Seus resultados dependerão de sua dedicação, conhecimento adquirido e aplicação das estratégias ensinadas. 
              Este produto é destinado apenas para fins educacionais.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;