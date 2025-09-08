import { Card, CardContent } from "@/components/ui/card";
import { 
  FileText, 
  BarChart3, 
  Building, 
  Users, 
  Scale, 
  Laptop,
  Check 
} from "lucide-react";
import AnimatedSection from "@/components/ui/animated-section";

export default function Services() {
  const services = [
    {
      icon: FileText,
      title: "Contabilidade Fiscal",
      description: "Gestão completa das obrigações fiscais, declarações de IRT, IVA e cumprimento das normativas angolanas.",
      features: ["Declarações fiscais", "Planejamento tributário", "Auditoria fiscal"]
    },
    {
      icon: BarChart3,
      title: "Consultoria Financeira",
      description: "Análise financeira estratégica para otimizar recursos e maximizar rentabilidade do seu negócio.",
      features: ["Análise de fluxo de caixa", "Planejamento estratégico", "Relatórios gerenciais"]
    },
    {
      icon: Building,
      title: "Constituição de Empresas",
      description: "Apoio completo na criação da sua empresa, desde o registro até o início das operações.",
      features: ["Registro comercial", "Licenciamento", "Estrutura societária"]
    },
    {
      icon: Users,
      title: "Recursos Humanos",
      description: "Gestão de folha de pagamento, contratos de trabalho e cumprimento da legislação laboral.",
      features: ["Folha de pagamento", "Contratos de trabalho", "Segurança social"]
    },
    {
      icon: Scale,
      title: "Auditoria",
      description: "Auditoria externa independente para garantir transparência e conformidade dos seus registos.",
      features: ["Auditoria financeira", "Compliance", "Relatórios de auditoria"]
    },
    {
      icon: Laptop,
      title: "Digitalização",
      description: "Modernização dos processos contabilísticos com tecnologia de ponta e sistemas integrados.",
      features: ["Sistema ERP", "Documentos digitais", "Relatórios em tempo real"]
    }
  ];

  return (
    <section id="servicos" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">Nossos Serviços</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Oferecemos soluções completas de contabilidade e consultoria financeira 
            adaptadas às necessidades específicas do mercado angolano.
          </p>
        </AnimatedSection>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <AnimatedSection key={service.title} delay={index * 0.1}>
              <Card className="h-full group hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:scale-105 cursor-pointer border-2 hover:border-primary/20">
                <CardContent className="p-8">
                  <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <service.icon className="h-8 w-8 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-card-foreground mb-4">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6">
                    {service.description}
                  </p>
                  
                  <ul className="text-muted-foreground space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center">
                        <Check className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
