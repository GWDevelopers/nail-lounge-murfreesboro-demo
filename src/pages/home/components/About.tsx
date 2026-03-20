export default function About() {
  const features = [
    {
      icon: 'ri-shield-check-line',
      title: 'Licensed Professionals',
      description: 'Our experienced technicians are fully licensed and trained in the latest techniques'
    },
    {
      icon: 'ri-heart-pulse-line',
      title: 'Health & Safety',
      description: 'We follow strict sanitation protocols and use hospital-grade sterilization'
    },
    {
      icon: 'ri-star-smile-line',
      title: 'Premium Products',
      description: 'Only the finest quality polishes, gels, and treatment products for your nails'
    },
    {
      icon: 'ri-time-line',
      title: 'Flexible Hours',
      description: 'Open Tuesday through Sunday with convenient appointment times'
    }
  ];

  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-b from-rose-50/30 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900" style={{ fontFamily: 'Playfair Display, serif' }}>
              Welcome to Nail Lounge
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Located in the heart of Murfreesboro, TN, Nail Lounge is your destination for premium nail care services. We specialize in Nail Enhancements, Spa Manicures, and Spa Pedicures, delivering exceptional results in a relaxing and luxurious environment.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our team of skilled technicians is dedicated to providing personalized service and attention to detail. Whether you're looking for a classic manicure, intricate nail art, or a relaxing spa pedicure, we're here to make your experience unforgettable.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-rose-100 rounded-lg flex items-center justify-center">
                      <i className={`${feature.icon} text-2xl text-rose-500`}></i>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#booking"
                className="px-8 py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl text-center whitespace-nowrap cursor-pointer"
              >
                Book Now
              </a>
              <a
                href="#contact"
                className="px-8 py-4 bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 rounded-full font-medium transition-all duration-300 text-center whitespace-nowrap cursor-pointer"
              >
                Contact Us
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img
                    src="https://scontent-mxp1-1.xx.fbcdn.net/v/t39.30808-6/600116959_1526429108898280_5856431881584510628_n.jpg?stp=c0.296.1152.1152a_dst-jpg_s160x160_tt6&_nc_cat=102&ccb=1-7&_nc_sid=14ed46&_nc_ohc=WDc_3Khq-XQQ7kNvwGjGjTE&_nc_oc=AdlWy06zmRN5UiK3DczrB05VX60yR9VCwaoLhtl15McZkAgkotoD_6URsh-7QQRByes&_nc_zt=23&_nc_ht=scontent-mxp1-1.xx&_nc_gid=MBKE6ag0vFmqqqdJymrC2Q&_nc_ss=8&oh=00_AfyUVTeW85FwkIUszd_zdLuwYavCO9j2iSmB0zhJydexag&oe=69BE6BD7"
                    alt="Nail service"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                  <img
                    src="https://static.readdy.ai/image/8054a7de0b572fc3037c5f8704bad458/9da7ff07500b4aec4062340e25044fa8.png"
                    alt="Pedicure service"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                  <img
                    src="https://scontent-mxp2-1.xx.fbcdn.net/v/t39.30808-6/632321932_1568589421348915_1077802557661935514_n.jpg?stp=dst-jpg_s590x590_tt6&_nc_cat=104&ccb=1-7&_nc_sid=7b2446&_nc_ohc=3M1Ilrr_ztkQ7kNvwEstGfs&_nc_oc=AdmR-BTEJxtmALmBGiLLSlhSkT1Gs3sSNFdzlOytQaSdcYmxS1xPPovE9-kkYG40Z8A&_nc_zt=23&_nc_ht=scontent-mxp2-1.xx&_nc_gid=ce6juU58V-BwGiw01IxShw&_nc_ss=8&oh=00_Afzy3V2MJ6uc6WmHDSg2ENkUVGaHkMIUwtUYEiLHJBhmGQ&oe=69BE90E4"
                    alt="Nail art"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img
                    src="https://scontent-mxp1-1.xx.fbcdn.net/v/t39.30808-6/630864658_1568589408015583_2932897436661483273_n.jpg?stp=dst-jpg_s590x590_tt6&_nc_cat=106&ccb=1-7&_nc_sid=7b2446&_nc_ohc=82VMrj6IdTUQ7kNvwGx7ioN&_nc_oc=AdlN7xE1emQsVNjpG9x9KBij2H8TUdqBOnYVwKuFa-qeXMRfSro-_oqlM17qjU_u3kM&_nc_zt=23&_nc_ht=scontent-mxp1-1.xx&_nc_gid=ce6juU58V-BwGiw01IxShw&_nc_ss=8&oh=00_Afz8RGuisjugoodf2N0Y-i2xtCGGaspjFFgCgksIEc5RCg&oe=69BE70F2"
                    alt="Manicure"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}