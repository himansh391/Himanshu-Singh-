import Link from 'next/link';

const Header = () => {
  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/shop', label: 'Shop' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
    { href: '/blog', label: 'Blog' },
  ];

  return (
    <header className="bg-ivory-background/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 border-b border-gold-accent/20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-serif font-bold text-deep-green">
              Lakshira Jewels
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:space-x-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-deep-green hover:text-gold-accent transition-colors duration-300 font-medium">
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button className="text-deep-green hover:text-gold-accent">
              Search
            </button>
            <Link href="/wishlist" className="text-deep-green hover:text-gold-accent">
              Wishlist
            </Link>
            <Link href="/cart" className="text-deep-green hover:text-gold-accent">
              Cart
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button className="text-deep-green">
              Menu
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
