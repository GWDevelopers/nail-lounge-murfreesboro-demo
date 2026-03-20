export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Nail Lounge
            </h3>
            <p className="text-gray-400 mb-4 text-sm leading-relaxed">
              Murfreesboro's premier destination for luxury nail care. Experience exceptional service and stunning results.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/nailloungemurfreesboro"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-rose-500 rounded-lg flex items-center justify-center transition-all cursor-pointer"
              >
                <i className="ri-facebook-fill text-lg"></i>
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-rose-500 rounded-lg flex items-center justify-center transition-all cursor-pointer"
              >
                <i className="ri-instagram-line text-lg"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#services" className="text-gray-400 hover:text-rose-400 transition-colors cursor-pointer">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-gray-400 hover:text-rose-400 transition-colors cursor-pointer">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-rose-400 transition-colors cursor-pointer">
                  About Us
                </a>
              </li>
              <li>
                <a href="#booking" className="text-gray-400 hover:text-rose-400 transition-colors cursor-pointer">
                  Book Appointment
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-rose-400 transition-colors cursor-pointer">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Spa Manicures</li>
              <li>Spa Pedicures</li>
              <li>Nail Enhancements</li>
              <li>Gel Polish</li>
              <li>Nail Art & Design</li>
              <li>Nail Repairs</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-gray-400">
                <i className="ri-map-pin-line text-rose-400 mt-1"></i>
                <span>2395 New Salem Hwy, Ste G<br />Murfreesboro, TN 37128</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="ri-phone-line text-rose-400"></i>
                <a href="tel:+16152033161" className="text-gray-400 hover:text-rose-400 transition-colors cursor-pointer">
                  (615) 203-3161
                </a>
              </li>
              <li className="flex items-center gap-2">
                <i className="ri-mail-line text-rose-400"></i>
                <a href="mailto:Nailloungeinc.615@gmail.com" className="text-gray-400 hover:text-rose-400 transition-colors cursor-pointer">
                  Nailloungeinc.615@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-gray-400">
                <i className="ri-time-line text-rose-400 mt-1"></i>
                <span>Tue-Sun: 9:30 AM - 7:00 PM<br />Monday: Closed</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} Nail Lounge Murfreesboro. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-rose-400 transition-colors cursor-pointer">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-rose-400 transition-colors cursor-pointer">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}