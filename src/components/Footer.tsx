import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-neutral-400 py-12 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-8">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 text-white">
              {/* <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-xl">M</span>
              </div> */}
              {/* <span className="font-bold text-xl tracking-tight">Merxpress</span> */}
              <img src="Merxpress-Logo.png" alt="logo" className="w-2/3 h-8 " />
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              Premium shopping destination for global brands. We bring quality and style together in one destination.
            </p>
            <div className="flex gap-4">
              <Button variant="outline" size="icon" className="w-9 h-9 rounded-full bg-transparent border-neutral-700 hover:bg-white hover:text-black">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="w-9 h-9 rounded-full bg-transparent border-neutral-700 hover:bg-white hover:text-black">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="w-9 h-9 rounded-full bg-transparent border-neutral-700 hover:bg-white hover:text-black">
                <Facebook className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Shop */}
          <div className="space-y-6">
            <h4 className="text-white font-semibold">Shop</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">All Products</Link></li>
              <li><button className="hover:text-white transition-colors">Electronics</button></li>
              <li><button className="hover:text-white transition-colors">Fashion</button></li>
              <li><button className="hover:text-white transition-colors">Home & Living</button></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-6">
            <h4 className="text-white font-semibold">Support</h4>
            <ul className="space-y-4 text-sm">
              <li><button className="hover:text-white transition-colors">Shipping Policy</button></li>
              <li><button className="hover:text-white transition-colors">Returns & Exchanges</button></li>
              <li><button className="hover:text-white transition-colors">FAQs</button></li>
              <li><button className="hover:text-white transition-colors">Contact Us</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-white font-semibold">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4" />
                <span>support@merxpress.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4" />
                <span>+1 (234) 567-890</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4" />
                <span>123 Shopping Plaza, NY 10001</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-12 sm:mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-medium uppercase tracking-widest">
          <p>© {currentYear} Merxpress 2.0. All rights reserved.</p>
          <div className="flex gap-6">
            <button className="hover:text-white">Privacy Policy</button>
            <button className="hover:text-white">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
}


