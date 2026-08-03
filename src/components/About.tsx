const About = () => {
  return (
    <section id="about" className="py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-minimal text-primary mb-4">ABOUT US</h2>
              <h3 className="text-4xl md:text-6xl font-light text-architectural mb-12">
                The Wonderboys Difference
              </h3>
              
              <div className="space-y-8">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Wonderboys Cleaning is a premier deep-cleaning service with a growing 
                  team of 20+ professionals. We specialise in furniture, carpets and fabric 
                  upholstery — keeping homes, offices, restaurants, bars and hotels 
                  looking their best.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Clean furniture plays a key role in the ambience of any space — it's 
                  one of the trademarks of a quality establishment. With Wonderboys at 
                  your service, never worry about another stain or spill again.
                </p>
              </div>
            </div>
            
            <div className="space-y-12">
              <div>
                <h4 className="text-minimal text-primary mb-6">OUR PROCESS</h4>
                <div className="space-y-6">
                  <div className="border-l-2 border-primary pl-6">
                    <h5 className="text-lg font-medium mb-2">Inspection</h5>
                    <p className="text-muted-foreground">Thorough assessment of fabric type, stains and condition</p>
                  </div>
                  <div className="border-l-2 border-primary pl-6">
                    <h5 className="text-lg font-medium mb-2">Deep Clean</h5>
                    <p className="text-muted-foreground">Professional-grade extraction removing dirt, allergens and bacteria</p>
                  </div>
                  <div className="border-l-2 border-primary pl-6">
                    <h5 className="text-lg font-medium mb-2">Protection</h5>
                    <p className="text-muted-foreground">Optional fabric protection to guard against future spills and stains</p>
                  </div>
                </div>
              </div>
              
              <div className="pt-8 border-t border-border">
                <div className="grid grid-cols-3 gap-8">
                  <div>
                    <h4 className="text-minimal text-primary mb-2">TEAM</h4>
                    <p className="text-xl">20+</p>
                  </div>
                  <div>
                    <h4 className="text-minimal text-primary mb-2">CLIENTS</h4>
                    <p className="text-xl">2500+</p>
                  </div>
                  <div>
                    <h4 className="text-minimal text-primary mb-2">SINCE</h4>
                    <p className="text-xl">2019</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
