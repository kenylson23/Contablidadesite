import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import AnimatedSection from "@/components/ui/animated-section";

export default function Testimonials() {
  const testimonials = [
    {
      name: "João Mendes",
      company: "CEO, Mendes & Filhos Lda",
      text: "A Ganhos e Perdas revolucionou a gestão financeira da nossa empresa. O atendimento é excepcional e os relatórios ajudam-nos a tomar decisões mais assertivas.",
      initials: "JM"
    },
    {
      name: "Ana Silva",
      company: "Directora Financeira, TechAngola",
      text: "Profissionalismo e competência técnica de alto nível. Recomendo vivamente os serviços da Ganhos e Perdas a qualquer empresa séria.",
      initials: "AS"
    },
    {
      name: "Rui Cardoso",
      company: "Proprietário, Cardoso Importações",
      text: "Desde que começámos a trabalhar com eles, a nossa empresa cresceu 40%. O apoio na optimização fiscal foi fundamental para esse sucesso.",
      initials: "RC"
    }
  ];

  return (
    <section id="depoimentos" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">O Que Dizem Nossos Clientes</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A confiança dos nossos clientes é o nosso maior património. 
            Veja como transformámos os negócios de empresas em todo o Angola.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={testimonial.name} delay={index * 0.1}>
              <Card className="h-full group hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold mr-4">
                      {testimonial.initials}
                    </div>
                    <div>
                      <div className="font-semibold text-card-foreground">
                        {testimonial.name}
                      </div>
                      <div className="text-muted-foreground text-sm">
                        {testimonial.company}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex mb-4 text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  
                  <p className="text-muted-foreground italic">
                    "{testimonial.text}"
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
