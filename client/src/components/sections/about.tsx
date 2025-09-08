import { Award, Handshake, Rocket } from "lucide-react";
import AnimatedSection from "@/components/ui/animated-section";

export default function About() {
  const stats = [
    { value: "500+", label: "Clientes Ativos" },
    { value: "15+", label: "Anos de Experiência" },
    { value: "98%", label: "Satisfação" }
  ];

  const highlights = [
    {
      icon: Award,
      title: "Expertise Comprovada",
      description: "Equipe certificada com profundo conhecimento da legislação angolana e melhores práticas internacionais."
    },
    {
      icon: Handshake,
      title: "Relacionamento Próximo",
      description: "Acreditamos em parcerias duradouras, oferecendo atendimento personalizado e soluções sob medida."
    },
    {
      icon: Rocket,
      title: "Inovação Contínua",
      description: "Utilizamos tecnologia avançada para otimizar processos e entregar relatórios precisos em tempo real."
    }
  ];

  return (
    <section id="sobre" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection>
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Equipe de contadores profissionais analisando dados financeiros"
              className="rounded-xl shadow-lg w-full h-auto transform hover:scale-105 transition-transform duration-300"
            />
          </AnimatedSection>
          
          <AnimatedSection delay={0.2}>
            <h2 className="text-4xl font-bold text-secondary mb-6">
              Experiência que Transforma <span className="gradient-text">Resultados</span>
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Com mais de 15 anos no mercado angolano, a Ganhos e Perdas consolidou-se como 
              referência em serviços contabilísticos e consultoria financeira de excelência.
            </p>
            
            <div className="space-y-6">
              {highlights.map((highlight) => (
                <div key={highlight.title} className="flex items-start space-x-4">
                  <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <highlight.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-card-foreground mb-2">
                      {highlight.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-3 gap-6 mt-10 pt-8 border-t border-border">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
