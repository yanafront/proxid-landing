export default function Footer() {
  return (
    <footer className="py-12 glass-morphism" data-testid="footer">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-black text-electric-blue mb-4" data-testid="footer-logo">
              ProxiD
            </div>
            <p className="text-gray-400">The future of talent exchange.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-features-footer">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-pricing-footer">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-api">
                  API
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-about">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-blog">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-careers">
                  Careers
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-help">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-contact-footer">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-status">
                  Status
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p data-testid="text-copyright">&copy; 2025 ProxiD. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
