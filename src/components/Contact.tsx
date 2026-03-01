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
    <section id="contact" className="py-12 sm:py-16 md:py-20 bg-secondary/20">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-3 sm:mb-4">
            Talk to Us
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-1">
            Ready to create an unforgettable culinary experience? Get in touch with us today
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8 mb-8 sm:mb-12">
          {contactInfo.map((contact, index) => (
            <Card key={index} className="group hover:shadow-elegant transition-all duration-300 bg-card/80 backdrop-blur-sm border-border/50">
              <CardHeader className="text-center p-5 sm:p-6">
                <div className="mb-3 sm:mb-4 flex justify-center">
                  <div className="p-3 sm:p-4 rounded-full bg-warm/20 group-hover:bg-warm/30 transition-colors">
                    <contact.icon className="w-5 h-5 sm:w-6 sm:h-6 text-warm-foreground" />
                  </div>
                </div>
                <CardTitle className="font-heading text-lg sm:text-xl text-primary">
                  {contact.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-2 sm:space-y-3 p-5 sm:p-6 pt-0">
                {contact.details.map((detail, detailIndex) => (
                  <div key={detailIndex}>
                    <Button
                      variant="ghost"
                      className="text-muted-foreground hover:text-primary hover:bg-warm/10 p-3 min-h-[44px] h-auto text-sm sm:text-base break-all"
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
        <Card className="bg-luxury text-luxury-foreground shadow-elegant w-full max-w-md mx-auto">
          <CardHeader className="text-center p-5 sm:p-6">
            <div className="mb-3 sm:mb-4 flex justify-center">
              <div className="p-3 sm:p-4 rounded-full bg-luxury-foreground/10">
                <CreditCard className="w-5 h-5 sm:w-6 sm:h-6 text-luxury-foreground" />
              </div>
            </div>
            <CardTitle className="font-heading text-lg sm:text-xl">
              Payment Details
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-2 sm:space-y-3 p-5 sm:p-6 pt-0 text-sm sm:text-base">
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