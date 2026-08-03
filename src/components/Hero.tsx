import heroImage from "@/assets/hero-cleaning.jpg";
import logo from "@/assets/logo.png";

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <img src={logo} alt="Wonderboys Cleaning" className="w-32 h-32 md:w-40 md:h-40 object-contain mx-auto mb-8 drop-shadow-lg reveal" />
        <h1 className="text-5xl md:text-7xl lg:text-8xl text-white text-architectural mb-6 reveal">
           Wonderboys
           <br />
           <span className="italic font-light">Cleaning</span>
        </h1>
        <p className="text-lg md:text-xl text-white/75 font-light tracking-wide max-w-2xl mx-auto mb-12 reveal-delayed">
          Deep cleaning sofas, carpets & upholstery for homes, offices and hospitality across Malaysia
        </p>
        <a
          href="/contact"
          className="inline-block text-minimal bg-accent text-accent-foreground px-10 py-4 hover:bg-primary hover:text-primary-foreground transition-colors duration-300 reveal-delayed"
        >
          BOOK A CLEAN
        </a>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 reveal-delayed">
        <div className="w-px h-16 bg-white/30" />
      </div>
    </section>
  );
};

export default Hero;
