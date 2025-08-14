export default function Navigation() {
  return (
    <nav className="fixed top-0 w-full z-50 glass-morphism">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-black text-electric-blue" data-testid="logo">
          ProxiD
        </div>
        
        <div className="hidden md:flex space-x-8">
          <a 
            href="#features" 
            className="text-white hover:text-electric-blue transition-colors"
            data-testid="link-features"
          >
            Features
          </a>
          <a 
            href="#pricing" 
            className="text-white hover:text-electric-blue transition-colors"
            data-testid="link-pricing"
          >
            Pricing
          </a>
          <a 
            href="#contact" 
            className="text-white hover:text-electric-blue transition-colors"
            data-testid="link-contact"
          >
            Contact
          </a>
        </div>
        
        <button 
          className="bg-electric-blue text-black px-6 py-2 rounded-lg font-bold hover:bg-deep-blue transition-colors no-shadow"
          data-testid="button-signin"
        >
          Sign In
        </button>
      </div>
    </nav>
  );
}
