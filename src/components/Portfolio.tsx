import projectCarpet from "@/assets/hero-cleaning.jpg";
import projectSofa from "@/assets/hero-cleaning.jpg";
import projectMattress from "@/assets/hero-cleaning.jpg";
import projectCurtain from "@/assets/project-curtain.jpg";

const Portfolio = () => {
  const projects = [
    {
      image: projectCarpet,
      title: "Deep Carpet Restoration",
      location: "RESIDENTIAL, 2024",
      description: "Complete deep clean and stain removal on a luxury wool carpet, restoring it to its original splendour"
    },
    {
      image: projectSofa,
      title: "Sofa Revival",
      location: "PREMIUM APARTMENT, 2024",
      description: "Full upholstery cleaning of a designer fabric sofa, removing years of embedded dirt and allergens"
    },
    {
      image: projectMattress,
      title: "Mattress Sanitisation",
      location: "BOUTIQUE HOTEL, 2024",
      description: "Professional deep cleaning and sanitisation of premium mattresses for a healthier sleep environment"
    },
    {
      image: projectCurtain,
      title: "Curtain Deep Clean",
      location: "CONDOMINIUM, 2024",
      description: "On-site steaming and deep cleaning of floor-to-ceiling curtains, removing dust, allergens and restoring fabric freshness"
    }
  ];

  return (
    <section id="work" className="py-32 bg-muted">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="text-minimal text-primary mb-4">OUR WORK</h2>
            <h3 className="text-4xl md:text-6xl font-light text-architectural">
              Recent Transformations
            </h3>
          </div>
          
          <div className="space-y-32">
            {projects.map((project, index) => (
              <div key={index} className="group">
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-[70vh] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/20 transition-opacity duration-500" />
                </div>
                
                <div className="mt-8 grid md:grid-cols-3 gap-8">
                  <div>
                    <h4 className="text-2xl font-light text-architectural mb-2">
                      {project.title}
                    </h4>
                    <p className="text-minimal text-primary">
                      {project.location}
                    </p>
                  </div>
                  
                  <div className="md:col-span-2">
                    <p className="text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
