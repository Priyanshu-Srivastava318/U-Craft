import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background pt-16 pb-8 mt-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-white font-bold text-lg">
                U
              </div>
              <span className="font-bold text-lg">U-Craft</span>
            </div>
            <p className="text-background opacity-70 text-sm leading-relaxed">
              An immersive online marketplace celebrating artisanal talent and
              personalized creativity.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-bold text-lg mb-4">Explore</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/shop"
                  className="text-background opacity-70 hover:opacity-100 transition-opacity"
                >
                  Shop Products
                </Link>
              </li>
              <li>
                <Link
                  to="/artists"
                  className="text-background opacity-70 hover:opacity-100 transition-opacity"
                >
                  Browse Artists
                </Link>
              </li>
              <li>
                <Link
                  to="/exhibitions"
                  className="text-background opacity-70 hover:opacity-100 transition-opacity"
                >
                  Art Exhibitions
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-lg mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-background opacity-70 hover:opacity-100 transition-opacity"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-background opacity-70 hover:opacity-100 transition-opacity"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-background opacity-70 hover:opacity-100 transition-opacity"
                >
                  Shipping Info
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold text-lg mb-4">Connect</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <Twitter className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <Mail className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background border-opacity-20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background opacity-50 text-sm">
              &copy; 2024 U-Craft. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a
                href="#"
                className="text-background opacity-70 hover:opacity-100 transition-opacity"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-background opacity-70 hover:opacity-100 transition-opacity"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
