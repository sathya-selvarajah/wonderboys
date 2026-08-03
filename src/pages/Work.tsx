import { useState } from "react";
import Navigation from "@/components/Navigation";
import projectCarpet from "@/assets/hero-cleaning.jpg";
import projectSofa from "@/assets/hero-cleaning.jpg";
import projectMattress from "@/assets/hero-cleaning.jpg";

const Work = () => {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const projects = [
    {
      image: projectCarpet,
      title: "Luxury Wool Carpet Restoration",
      location: "Residential Home",
      category: "CARPET",
      description: "Complete deep clean and stain removal on a premium wool carpet, bringing it back to its original glory.",
      area: "Living Room — 45m²",
      year: "2024"
    },
    {
      image: projectSofa,
      title: "Designer Sofa Revival",
      location: "Premium Apartment",
      category: "SOFA",
      description: "Full upholstery deep clean on a high-end fabric sofa, removing years of embedded dirt and restoring colour vibrancy.",
      area: "3-Seater + Ottoman",
      year: "2024"
    },
    {
      image: projectMattress,
      title: "Hotel Mattress Sanitisation",
      location: "Boutique Hotel",
      category: "MATTRESS",
      description: "Professional sanitisation and deep cleaning of 24 premium mattresses across all guest suites.",
      area: "24 King-Size Mattresses",
      year: "2024"
    }
  ];

  const categories = ["ALL", "CARPET", "SOFA", "MATTRESS", "UPHOLSTERY"];

  const filteredProjects = activeCategory === "ALL" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <h1 className="text-6xl md:text-8xl font-light text-architectural mb-8">
                OUR WORK
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl">
                Every project tells a story of renewal. Browse our recent cleaning transformations 
                and see the Wonderboys difference for yourself.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="pb-16">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap gap-8 justify-center md:justify-start">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`text-minimal transition-colors duration-300 relative group ${
                    activeCategory === category 
                      ? "text-primary" 
                      : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  {category}
                  <span className={`absolute bottom-0 left-0 w-full h-px bg-primary transition-transform duration-300 origin-left ${
                    activeCategory === category 
                      ? "scale-x-100" 
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}></span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-32">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16 lg:gap-20">
              {filteredProjects.map((project, index) => (
                <div key={index} className="group cursor-pointer">
                  <div className="relative overflow-hidden mb-8">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-[60vh] object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/20 transition-opacity duration-500" />
                    
                    <div className="absolute top-6 left-6 bg-primary/90 backdrop-blur-sm px-4 py-2">
                      <span className="text-minimal text-primary-foreground">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl lg:text-3xl font-light text-architectural mb-2 group-hover:text-primary transition-colors duration-500">
                        {project.title}
                      </h3>
                      <p className="text-minimal text-primary">
                        {project.location}
                      </p>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="flex gap-8 pt-4 border-t border-border">
                      <div>
                        <p className="text-minimal text-primary mb-1">SCOPE</p>
                        <p className="text-foreground">{project.area}</p>
                      </div>
                      <div>
                        <p className="text-minimal text-primary mb-1">YEAR</p>
                        <p className="text-foreground">{project.year}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32 bg-muted">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-light text-architectural mb-8">
              Ready for a
              <br />
              Fresh Start?
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              Book your professional clean today and experience the Wonderboys difference
            </p>
            <a 
              href="/contact" 
              className="inline-block text-minimal bg-primary text-primary-foreground px-12 py-4 hover:bg-secondary hover:text-secondary-foreground transition-colors duration-300"
            >
              BOOK YOUR CLEAN
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Work;
