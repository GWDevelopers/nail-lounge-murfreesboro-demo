export default function Gallery() {
  const images = [
    {
      src: 'https://scontent-mxp2-1.xx.fbcdn.net/v/t39.30808-6/632321932_1568589421348915_1077802557661935514_n.jpg?stp=dst-jpg_s590x590_tt6&_nc_cat=104&ccb=1-7&_nc_sid=7b2446&_nc_ohc=3M1Ilrr_ztkQ7kNvwEstGfs&_nc_oc=AdmR-BTEJxtmALmBGiLLSlhSkT1Gs3sSNFdzlOytQaSdcYmxS1xPPovE9-kkYG40Z8A&_nc_zt=23&_nc_ht=scontent-mxp2-1.xx&_nc_gid=ce6juU58V-BwGiw01IxShw&_nc_ss=8&oh=00_Afzy3V2MJ6uc6WmHDSg2ENkUVGaHkMIUwtUYEiLHJBhmGQ&oe=69BE90E4',
      alt: 'Beautiful nail art design'
    },
    {
      src: 'https://scontent-mxp1-1.xx.fbcdn.net/v/t39.30808-6/630864658_1568589408015583_2932897436661483273_n.jpg?stp=dst-jpg_s590x590_tt6&_nc_cat=106&ccb=1-7&_nc_sid=7b2446&_nc_ohc=82VMrj6IdTUQ7kNvwGx7ioN&_nc_oc=AdlN7xE1emQsVNjpG9x9KBij2H8TUdqBOnYVwKuFa-qeXMRfSro-_oqlM17qjU_u3kM&_nc_zt=23&_nc_ht=scontent-mxp1-1.xx&_nc_gid=ce6juU58V-BwGiw01IxShw&_nc_ss=8&oh=00_Afz8RGuisjugoodf2N0Y-i2xtCGGaspjFFgCgksIEc5RCg&oe=69BE70F2',
      alt: 'Elegant manicure'
    },
    {
      src: 'https://scontent-mxp2-1.xx.fbcdn.net/v/t39.30808-6/616811439_1552125092995348_3271937374483047963_n.jpg?stp=dst-jpg_s160x160_tt6&_nc_cat=100&ccb=1-7&_nc_sid=14ed46&_nc_ohc=nh-H8aFRecUQ7kNvwFDGmNe&_nc_oc=AdkiwQ37UsQjw9ycJHz2aOtFLkk3c9vAbNseRbPViju_B1N1HmoJcRsAZjwDmJ1ud10&_nc_zt=23&_nc_ht=scontent-mxp2-1.xx&_nc_gid=MBKE6ag0vFmqqqdJymrC2Q&_nc_ss=8&oh=00_AfyGYaPT4sBfX4_AvJx1XLvSJjxC3j1jExIa7UwkjV_cPw&oe=69BE6683',
      alt: 'Spa pedicure treatment'
    },
    {
      src: 'https://scontent-mxp1-1.xx.fbcdn.net/v/t39.30808-6/600116959_1526429108898280_5856431881584510628_n.jpg?stp=c0.296.1152.1152a_dst-jpg_s160x160_tt6&_nc_cat=102&ccb=1-7&_nc_sid=14ed46&_nc_ohc=WDc_3Khq-XQQ7kNvwGjGjTE&_nc_oc=AdlWy06zmRN5UiK3DczrB05VX60yR9VCwaoLhtl15McZkAgkotoD_6URsh-7QQRByes&_nc_zt=23&_nc_ht=scontent-mxp1-1.xx&_nc_gid=MBKE6ag0vFmqqqdJymrC2Q&_nc_ss=8&oh=00_AfyUVTeW85FwkIUszd_zdLuwYavCO9j2iSmB0zhJydexag&oe=69BE6BD7',
      alt: 'Gel nail enhancement'
    },
    {
      src: 'https://scontent-mxp2-1.xx.fbcdn.net/v/t39.30808-6/600363844_1526414148899776_6864873742820560095_n.jpg?stp=c448.0.1152.1152a_cp6_dst-jpg_s160x160_tt6&_nc_cat=110&ccb=1-7&_nc_sid=14ed46&_nc_ohc=Dq7xWb1AZ0MQ7kNvwEdbMVP&_nc_oc=AdmPI9i4AncjNw8P_oLtbgx4zOPnRq1hmZTmag0w8NNFgWJrNsUucHPFZ9E3jUTywTQ&_nc_zt=23&_nc_ht=scontent-mxp2-1.xx&_nc_gid=MBKE6ag0vFmqqqdJymrC2Q&_nc_ss=8&oh=00_Afxdu9GqZicXxUbbKwJXV4UjN2XYcy9G13TNH0nyYohTHg&oe=69BE8B7B',
      alt: 'Acrylic nails'
    },
    {
      src: 'https://scontent-mxp1-1.xx.fbcdn.net/v/t39.30808-6/600410956_1526414155566442_6186205307979962731_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s160x160_tt6&_nc_cat=108&ccb=1-7&_nc_sid=14ed46&_nc_ohc=NXzvN1OkOlwQ7kNvwFLcLYP&_nc_oc=AdlkDefoBD3_C5HIvdR4DI1zjhZoLH3mEQYUBlLZvRD7kWJlQj0YIJxT6WyuQ9GC7Ns&_nc_zt=23&_nc_ht=scontent-mxp1-1.xx&_nc_gid=MBKE6ag0vFmqqqdJymrC2Q&_nc_ss=8&oh=00_Afy4lsJURS3tRaguKisEAaLON2G-pzgCTiGEcTTNR5ACcQ&oe=69BE9180',
      alt: 'French manicure'
    },
    {
      src: 'https://scontent-mxp1-1.xx.fbcdn.net/v/t39.30808-6/599929509_1520316539509537_2053330835277157638_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s160x160_tt6&_nc_cat=102&ccb=1-7&_nc_sid=14ed46&_nc_ohc=JjC72cVzvy0Q7kNvwGa2nMv&_nc_oc=AdmcVtpW9E1y7loTtYhsl6ne35V72isVTVxp6S2mb8aWZB8KIleJk-8o8pbjSi_msAc&_nc_zt=23&_nc_ht=scontent-mxp1-1.xx&_nc_gid=MBKE6ag0vFmqqqdJymrC2Q&_nc_ss=8&oh=00_AfxXqPmk7kzOY7JQP78bL1ZnQF4qW6MfTuhRZ2lU44NRSQ&oe=69BE7E48',
      alt: 'Nail art designs'
    },
    {
      src: 'https://scontent-mxp1-1.xx.fbcdn.net/v/t39.30808-6/597484971_1519221782952346_3509092676439490071_n.jpg?stp=c0.89.1080.1080a_dst-jpg_s160x160_tt6&_nc_cat=102&ccb=1-7&_nc_sid=14ed46&_nc_ohc=zcGu52F1W38Q7kNvwGcjIiu&_nc_oc=AdnqvBMFGmDt9679CD8fYWFA06RY8eNlbahtRDdIKaHdzHItCFYddsGioPoMuhAeXbs&_nc_zt=23&_nc_ht=scontent-mxp1-1.xx&_nc_gid=MBKE6ag0vFmqqqdJymrC2Q&_nc_ss=8&oh=00_AfwG2ikdkSNoL5DwGU00LZo6xDUWOGWd-AyP7Ca4Q1AGJw&oe=69BE6500',
      alt: 'Luxury pedicure'
    },
    {
      src: 'https://scontent-mxp2-1.xx.fbcdn.net/v/t39.30808-6/596815490_1519145096293348_8189199847507104432_n.jpg?stp=c0.150.1545.1545a_dst-jpg_s160x160_tt6&_nc_cat=109&ccb=1-7&_nc_sid=14ed46&_nc_ohc=WgINZJW3CdsQ7kNvwFAQ9u7&_nc_oc=AdluWXHBCC0_ZmpFkbP542q37P3tJSKOb6SoXxksh5YQwG0Iom-P0ZEcbeR9fyX9dqU&_nc_zt=23&_nc_ht=scontent-mxp2-1.xx&_nc_gid=MBKE6ag0vFmqqqdJymrC2Q&_nc_ss=8&oh=00_AfzgpD9lKp9TwbOL1afRXalcRN9ikrPm4Jzzqgbgd0W14A&oe=69BE90CC',
      alt: 'Gel polish application'
    }
  ];

  return (
    <section id="gallery" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900" style={{ fontFamily: 'Playfair Display, serif' }}>
            Our Work
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Browse through our gallery of stunning nail designs and transformations
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative aspect-square overflow-hidden rounded-xl group cursor-pointer"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                <span className="text-white text-sm font-medium">{image.alt}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">Follow us on social media for more inspiration</p>
          <div className="flex justify-center gap-4">
            <a
              href="https://www.facebook.com/nailloungemurfreesboro"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-rose-100 hover:bg-rose-500 text-rose-500 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer"
            >
              <i className="ri-facebook-fill text-xl"></i>
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-rose-100 hover:bg-rose-500 text-rose-500 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer"
            >
              <i className="ri-instagram-line text-xl"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}