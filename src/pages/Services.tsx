import Navigation from "@/components/Navigation";

const Services = () => {
  const services = [
    {
      number: "01",
      title: "FURNITURE CLEANING",
      description: "Deep cleaning of sofas, dining chairs, office chairs and all upholstered furniture — restoring them to showroom condition"
    },
    {
      number: "02", 
      title: "CARPET CLEANING",
      description: "Professional cleaning for residential and office carpets, removing deep-set stains, dirt and allergens per square foot"
    },
    {
      number: "03",
      title: "BEDDING & MATTRESS",
      description: "Sanitising and deep cleaning of single, queen and king mattresses plus headboards and bed frames"
    },
    {
      number: "04",
      title: "CURTAIN CLEANING",
      description: "On-site steaming and full deep-clean services for curtains of all sizes, priced per square foot"
    },
    {
      number: "05",
      title: "CHILDREN'S ITEMS",
      description: "Specialised cleaning for baby mattresses, car seats and strollers — keeping your little ones safe and healthy"
    },
    {
      number: "06",
      title: "COMMERCIAL SERVICES",
      description: "Maintenance programs for offices, restaurants, bars and hotels — over 2,500 clients trust our regular cleaning schedule"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <section className="pt-32 pb-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-20">
              <h1 className="text-minimal text-primary mb-4">OUR SERVICES</h1>
              <h2 className="text-4xl md:text-6xl font-light text-architectural">
                What We Do
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-20 gap-y-16">
              {services.map((service, index) => (
                <div key={index} className="group">
                  <div className="flex items-start space-x-6">
                    <span className="text-minimal text-primary font-medium">
                      {service.number}
                    </span>
                    <div>
                      <h3 className="text-2xl font-light mb-4 text-architectural group-hover:text-primary transition-colors duration-500">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
