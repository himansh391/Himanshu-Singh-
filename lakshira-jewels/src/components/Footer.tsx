import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-deep-green text-ivory-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Newsletter */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-serif font-semibold mb-4">Join Our Newsletter</h3>
            <p className="text-sm mb-4">Get exclusive offers and style updates.</p>
            <form className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="bg-ivory-background text-deep-green px-4 py-2 rounded-l-md focus:outline-none w-full"
              />
              <button
                type="submit"
                className="bg-gold-accent text-deep-green px-4 py-2 rounded-r-md font-semibold hover:bg-opacity-90"
              >
                Sign Up
              </button>
            </form>
          </div>

          {/* Links */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-serif font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="hover:text-gold-accent">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-gold-accent">Contact Us</Link></li>
              <li><Link href="/policies/shipping" className="hover:text-gold-accent">Shipping Policy</Link></li>
              <li><Link href="/policies/returns" className="hover:text-gold-accent">Returns & Exchanges</Link></li>
              <li><Link href="/policies/terms" className="hover:text-gold-accent">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-serif font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-gold-accent">Instagram</a>
              <a href="#" className="hover:text-gold-accent">Facebook</a>
              <a href="#" className="hover:text-gold-accent">Pinterest</a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gold-accent/20 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Lakshira Jewels. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
