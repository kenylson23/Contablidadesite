import { TrendingUp } from "lucide-react";
import { FaFacebook, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function Footer() {
  const services = [
    "Contabilidade Fiscal",
    "Consultoria Financeira", 
    "Constituição de Empresas",
    "Recursos Humanos",
    "Auditoria"
  ];

  const company = [
    "Sobre Nós",
    "Equipa",
    "Carreiras",
    "Blog",
    "Contactos"
  ];

  return (
    <footer className="bg-secondary text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <TrendingUp className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">Ganhos e Perdas</span>
            </div>
            <p className="text-gray-300 mb-6">
              Contabilidade profissional e consultoria financeira especializada 
              para o crescimento sustentável do seu negócio em Angola.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-gray-300 hover:text-primary transition-colors"
                data-testid="footer-facebook"
              >
                <FaFacebook className="h-6 w-6" />
              </a>
              <a 
                href="#" 
                className="text-gray-300 hover:text-primary transition-colors"
                data-testid="footer-linkedin"
              >
                <FaLinkedin className="h-6 w-6" />
              </a>
              <a 
                href="#" 
                className="text-gray-300 hover:text-primary transition-colors"
                data-testid="footer-instagram"
              >
                <FaInstagram className="h-6 w-6" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6">Serviços</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a 
                    href="#" 
                    className="text-gray-300 hover:text-primary transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6">Empresa</h3>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item}>
                  <a 
                    href="#" 
                    className="text-gray-300 hover:text-primary transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6">Contacto</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start space-x-3">
                <span className="text-primary mt-1">📍</span>
                <span>
                  Rua da Independência, 123<br />
                  Luanda, Angola
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="text-primary">📞</span>
                <a 
                  href="https://wa.me/244949639932" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                  data-testid="footer-whatsapp-link"
                >
                  +244 949 639 932
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <span className="text-primary">✉️</span>
                <span>info@ganhoseperdas.ao</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-300">
          <p>&copy; 2025 Ganhos e Perdas. Todos os direitos reservados. | Política de Privacidade | Termos de Serviço</p>
          <p className="mt-2 text-sm">
            Feito por <a 
              href="https://www.instagram.com/keny_ggg/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-primary hover:text-primary/80 transition-colors font-medium"
              data-testid="footer-developer-link"
            >
              Kenylson Lourenço
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
