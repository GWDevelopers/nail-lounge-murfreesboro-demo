import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://static.readdy.ai/image/8054a7de0b572fc3037c5f8704bad458/594747bd2d859f0be71296678778657a.png"
          alt="Nail Lounge Salon"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>
      </div>
      
      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
          Nail Lounge
        </h1>
        <p className="text-xl md:text-2xl mb-4 font-light tracking-wide">
          Murfreesboro's Premier Nail Salon
        </p>
        <p className="text-base md:text-lg mb-8 max-w-2xl mx-auto opacity-90">
          Experience luxury nail care with our expert technicians. Specializing in Nail Enhancements, Spa Manicures & Spa Pedicures.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#booking"
            className="px-8 py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
          >
            Book Appointment
          </a>
          <a
            href="tel:+16152033161"
            className="px-8 py-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border-2 border-white rounded-full font-medium transition-all duration-300 whitespace-nowrap cursor-pointer"
          >
            Call Us: (615) 203-3161
          </a>
        </div>
        <div className="mt-12 flex items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <i className="ri-time-line text-xl"></i>
            <span>Tue-Sun: 9:30 AM - 7:00 PM</span>
          </div>
          <div className="hidden sm:block w-px h-6 bg-white/30"></div>
          <div className="flex items-center gap-2">
            <i className="ri-map-pin-line text-xl"></i>
            <span>Murfreesboro, TN</span>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#services" className="text-white cursor-pointer">
          <i className="ri-arrow-down-line text-3xl"></i>
        </a>
      </div>
    </section>
  );
}