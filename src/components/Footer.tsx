import { Instagram, Mail, Phone } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-luxury text-luxury-foreground py-8 sm:py-10 md:py-12 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          {/* Brand Section */}
          <div className="text-center md:text-left">
            <h3 className="font-heading text-xl sm:text-2xl font-bold mb-2 sm:mb-3">
              Inaya's Catering & Events
            </h3>
            <p className="text-luxury-foreground/80 mb-3 sm:mb-4">
              Unique Flavours, Unique Events
            </p>
            <p className="text-luxury-foreground/70 text-xs sm:text-sm leading-relaxed">
              Creating memorable culinary experiences for your special occasions with 
              authentic flavors and professional service.
            </p>
          </div>

          {/* Quick Contact */}
          <div className="text-center">
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Quick Contact</h4>
            <div className="space-y-2 sm:space-y-3">
              <a 
                href="tel:0790975335" 
                className="flex items-center justify-center md:justify-center space-x-2 text-luxury-foreground/80 hover:text-luxury-foreground transition-colors py-2 min-h-[44px] sm:min-h-0 text-sm sm:text-base"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>079 097 5335</span>
              </a>
              <a 
                href="mailto:nolwazi.mhayise@gmail.com" 
                className="flex items-center justify-center md:justify-center space-x-2 text-luxury-foreground/80 hover:text-luxury-foreground transition-colors py-2 min-h-[44px] sm:min-h-0 text-sm sm:text-base break-all"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>nolwazi.mhayise@gmail.com</span>
              </a>
              <a 
                href="https://instagram.com/Inaya_Kayise" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-center space-x-2 text-luxury-foreground/80 hover:text-luxury-foreground transition-colors py-2 min-h-[44px] sm:min-h-0 text-sm sm:text-base"
              >
                <Instagram className="w-4 h-4 shrink-0" />
                <span>@Inaya_Kayise</span>
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="text-center md:text-right">
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Our Services</h4>
            <div className="space-y-1 sm:space-y-2 text-luxury-foreground/80 text-sm sm:text-base">
              <p>Event Catering</p>
              <p>Corporate Functions</p>
              <p>Private Parties</p>
              <p>Custom Menus</p>
            </div>
          </div>
        </div>

        <div className="border-t border-luxury-foreground/20 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center">
          <p className="text-luxury-foreground/70 text-xs sm:text-sm px-2">
            © {currentYear} Inaya's Catering & Events. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;