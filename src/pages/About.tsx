import Navigation from "@/components/Navigation";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <section className="pt-32 pb-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-20 items-center">
              <div>
                <h1 className="text-minimal text-primary mb-4">ABOUT US</h1>
                <h2 className="text-4xl md:text-6xl font-light text-architectural mb-12">
                  The Wonderboys Story
                </h2>
                
                <div className="space-y-8">
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    What started as a side hustle in university has grown into a premier 
                    deep-cleaning service with a team of 20 and counting. Wonderboys Cleaning 
                    specialises in furniture, carpets and fabric upholstery — keeping homes, 
                    offices, restaurants, bars and hotels looking their best.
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
                  <h3 className="text-minimal text-primary mb-6">OUR PROCESS</h3>
                  <div className="space-y-6">
                    <div className="border-l-2 border-primary pl-6">
                      <h4 className="text-lg font-medium mb-2">Inspection</h4>
                      <p className="text-muted-foreground">Thorough assessment of fabric type, stains and condition</p>
                    </div>
                    <div className="border-l-2 border-primary pl-6">
                      <h4 className="text-lg font-medium mb-2">Deep Clean</h4>
                      <p className="text-muted-foreground">Professional-grade extraction removing dirt, allergens and bacteria</p>
                    </div>
                    <div className="border-l-2 border-primary pl-6">
                      <h4 className="text-lg font-medium mb-2">Protection</h4>
                      <p className="text-muted-foreground">Optional fabric protection to guard against future spills and stains</p>
                    </div>
                  </div>
                </div>
                
                <div className="pt-8 border-t border-border">
                  <div className="grid grid-cols-3 gap-8">
                    <div>
                      <h3 className="text-minimal text-primary mb-2">TEAM</h3>
                      <p className="text-xl">20+</p>
                    </div>
                    <div>
                      <h3 className="text-minimal text-primary mb-2">CLIENTS</h3>
                      <p className="text-xl">2500+</p>
                    </div>
                    <div>
                      <h3 className="text-minimal text-primary mb-2">SECTORS</h3>
                      <p className="text-xl">5+</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
