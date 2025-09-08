import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import AnimatedSection from "@/components/ui/animated-section";

// Schema for static form (Netlify Forms compatible)
const contactSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().optional(),
  company: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      // For static deployment, we'll use Netlify Forms
      const formData = new FormData();
      formData.append("form-name", "contact");
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("phone", data.phone || "");
      formData.append("company", data.company || "");
      formData.append("service", data.service || "");
      formData.append("message", data.message);

      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData as any).toString(),
      });

      toast({
        title: "Mensagem enviada com sucesso!",
        description: "Entraremos em contacto brevemente.",
      });
      form.reset();
    } catch (error) {
      toast({
        title: "Erro ao enviar mensagem",
        description: "Verifique os dados e tente novamente.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Endereço",
      details: "Rua da Independência, 123, Luanda, Angola"
    },
    {
      icon: Phone,
      title: "WhatsApp",
      details: "+244 949 639 932"
    },
    {
      icon: Mail,
      title: "Email",
      details: "info@ganhoseperdas.ao"
    },
    {
      icon: Clock,
      title: "Horário",
      details: "Seg-Sex: 8h-18h | Sáb: 8h-12h"
    }
  ];

  return (
    <section id="contato" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-secondary mb-6">
              Pronto para <span className="gradient-text">Crescer</span>?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Entre em contacto connosco hoje mesmo e descubra como podemos ajudar 
              a sua empresa a alcançar novos patamares de sucesso financeiro.
            </p>

            <div className="space-y-6">
              {contactInfo.map((info) => (
                <div key={info.title} className="flex items-center space-x-4">
                  <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center">
                    <info.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-card-foreground">{info.title}</div>
                    {info.title === "WhatsApp" ? (
                      <a 
                        href="https://wa.me/244949639932" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                        data-testid="contact-whatsapp-link"
                      >
                        {info.details}
                      </a>
                    ) : (
                      <div className="text-muted-foreground">{info.details}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <Card className="shadow-xl border-0">
              <CardContent className="p-8">
                <Form {...form}>
                  <form 
                    onSubmit={form.handleSubmit(onSubmit)} 
                    className="space-y-6"
                    data-netlify="true"
                    name="contact"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium text-card-foreground">
                              Nome Completo
                            </FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Seu nome completo" 
                                {...field}
                                data-testid="contact-name-input"
                                className="p-4 border-border focus:ring-2 focus:ring-primary"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="company"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium text-card-foreground">
                              Empresa
                            </FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Nome da empresa" 
                                {...field}
                                data-testid="contact-company-input"
                                className="p-4 border-border focus:ring-2 focus:ring-primary"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium text-card-foreground">
                              Email
                            </FormLabel>
                            <FormControl>
                              <Input 
                                type="email" 
                                placeholder="seu@email.com" 
                                {...field}
                                data-testid="contact-email-input"
                                className="p-4 border-border focus:ring-2 focus:ring-primary"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium text-card-foreground">
                              Telefone
                            </FormLabel>
                            <FormControl>
                              <Input 
                                type="tel" 
                                placeholder="+244 xxx xxx xxx" 
                                {...field}
                                data-testid="contact-phone-input"
                                className="p-4 border-border focus:ring-2 focus:ring-primary"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="service"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-card-foreground">
                            Serviço de Interesse
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger 
                                className="p-4 border-border focus:ring-2 focus:ring-primary"
                                data-testid="contact-service-select"
                              >
                                <SelectValue placeholder="Seleccione um serviço" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="contabilidade-fiscal">Contabilidade Fiscal</SelectItem>
                              <SelectItem value="consultoria-financeira">Consultoria Financeira</SelectItem>
                              <SelectItem value="constituicao-empresas">Constituição de Empresas</SelectItem>
                              <SelectItem value="recursos-humanos">Recursos Humanos</SelectItem>
                              <SelectItem value="auditoria">Auditoria</SelectItem>
                              <SelectItem value="digitalizacao">Digitalização</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-card-foreground">
                            Mensagem
                          </FormLabel>
                          <FormControl>
                            <Textarea 
                              rows={4} 
                              placeholder="Conte-nos mais sobre as suas necessidades..."
                              {...field}
                              data-testid="contact-message-textarea"
                              className="p-4 border-border focus:ring-2 focus:ring-primary resize-none"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full primary-gradient hover:primary-hover-gradient text-primary-foreground py-4 font-semibold text-lg transition-all transform hover:scale-105"
                      data-testid="contact-submit-btn"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Enviando...
                        </div>
                      ) : (
                        <>
                          <Send className="mr-2 h-5 w-5" />
                          Enviar Mensagem
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
