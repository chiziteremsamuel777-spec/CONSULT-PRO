import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">ConsultPro</h3>
            <p className="text-muted-foreground text-sm">
              Professional consulting services to help your business reach its
              full potential.
            </p>
            <div className="flex space-x-4">
              <Link
                href="#"
                className="text-muted-foreground hover:text-accent transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="text-muted-foreground hover:text-accent transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">Quick Links</h3>
            <div className="space-y-2">
              <Link
                href="/"
                className="block text-muted-foreground hover:text-accent transition-colors text-sm"
              >
                Home
              </Link>
              <Link
                href="/services"
                className="block text-muted-foreground hover:text-accent transition-colors text-sm"
              >
                Services
              </Link>
              <Link
                href="/gallery"
                className="block text-muted-foreground hover:text- transition-colors text-sm"
              >
                Gallery
              </Link>
              <Link
                href="/contact"
                className="block text-muted-foreground hover:text-accent transition-colors text-sm"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">Services</h3>
            <div className="space-y-2">
              <p className="text-muted-foreground text-sm">Business Strategy</p>
              <p className="text-muted-foreground text-sm">
                Digital Transformation
              </p>
              <p className="text-muted-foreground text-sm">
                Process Optimization
              </p>
              <p className="text-muted-foreground text-sm">Market Analysis</p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>info@consultpro.com</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>123 Business Ave, Suite 100</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">
            © 2024 ConsultPro. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
