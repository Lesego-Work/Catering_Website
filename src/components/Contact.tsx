import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, Instagram, CreditCard } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone Numbers",
      details: ["079 097 5335", "079 376 8731"],
      action: (detail: string) => `tel:${detail.replace(/\s/g, '')}`
    },
    {
      icon: Mail,
      title: "Email",
      details: ["nolwazi.mhayise@gmail.com"],
      action: (detail: string) => `mailto:${detail}`
    },
    {
      icon: Instagram,
      title: "Instagram",
      details: ["@Inaya_Kayise"],
      action: (detail: string) => `https://instagram.com/${detail.replace('@', '')}`
    }
  ];

  return (
    <section id="contact" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Talk to Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to create an unforgettable culinary experience? Get in touch with us today
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {contactInfo.map((contact, index) => (
            <Card key={index} className="group hover:shadow-elegant transition-all duration-300 bg-card/80 backdrop-blur-sm border-border/50">
              <CardHeader className="text-center">
                <div className="mb-4 flex justify-center">
                  <div className="p-4 rounded-full bg-warm/20 group-hover:bg-warm/30 transition-colors">
                    <contact.icon className="w-6 h-6 text-warm-foreground" />
                  </div>
                </div>
                <CardTitle className="font-heading text-xl text-primary">
                  {contact.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-3">
                {contact.details.map((detail, detailIndex) => (
                  <div key={detailIndex}>
                    <Button
                      variant="ghost"
                      className="text-muted-foreground hover:text-primary hover:bg-warm/10 p-2 h-auto"
                      onClick={() => window.open(contact.action(detail), '_blank')}
                    >
                      {detail}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Banking Details */}
        <Card className="bg-luxury text-luxury-foreground shadow-elegant max-w-md mx-auto">
          <CardHeader className="text-center">
            <div className="mb-4 flex justify-center">
              <div className="p-4 rounded-full bg-luxury-foreground/10">
                <CreditCard className="w-6 h-6 text-luxury-foreground" />
              </div>
            </div>
            <CardTitle className="font-heading text-xl">
              Payment Details
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-2">
            <div className="space-y-1">
              <p className="font-semibold">Account Number</p>
              <p className="text-luxury-foreground/90">10236362933</p>
            </div>
            <div className="space-y-1">
              <p className="font-semibold">Branch Code</p>
              <p className="text-luxury-foreground/90">051001</p>
            </div>
            <div className="space-y-1">
              <p className="font-semibold">Bank</p>
              <p className="text-luxury-foreground/90">Standard Bank</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Contact;