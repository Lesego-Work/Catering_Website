import { Instagram, Mail, Phone } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-luxury text-luxury-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="text-center md:text-left">
            <h3 className="font-heading text-2xl font-bold mb-3">
              Inaya's Catering & Events
            </h3>
            <p className="text-luxury-foreground/80 mb-4">
              Unique Flavours, Unique Events
            </p>
            <p className="text-luxury-foreground/70 text-sm leading-relaxed">
              Creating memorable culinary experiences for your special occasions with 
              authentic flavors and professional service.
            </p>
          </div>

          {/* Quick Contact */}
          <div className="text-center">
            <h4 className="font-semibold mb-4">Quick Contact</h4>
            <div className="space-y-3">
              <a 
                href="tel:0790975335" 
                className="flex items-center justify-center space-x-2 text-luxury-foreground/80 hover:text-luxury-foreground transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>079 097 5335</span>
              </a>
              <a 
                href="mailto:nolwazi.mhayise@gmail.com" 
                className="flex items-center justify-center space-x-2 text-luxury-foreground/80 hover:text-luxury-foreground transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>nolwazi.mhayise@gmail.com</span>
              </a>
              <a 
                href="https://instagram.com/Inaya_Kayise" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 text-luxury-foreground/80 hover:text-luxury-foreground transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>@Inaya_Kayise</span>
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="text-center md:text-right">
            <h4 className="font-semibold mb-4">Our Services</h4>
            <div className="space-y-2 text-luxury-foreground/80">
              <p>Event Catering</p>
              <p>Corporate Functions</p>
              <p>Private Parties</p>
              <p>Custom Menus</p>
            </div>
          </div>
        </div>

        <div className="border-t border-luxury-foreground/20 mt-8 pt-8 text-center">
          <p className="text-luxury-foreground/70 text-sm">
            © {currentYear} Inaya's Catering & Events. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;