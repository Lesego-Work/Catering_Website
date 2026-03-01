import { Card, CardContent } from "@/components/ui/card";
import eventsImage from "@/assets/events-hero.jpg";

const About = () => {
  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4 sm:mb-6">
              About Inaya's
            </h2>
            
            <div className="space-y-4 sm:space-y-6 text-muted-foreground leading-relaxed text-sm sm:text-base">
              <p className="sm:text-lg">
                At Inaya's Catering & Events, we believe that exceptional food brings people together. 
                Our passion for creating unique flavours and unforgettable events has made us a trusted 
                name in professional catering services.
              </p>
              
              <p>
                With years of experience in the culinary industry, we specialize in crafting authentic, 
                delicious meals that celebrate both tradition and innovation. Every dish we prepare is 
                made with the finest ingredients and attention to detail that our clients deserve.
              </p>
              
              <p>
                From intimate family gatherings to large corporate events, we pride ourselves on 
                delivering not just exceptional food, but a complete culinary experience that leaves 
                lasting memories for you and your guests.
              </p>
            </div>

            <Card className="mt-6 sm:mt-8 bg-warm/10 border-warm/20">
              <CardContent className="p-4 sm:p-6">
                <h3 className="font-heading text-xl font-semibold text-primary mb-3">
                  Our Commitment
                </h3>
                <p className="text-muted-foreground">
                  We are dedicated to providing professional, reliable service with a personal touch. 
                  Our team ensures that every event runs smoothly, allowing you to enjoy your special 
                  occasion worry-free.
                </p>
              </CardContent>
            </Card>
          </div>
          
          <div className="order-1 lg:order-2">
            <div className="relative rounded-2xl overflow-hidden">
              <img 
                src={eventsImage} 
                alt="Professional event setup by Inaya's Catering"
                className="rounded-2xl shadow-elegant w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-elegant opacity-20 rounded-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;