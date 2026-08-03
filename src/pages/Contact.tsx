import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon, CheckCircle } from "lucide-react";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const serviceOptions = [
  "Sofa Cleaning",
  "Carpet Cleaning",
  "Mattress Cleaning",
  "Upholstery Care",
  "Full Home Package",
];

const Contact = () => {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState<Date>();
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Name is required";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Valid email is required";
    if (!address.trim()) e.address = "Address is required";
    if (!service) e.service = "Please select a service";
    if (!date) e.date = "Please select a preferred date";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    toast({ title: "Quote request sent!", description: "We'll get back to you within 24 hours." });
  };

  if (submitted) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <section className="pt-32 pb-32 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-2xl mx-auto text-center py-20">
              <CheckCircle className="w-16 h-16 text-primary mx-auto mb-8" />
              <h2 className="text-4xl md:text-5xl font-light text-architectural mb-6">
                Thank You!
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                We've received your quote request and will be in touch within 24 hours.
              </p>
              <Button
                onClick={() => setSubmitted(false)}
                className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground text-minimal px-10 py-6"
              >
                SUBMIT ANOTHER REQUEST
              </Button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <section className="pt-32 pb-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-5 gap-20">
              {/* Left — Info */}
              <div className="lg:col-span-2">
                <h1 className="text-minimal text-primary mb-4">GET IN TOUCH</h1>
                <h2 className="text-4xl md:text-5xl font-light text-architectural mb-12">
                  Book Your
                  <br />
                  Clean Today
                </h2>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-minimal text-primary mb-2">EMAIL</h3>
                    <a href="mailto:hello@wonderboyscleaning.com" className="text-lg hover:text-primary transition-colors duration-300">
                      hello@wonderboyscleaning.com
                    </a>
                  </div>
                  <div>
                    <h3 className="text-minimal text-primary mb-2">PHONE</h3>
                    <a href="tel:+1234567890" className="text-lg hover:text-primary transition-colors duration-300">
                      +1 (234) 567-8900
                    </a>
                  </div>
                  <div>
                    <h3 className="text-minimal text-primary mb-2">SERVICE AREA</h3>
                    <address className="text-lg not-italic">
                      Serving the Greater
                      <br />
                      Metropolitan Area
                    </address>
                  </div>
                </div>

                <div className="mt-12 space-y-4">
                  <h3 className="text-minimal text-primary mb-4">FOLLOW US</h3>
                  <a href="#" className="block text-lg hover:text-primary transition-colors duration-300">Instagram</a>
                  <a href="#" className="block text-lg hover:text-primary transition-colors duration-300">Facebook</a>
                  <a href="#" className="block text-lg hover:text-primary transition-colors duration-300">Google Reviews</a>
                </div>
              </div>

              {/* Right — Form */}
              <div className="lg:col-span-3">
                <div className="bg-card border border-border p-8 md:p-12">
                  <h3 className="text-minimal text-primary mb-2">REQUEST A QUOTE</h3>
                  <p className="text-2xl font-light text-architectural mb-10">
                    Tell us about your cleaning needs
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name & Email */}
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="text-minimal text-muted-foreground mb-2 block">FULL NAME *</label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          maxLength={100}
                          className="w-full px-4 py-3 bg-background border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                          placeholder="John Smith"
                        />
                        {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="text-minimal text-muted-foreground mb-2 block">EMAIL *</label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          maxLength={255}
                          className="w-full px-4 py-3 bg-background border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                          placeholder="john@example.com"
                        />
                        {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="text-minimal text-muted-foreground mb-2 block">PHONE (OPTIONAL)</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        maxLength={20}
                        className="w-full px-4 py-3 bg-background border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                        placeholder="+1 (234) 567-8900"
                      />
                    </div>

                    {/* Address */}
                    <div>
                      <label className="text-minimal text-muted-foreground mb-2 block">ADDRESS *</label>
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        maxLength={300}
                        className="w-full px-4 py-3 bg-background border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                        placeholder="123 Main Street, Apt 4B, City"
                      />
                      {errors.address && <p className="text-destructive text-xs mt-1">{errors.address}</p>}
                    </div>

                    {/* Service & Date */}
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="text-minimal text-muted-foreground mb-2 block">SERVICE TYPE *</label>
                        <select
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className="w-full px-4 py-3 bg-background border border-border text-foreground focus:outline-none focus:border-primary transition-colors appearance-none"
                        >
                          <option value="" disabled>Select a service</option>
                          {serviceOptions.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                        {errors.service && <p className="text-destructive text-xs mt-1">{errors.service}</p>}
                      </div>
                      <div>
                        <label className="text-minimal text-muted-foreground mb-2 block">PREFERRED DATE *</label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <button
                              type="button"
                              className={cn(
                                "w-full px-4 py-3 bg-background border border-border text-left flex items-center justify-between focus:outline-none focus:border-primary transition-colors",
                                !date && "text-muted-foreground/50"
                              )}
                            >
                              {date ? format(date, "PPP") : "Pick a date"}
                              <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                            </button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={date}
                              onSelect={setDate}
                              disabled={(d) => d < new Date()}
                              initialFocus
                              className={cn("p-3 pointer-events-auto")}
                            />
                          </PopoverContent>
                        </Popover>
                        {errors.date && <p className="text-destructive text-xs mt-1">{errors.date}</p>}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="text-minimal text-muted-foreground mb-2 block">ADDITIONAL DETAILS (OPTIONAL)</label>
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        maxLength={1000}
                        rows={4}
                        className="w-full px-4 py-3 bg-background border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors resize-none"
                        placeholder="E.g. number of sofas, carpet size, specific stains..."
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground text-minimal py-6 transition-colors duration-300"
                    >
                      REQUEST A QUOTE
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      We'll respond within 24 hours with a personalised quote.
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
