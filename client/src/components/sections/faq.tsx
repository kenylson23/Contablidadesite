import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import AnimatedSection from "@/components/ui/animated-section";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Que documentos preciso para iniciar os serviços?",
      answer: "Para iniciar os nossos serviços, necessitará dos documentos de constituição da empresa, NIF, registos contabilísticos anteriores (se existirem), e identificação dos sócios e administradores."
    },
    {
      question: "Quanto tempo demora a constituição de uma empresa?",
      answer: "O processo de constituição de empresa em Angola demora normalmente entre 15 a 30 dias úteis, dependendo da complexidade da estrutura societária e da rapidez na obtenção dos documentos necessários."
    },
    {
      question: "Oferecem serviços de contabilidade online?",
      answer: "Sim, oferecemos soluções digitais com acesso online aos seus dados contabilísticos, relatórios em tempo real e comunicação directa com a nossa equipa através de plataforma segura."
    },
    {
      question: "Qual é o prazo para entrega das declarações fiscais?",
      answer: "Cumprimos rigorosamente todos os prazos fiscais. As declarações são preparadas e submetidas com antecedência, e mantemos os clientes informados sobre todos os prazos relevantes."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-muted">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">Perguntas Frequentes</h2>
          <p className="text-xl text-muted-foreground">
            Esclarecemos as dúvidas mais comuns sobre os nossos serviços de contabilidade.
          </p>
        </AnimatedSection>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <Card className="overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-6 text-left flex justify-between items-center hover:bg-muted/50 transition-colors"
                  data-testid={`faq-question-${index}`}
                >
                  <span className="font-semibold text-card-foreground pr-4">
                    {faq.question}
                  </span>
                  {openIndex === index ? (
                    <ChevronUp className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  )}
                </button>
                
                {openIndex === index && (
                  <div 
                    className="px-6 pb-6 text-muted-foreground animate-fade-in-up"
                    data-testid={`faq-answer-${index}`}
                  >
                    {faq.answer}
                  </div>
                )}
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
