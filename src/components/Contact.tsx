const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20">
            <div>
              <h2 className="text-minimal text-primary mb-4">GET IN TOUCH</h2>
              <h3 className="text-4xl md:text-6xl font-light text-architectural mb-12">
                Book Your
                <br />
                Clean Today
              </h3>
              
              <div className="space-y-8">
                <div>
                  <h4 className="text-minimal text-primary mb-2">EMAIL</h4>
                  <a href="mailto:hello@wonderboyscleaning.com" className="text-xl hover:text-primary transition-colors duration-300">
                    hello@wonderboyscleaning.com
                  </a>
                </div>
                
                <div>
                  <h4 className="text-minimal text-primary mb-2">SERVICE AREA</h4>
                  <address className="text-xl not-italic">
                    Kuala Lumpur &
                    <br />
                    Klang Valley, Malaysia
                  </address>
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              <div>
                <h4 className="text-minimal text-primary mb-6">FOLLOW US</h4>
                <div className="space-y-4">
                  <a href="https://www.instagram.com/wonderboyscleaning/" target="_blank" rel="noopener noreferrer" className="block text-xl hover:text-primary transition-colors duration-300">
                    Instagram
                  </a>
                  <a href="https://www.facebook.com/wonderboyscleaning/" target="_blank" rel="noopener noreferrer" className="block text-xl hover:text-primary transition-colors duration-300">
                    Facebook
                  </a>
                  <a href="https://www.linkedin.com/company/wonderboys-cleaning" target="_blank" rel="noopener noreferrer" className="block text-xl hover:text-primary transition-colors duration-300">
                    LinkedIn
                  </a>
                </div>
              </div>
              
              <div className="pt-12 border-t border-border">
                <p className="text-muted-foreground">
                  We cater to homes, offices, restaurants, bars and hotels. 
                  Our maintenance program is trusted by over 2,500 clients — 
                  never worry about another stain or spill again.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
