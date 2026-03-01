import { Card, CardContent } from "@/components/ui/card";
import { ChefHat, Calendar, Users, Utensils } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: ChefHat,
      title: "Professional Catering",
      description: "Exceptional culinary experiences crafted with fresh ingredients and authentic flavors for events of all sizes."
    },
    {
      icon: Calendar,
      title: "Event Planning",
      description: "Complete event coordination to make your special day unforgettable, from intimate gatherings to large celebrations."
    },
    {
      icon: Users,
      title: "Corporate Events",
      description: "Professional catering services for business meetings, conferences, and corporate functions with reliable service."
    },
    {
      icon: Utensils,
      title: "Custom Menus",
      description: "Personalized menu creation to match your preferences, dietary requirements, and cultural tastes."
    }
  ];

  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We provide comprehensive catering and event services to make your occasions truly special
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-elegant transition-all duration-300 bg-card/80 backdrop-blur-sm border-border/50">
              <CardContent className="p-8 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="p-4 rounded-full bg-warm/20 group-hover:bg-warm/30 transition-colors">
                    <service.icon className="w-8 h-8 text-warm-foreground" />
                  </div>
                </div>
                <h3 className="font-heading text-xl font-semibold text-primary mb-4">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;