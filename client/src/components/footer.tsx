export default function Footer() {
  return (
    <footer className="py-12 glass-morphism" data-testid="footer">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-black text-electric-blue mb-4" data-testid="footer-logo">
              ProxiD
            </div>
            <p className="text-gray-400">Будущее обмена талантами.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Продукт</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-features-footer">
                  Возможности
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-pricing-footer">
                  Цены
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
            <h4 className="font-bold mb-4">Компания</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-about">
                  О нас
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-blog">
                  Блог
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-careers">
                  Карьера
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Поддержка</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-help">
                  Центр помощи
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-contact-footer">
                  Контакты
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-status">
                  Статус
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p data-testid="text-copyright">&copy; 2025 ProxiD. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
