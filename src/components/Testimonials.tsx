import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ahmad R.",
    rating: 5,
    text: "Excellent deep cleaning service! My sofa looks brand new after their treatment. Very professional team, arrived on time and did a thorough job.",
    service: "Sofa Cleaning",
  },
  {
    name: "Sarah L.",
    rating: 5,
    text: "Best carpet cleaning in KL! They removed stains I thought were permanent. Highly recommend Wonderboys to anyone looking for quality cleaning.",
    service: "Carpet Cleaning",
  },
  {
    name: "David T.",
    rating: 5,
    text: "Very thorough mattress cleaning. The team was friendly, professional and on time. My mattress feels and smells fresh again. Will definitely book again!",
    service: "Mattress Cleaning",
  },
  {
    name: "Nurul H.",
    rating: 5,
    text: "Used their post-tenancy cleaning service and my landlord was impressed. Got my full deposit back! Great value for money.",
    service: "Post-Tenancy Cleaning",
  },
  {
    name: "Jason W.",
    rating: 4,
    text: "Professional curtain steaming service. They were careful with my curtains and the results were fantastic. Quick and efficient.",
    service: "Curtain Steaming",
  },
  {
    name: "Mei Ling C.",
    rating: 5,
    text: "Called them for an urgent cleaning before a family gathering. They accommodated my schedule and delivered outstanding results. Thank you Wonderboys!",
    service: "Deep Cleaning",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-minimal text-primary tracking-[0.3em] mb-4">TESTIMONIALS</p>
          <h2 className="text-3xl md:text-4xl font-light text-foreground tracking-wide">
            WHAT OUR CLIENTS SAY
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="fill-primary text-primary" />
              ))}
            </div>
            <span className="text-muted-foreground text-sm">4.8 on Google Reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-background border border-border rounded-lg p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    size={16}
                    className={
                      j < t.rating
                        ? "fill-primary text-primary"
                        : "text-muted-foreground"
                    }
                  />
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                "{t.text}"
              </p>
              <div className="border-t border-border pt-4">
                <p className="text-foreground font-medium text-sm">{t.name}</p>
                <p className="text-muted-foreground text-xs">{t.service}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://g.page/r/wonderboys-cleaning/review"
            target="_blank"
            rel="noopener noreferrer"
            className="text-minimal text-primary hover:text-primary/80 tracking-[0.2em] transition-colors duration-300"
          >
            SEE ALL REVIEWS ON GOOGLE →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
