import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calculator, Play, Shield, Clock, Award } from "lucide-react";

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contato");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="inicio" className="hero-gradient text-white pt-16 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.h1 
              className="text-4xl md:text-6xl font-bold mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Maximize Seus <span className="gradient-text">Ganhos</span>,<br />
              Minimize Suas <span className="gradient-text">Perdas</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-300 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Contabilidade profissional e consultoria financeira especializada para empresas em Angola. 
              Transforme suas finanças em vantagem competitiva.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Button 
                onClick={scrollToContact}
                size="lg" 
                className="primary-gradient hover:primary-hover-gradient text-primary-foreground px-8 py-4 font-semibold text-lg transition-all transform hover:scale-105 hover:shadow-xl"
                data-testid="hero-consultation-btn"
              >
                <Calculator className="mr-2 h-5 w-5" />
                Consultoria Gratuita
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-white text-white px-8 py-4 font-semibold text-lg hover:bg-white hover:text-secondary transition-all"
                data-testid="hero-presentation-btn"
              >
                <Play className="mr-2 h-5 w-5" />
                Ver Apresentação
              </Button>
            </motion.div>
            
            <motion.div 
              className="flex items-center mt-8 space-x-6 text-gray-300"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="flex items-center">
                <Shield className="h-5 w-5 text-primary mr-2" />
                <span>100% Seguro</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-primary mr-2" />
                <span>24/7 Suporte</span>
              </div>
              <div className="flex items-center">
                <Award className="h-5 w-5 text-primary mr-2" />
                <span>Certificado</span>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <img
              src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Equipe profissional de contabilidade em escritório moderno"
              className="rounded-xl shadow-2xl w-full h-auto transform hover:scale-105 transition-transform duration-300"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
