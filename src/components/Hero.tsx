import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-catering.jpg";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[100dvh] sm:min-h-screen flex items-center justify-center overflow-hidden py-20 sm:py-0">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-elegant" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <h1 className="font-heading text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-elegant-foreground mb-4 sm:mb-6">
          Inaya's
          <span className="block text-warm">Catering & Events</span>
        </h1>
        
        <p className="text-lg sm:text-xl md:text-2xl text-elegant-foreground/90 mb-3 sm:mb-4 font-light">
          Unique Flavours, Unique Events
        </p>
        
        <p className="text-base sm:text-lg text-elegant-foreground/80 mb-6 sm:mb-8 max-w-2xl mx-auto px-0 sm:px-2">
          Creating memorable culinary experiences for your special occasions with authentic flavors and professional service.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center">
          <Button 
            size="lg" 
            className="bg-warm text-warm-foreground hover:bg-warm/90 font-semibold px-6 sm:px-8 py-3 min-h-[48px] text-base sm:text-lg shadow-warm w-full sm:w-auto"
            onClick={() => scrollToSection('menu')}
          >
            View Our Menu
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="border-elegant-foreground/50 text-elegant-foreground hover:bg-elegant-foreground/20 bg-transparent font-semibold px-6 sm:px-8 py-3 min-h-[48px] text-base sm:text-lg w-full sm:w-auto"
            onClick={() => scrollToSection('contact')}
          >
            Get Quote
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;