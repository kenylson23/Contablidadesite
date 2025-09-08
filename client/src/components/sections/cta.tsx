import { Button } from "@/components/ui/button";
import { Phone, Calendar } from "lucide-react";
import AnimatedSection from "@/components/ui/animated-section";

export default function CTA() {
  const scrollToContact = () => {
    const element = document.getElementById("contato");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="hero-gradient text-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          <h2 className="text-4xl font-bold mb-6">
            Transforme Suas Finanças <span className="gradient-text">Hoje Mesmo</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Não deixe que a gestão financeira seja um obstáculo ao crescimento da sua empresa. 
            Contacte-nos agora e descubra como podemos ajudar.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="primary-gradient hover:primary-hover-gradient text-primary-foreground px-8 py-4 font-semibold text-lg transition-all transform hover:scale-105 hover:shadow-xl"
              data-testid="cta-call-btn"
            >
              <Phone className="mr-2 h-5 w-5" />
              Ligar Agora: +244 923 456 789
            </Button>
            <Button 
              onClick={scrollToContact}
              variant="outline" 
              size="lg"
              className="border-2 border-white text-white px-8 py-4 font-semibold text-lg hover:bg-white hover:!text-secondary transition-all group"
              data-testid="cta-meeting-btn"
            >
              <Calendar className="mr-2 h-5 w-5 group-hover:text-secondary" />
              Agendar Reunião
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
