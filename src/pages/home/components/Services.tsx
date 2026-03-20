export default function Services() {
  const services = [
    {
      icon: 'ri-hand-heart-line',
      title: 'Spa Manicures',
      description: 'Indulge in our luxurious spa manicures featuring exfoliation, massage, and premium polish application.',
      price: 'From $35'
    },
    {
      icon: 'ri-footprint-line',
      title: 'Spa Pedicures',
      description: 'Relax with our signature spa pedicures including foot soak, scrub, massage, and beautiful polish.',
      price: 'From $45'
    },
    {
      icon: 'ri-sparkling-2-line',
      title: 'Nail Enhancements',
      description: 'Expert acrylic and gel nail enhancements for length, strength, and stunning designs.',
      price: 'From $55'
    },
    {
      icon: 'ri-palette-line',
      title: 'Nail Art & Design',
      description: 'Custom nail art and intricate designs to express your unique style and personality.',
      price: 'From $10'
    },
    {
      icon: 'ri-contrast-drop-2-line',
      title: 'Gel Polish',
      description: 'Long-lasting gel polish application with chip-resistant shine for up to 3 weeks.',
      price: 'From $40'
    },
    {
      icon: 'ri-tools-line',
      title: 'Nail Repairs',
      description: 'Professional nail repair services to fix broken or damaged nails quickly and beautifully.',
      price: 'From $15'
    }
  ];

  return (
    <section id="services" className="py-20 px-4 bg-gradient-to-b from-white to-rose-50/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900" style={{ fontFamily: 'Playfair Display, serif' }}>
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our comprehensive range of professional nail care services designed to pamper and beautify
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group cursor-pointer"
            >
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-rose-500 transition-colors duration-300">
                <i className={`${service.icon} text-3xl text-rose-500 group-hover:text-white transition-colors duration-300`}></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">{service.title}</h3>
              <p className="text-gray-600 mb-4 text-sm leading-relaxed">{service.description}</p>
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span className="text-rose-500 font-semibold text-lg">{service.price}</span>
                <a href="#booking" className="text-gray-900 hover:text-rose-500 transition-colors cursor-pointer">
                  <i className="ri-arrow-right-line text-xl"></i>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#booking"
            className="inline-block px-8 py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
          >
            View Full Service Menu
          </a>
        </div>
      </div>
    </section>
  );
}