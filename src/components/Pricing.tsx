const Pricing = () => {
  const categories = [
    {
      title: "FURNITURE",
      items: [
        { name: "Sofa", price: "RM 60", note: "per seater" },
        { name: "Dining Chairs", price: "RM 15", note: "from" },
        { name: "Office Chairs", price: "RM 15", note: "from" },
      ],
    },
    {
      title: "BEDDING",
      items: [
        { name: "Single Mattress", price: "RM 80" },
        { name: "Queen Mattress", price: "RM 120" },
        { name: "King Mattress", price: "RM 150" },
        { name: "Bed Headboard", price: "RM 75", note: "from" },
        { name: "Bed Headboard & Frame", price: "RM 100", note: "from" },
      ],
    },
    {
      title: "CHILDREN",
      items: [
        { name: "Baby Mattress", price: "RM 50" },
        { name: "Car Seat", price: "RM 65" },
        { name: "Stroller", price: "RM 75" },
      ],
    },
    {
      title: "CARPETS",
      items: [
        { name: "Carpets", price: "RM 2.50", note: "per sq. ft." },
        { name: "Office Carpets", price: "RM 1.20", note: "per sq. ft." },
      ],
    },
    {
      title: "CURTAINS",
      items: [
        { name: "Steaming", price: "RM 0.50", note: "per sq. ft." },
        { name: "Full Deep-Clean", price: "RM 1.00", note: "per sq. ft." },
      ],
    },
  ];

  return (
    <section id="pricing" className="py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20">
            <h2 className="text-minimal text-primary mb-4">PRICING</h2>
            <h3 className="text-4xl md:text-6xl font-light text-architectural mb-6">
              Service & Price List
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Transparent pricing with no hidden fees. All rates include eco-friendly cleaning products.
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category) => (
              <div
                key={category.title}
                className="bg-card border border-border p-8 hover:border-primary/40 transition-colors duration-500 group"
              >
                <div className="mb-6">
                  <span className="text-minimal bg-primary/10 text-primary px-4 py-2 inline-block">
                    {category.title}
                  </span>
                </div>

                <div className="space-y-4">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-baseline justify-between gap-4"
                    >
                      <div className="flex items-baseline gap-2 min-w-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 relative top-[-2px]" />
                        <span className="text-foreground">
                          {item.name}
                          {item.note && (
                            <span className="text-muted-foreground text-sm ml-1">
                              ({item.note})
                            </span>
                          )}
                        </span>
                      </div>
                      <span className="text-primary font-medium whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Disclaimer */}
          <p className="text-center text-sm text-muted-foreground mt-12 max-w-xl mx-auto">
            * Rates will be adjusted accordingly to size & quantity. We aim to always provide a fair price!
          </p>

          {/* CTA */}
          <div className="text-center mt-16">
            <a
              href="/contact"
              className="inline-block text-minimal bg-primary text-primary-foreground px-12 py-4 hover:bg-secondary hover:text-secondary-foreground transition-colors duration-300"
            >
              GET A QUOTE
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
