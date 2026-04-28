import { useState } from "react";
import { useSiteContent } from "@/hooks/use-site-content";
import { ADMIN_PASSWORD } from "@/lib/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, Save, Upload, Trash2, Plus } from "lucide-react";
import { Link } from "wouter";

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem("mide_admin_authed") === "true";
  });
  const [password, setPassword] = useState("");
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      localStorage.setItem("mide_admin_authed", "true");
      toast({
        title: "Access granted",
        description: "Welcome to the admin panel.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Access denied",
        description: "Incorrect password.",
      });
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("mide_admin_authed");
    toast({
      title: "Logged out",
      description: "You have been logged out.",
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-border/50 shadow-lg">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-primary/10 flex items-center justify-center rounded-full mb-4">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <CardTitle className="font-serif text-2xl">Admin Access</CardTitle>
            <CardDescription>Enter the password to manage site content.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>
              <Button type="submit" className="w-full">Login</Button>
              <div className="text-center mt-4">
                 <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    &larr; Back to public site
                 </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background/50 pb-20">
      <header className="bg-background border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="font-serif font-bold text-lg">Mide Admin</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              View Site
            </Link>
            <Button variant="outline" size="sm" onClick={handleLogout}>Logout</Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="profile" className="space-y-8">
          <TabsList className="bg-background border border-border w-full justify-start h-auto p-1 flex-wrap">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
            <TabsTrigger value="testimonials">Testimonials</TabsTrigger>
            <TabsTrigger value="pricing">Pricing</TabsTrigger>
            <TabsTrigger value="contact">Contact & Social</TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <ProfileEditor />
          </TabsContent>
          <TabsContent value="services">
            <ServicesEditor />
          </TabsContent>
          <TabsContent value="portfolio">
            <PortfolioEditor />
          </TabsContent>
          <TabsContent value="testimonials">
            <TestimonialsEditor />
          </TabsContent>
          <TabsContent value="pricing">
            <PricingEditor />
          </TabsContent>
          <TabsContent value="contact">
            <ContactEditor />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

function ProfileEditor() {
  const { content, updateProfile } = useSiteContent();
  const [profile, setProfile] = useState(content.profile);
  const { toast } = useToast();

  const handleSave = () => {
    updateProfile(profile);
    toast({ title: "Profile updated", description: "Changes saved to local storage." });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile({ ...profile, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile & Brand</CardTitle>
        <CardDescription>Update your personal information and brand details.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label>Name</Label>
            <Input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label>Brand Name</Label>
            <Input value={profile.brandName} onChange={(e) => setProfile({ ...profile, brandName: e.target.value })} />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label>Tagline</Label>
            <Input value={profile.tagline} onChange={(e) => setProfile({ ...profile, tagline: e.target.value })} />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label>Bio</Label>
            <Textarea 
              className="min-h-[200px]" 
              value={profile.bio} 
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })} 
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label>Profile Image</Label>
            <div className="flex items-center gap-6">
              <img src={profile.image} alt="Profile" className="w-24 h-24 rounded-full object-cover border-2 border-primary/20" />
              <div className="flex-1">
                <Input type="file" accept="image/*" onChange={handleImageUpload} />
                <p className="text-xs text-muted-foreground mt-2">Recommended: Square image, transparent or solid background.</p>
              </div>
            </div>
          </div>
        </div>
        <Button onClick={handleSave} className="w-full sm:w-auto">
          <Save className="w-4 h-4 mr-2" /> Save Changes
        </Button>
      </CardContent>
    </Card>
  );
}

function ServicesEditor() {
  const { content, updateServices } = useSiteContent();
  const [services, setServices] = useState(content.services);
  const { toast } = useToast();

  const handleSave = () => {
    updateServices(services);
    toast({ title: "Services updated", description: "Changes saved to local storage." });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Services</CardTitle>
        <CardDescription>Manage the services you offer.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {services.map((service, index) => (
          <div key={service.id} className="p-4 border border-border rounded-lg space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="font-medium">Service {index + 1}</h4>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input 
                  value={service.title} 
                  onChange={(e) => {
                    const newServices = [...services];
                    newServices[index].title = e.target.value;
                    setServices(newServices);
                  }} 
                />
              </div>
              <div className="space-y-2">
                <Label>Icon Name (Lucide)</Label>
                <Input 
                  value={service.icon} 
                  onChange={(e) => {
                    const newServices = [...services];
                    newServices[index].icon = e.target.value;
                    setServices(newServices);
                  }} 
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Description</Label>
                <Textarea 
                  value={service.description} 
                  onChange={(e) => {
                    const newServices = [...services];
                    newServices[index].description = e.target.value;
                    setServices(newServices);
                  }} 
                />
              </div>
            </div>
          </div>
        ))}
        <Button onClick={handleSave} className="w-full sm:w-auto">
          <Save className="w-4 h-4 mr-2" /> Save Changes
        </Button>
      </CardContent>
    </Card>
  );
}

function PortfolioEditor() {
  const { content, updatePortfolio } = useSiteContent();
  const [portfolio, setPortfolio] = useState(content.portfolio);
  const { toast } = useToast();

  const handleSave = () => {
    updatePortfolio(portfolio);
    toast({ title: "Portfolio updated", description: "Changes saved to local storage." });
  };

  const handleImageUpload = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newPortfolio = [...portfolio];
        newPortfolio[index].src = reader.result as string;
        setPortfolio(newPortfolio);
      };
      reader.readAsDataURL(file);
    }
  };

  const addItem = () => {
    setPortfolio([...portfolio, { id: Date.now().toString(), src: "", alt: "New item", span: "col-span-1 row-span-1", category: "Web" }]);
  };

  const removeItem = (index: number) => {
    const newPortfolio = [...portfolio];
    newPortfolio.splice(index, 1);
    setPortfolio(newPortfolio);
  };

  const CATEGORIES = ["Web", "AI Video", "UGC"];

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Portfolio</CardTitle>
            <CardDescription>Manage your portfolio items and grid layout.</CardDescription>
          </div>
          <Button onClick={addItem} size="sm" variant="outline"><Plus className="w-4 h-4 mr-2" /> Add Item</Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolio.map((item, index) => (
            <div key={item.id} className="p-4 border border-border rounded-lg space-y-4">
              <div className="aspect-video bg-secondary/20 rounded-md overflow-hidden relative mb-4">
                {item.src ? (
                  <img src={item.src} alt={item.alt} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">No image</div>
                )}
                <div className="absolute top-2 right-2 flex gap-2">
                  <Label htmlFor={`upload-${item.id}`} className="cursor-pointer bg-background/80 backdrop-blur-sm p-2 rounded-md hover:bg-background transition-colors shadow-sm">
                    <Upload className="w-4 h-4" />
                  </Label>
                  <Input id={`upload-${item.id}`} type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(index, e)} />
                  <button onClick={() => removeItem(index)} className="bg-destructive/80 text-destructive-foreground p-2 rounded-md hover:bg-destructive transition-colors shadow-sm">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description / Alt Text</Label>
                <Input 
                  value={item.alt} 
                  onChange={(e) => {
                    const newPortfolio = [...portfolio];
                    newPortfolio[index].alt = e.target.value;
                    setPortfolio(newPortfolio);
                  }} 
                />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <select
                  value={item.category ?? "Web"}
                  onChange={(e) => {
                    const newPortfolio = [...portfolio];
                    newPortfolio[index].category = e.target.value;
                    setPortfolio(newPortfolio);
                  }}
                  className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label>Grid Span (Tailwind classes)</Label>
                <Input 
                  value={item.span} 
                  onChange={(e) => {
                    const newPortfolio = [...portfolio];
                    newPortfolio[index].span = e.target.value;
                    setPortfolio(newPortfolio);
                  }} 
                />
              </div>
            </div>
          ))}
        </div>
        <Button onClick={handleSave} className="w-full sm:w-auto">
          <Save className="w-4 h-4 mr-2" /> Save Changes
        </Button>
      </CardContent>
    </Card>
  );
}

function TestimonialsEditor() {
  const { content, updateTestimonials } = useSiteContent();
  const [testimonials, setTestimonials] = useState(content.testimonials);
  const { toast } = useToast();

  const handleSave = () => {
    updateTestimonials(testimonials);
    toast({ title: "Testimonials updated", description: "Changes saved to local storage." });
  };

  const addItem = () => {
    setTestimonials([...testimonials, { id: Date.now().toString(), quote: "", name: "", brand: "", avatar: "", rating: 5 }]);
  };

  const removeItem = (index: number) => {
    const newTestimonials = [...testimonials];
    newTestimonials.splice(index, 1);
    setTestimonials(newTestimonials);
  };

  const handleImageUpload = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newTestimonials = [...testimonials];
        newTestimonials[index].avatar = reader.result as string;
        setTestimonials(newTestimonials);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Testimonials</CardTitle>
            <CardDescription>Manage client reviews.</CardDescription>
          </div>
          <Button onClick={addItem} size="sm" variant="outline"><Plus className="w-4 h-4 mr-2" /> Add Item</Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {testimonials.map((t, index) => (
          <div key={t.id} className="p-4 border border-border rounded-lg space-y-4">
             <div className="flex justify-between">
                <h4 className="font-medium">Testimonial {index + 1}</h4>
                <button onClick={() => removeItem(index)} className="text-destructive hover:text-destructive/80"><Trash2 className="w-4 h-4" /></button>
             </div>
             <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2 md:col-span-2">
                  <Label>Quote</Label>
                  <Textarea 
                    value={t.quote} 
                    onChange={(e) => {
                      const newT = [...testimonials];
                      newT[index].quote = e.target.value;
                      setTestimonials(newT);
                    }} 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input 
                    value={t.name} 
                    onChange={(e) => {
                      const newT = [...testimonials];
                      newT[index].name = e.target.value;
                      setTestimonials(newT);
                    }} 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Brand/Company</Label>
                  <Input 
                    value={t.brand} 
                    onChange={(e) => {
                      const newT = [...testimonials];
                      newT[index].brand = e.target.value;
                      setTestimonials(newT);
                    }} 
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Rating (1-5 stars)</Label>
                  <Input
                    type="number"
                    min={1}
                    max={5}
                    value={t.rating ?? 5}
                    onChange={(e) => {
                      const newT = [...testimonials];
                      const n = parseInt(e.target.value, 10);
                      newT[index].rating = isNaN(n) ? 5 : Math.max(1, Math.min(5, n));
                      setTestimonials(newT);
                    }}
                  />
                </div>
                <div className="space-y-2 md:col-span-2 flex items-center gap-4">
                  <img src={t.avatar} alt="Avatar" className="w-12 h-12 rounded-full object-cover bg-secondary" />
                  <Input type="file" accept="image/*" onChange={(e) => handleImageUpload(index, e)} />
                </div>
             </div>
          </div>
        ))}
        <Button onClick={handleSave} className="w-full sm:w-auto">
          <Save className="w-4 h-4 mr-2" /> Save Changes
        </Button>
      </CardContent>
    </Card>
  );
}

function PricingEditor() {
  const { content, updatePricing } = useSiteContent();
  const [pricing, setPricing] = useState(content.pricing);
  const { toast } = useToast();

  const handleSave = () => {
    updatePricing(pricing);
    toast({ title: "Pricing updated", description: "Changes saved to local storage." });
  };

  const handleFeatureChange = (tierIndex: number, featureIndex: number, value: string) => {
    const newPricing = [...pricing];
    newPricing[tierIndex].features[featureIndex] = value;
    setPricing(newPricing);
  };

  const addFeature = (tierIndex: number) => {
    const newPricing = [...pricing];
    newPricing[tierIndex].features.push("");
    setPricing(newPricing);
  };

  const removeFeature = (tierIndex: number, featureIndex: number) => {
    const newPricing = [...pricing];
    newPricing[tierIndex].features.splice(featureIndex, 1);
    setPricing(newPricing);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pricing</CardTitle>
        <CardDescription>Manage your pricing tiers and features.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {pricing.map((tier, index) => (
          <div key={tier.id} className="p-6 border border-border rounded-xl space-y-6">
            <div className="flex justify-between items-center border-b border-border/50 pb-4">
              <h4 className="font-serif text-xl font-medium">{tier.name} Tier</h4>
              <div className="flex items-center gap-2">
                 <input 
                   type="checkbox" 
                   id={`popular-${tier.id}`}
                   checked={tier.popular}
                   onChange={(e) => {
                      const newPricing = [...pricing];
                      // uncheck all others
                      newPricing.forEach(p => p.popular = false);
                      newPricing[index].popular = e.target.checked;
                      setPricing(newPricing);
                   }}
                 />
                 <Label htmlFor={`popular-${tier.id}`}>Highlight as Popular</Label>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Tier Name</Label>
                <Input value={tier.name} onChange={(e) => { const n = [...pricing]; n[index].name = e.target.value; setPricing(n); }} />
              </div>
              <div className="space-y-2">
                <Label>Price</Label>
                <Input value={tier.price} onChange={(e) => { const n = [...pricing]; n[index].price = e.target.value; setPricing(n); }} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Description</Label>
                <Input value={tier.description} onChange={(e) => { const n = [...pricing]; n[index].description = e.target.value; setPricing(n); }} />
              </div>
              
              <div className="space-y-4 md:col-span-2">
                 <div className="flex justify-between items-center">
                    <Label>Features</Label>
                    <Button type="button" variant="outline" size="sm" onClick={() => addFeature(index)}>Add Feature</Button>
                 </div>
                 <div className="space-y-2">
                    {tier.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex gap-2">
                        <Input value={feature} onChange={(e) => handleFeatureChange(index, fIndex, e.target.value)} />
                        <Button type="button" variant="destructive" size="icon" onClick={() => removeFeature(index, fIndex)}><Trash2 className="w-4 h-4" /></Button>
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          </div>
        ))}
        <Button onClick={handleSave} className="w-full sm:w-auto">
          <Save className="w-4 h-4 mr-2" /> Save Changes
        </Button>
      </CardContent>
    </Card>
  );
}

function ContactEditor() {
  const { content, updateContact, updateSocial } = useSiteContent();
  const [contact, setContact] = useState(content.contact);
  const [social, setSocial] = useState(content.social);
  const { toast } = useToast();

  const handleSave = () => {
    updateContact(contact);
    updateSocial(social);
    toast({ title: "Contact info updated", description: "Changes saved to local storage." });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Contact & Social</CardTitle>
        <CardDescription>Manage how clients can reach you.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h4 className="font-medium text-lg border-b border-border pb-2">Direct Contact</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>WhatsApp Number (with country code)</Label>
              <Input 
                value={contact.whatsapp} 
                onChange={(e) => setContact({ ...contact, whatsapp: e.target.value })} 
                placeholder="+234 800 000 0000"
              />
            </div>
            <div className="space-y-2">
              <Label>Email Address</Label>
              <Input 
                value={contact.email} 
                onChange={(e) => setContact({ ...contact, email: e.target.value })} 
                placeholder="hello@midecreativedesigns.com"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-4">
          <h4 className="font-medium text-lg border-b border-border pb-2">Social Links</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Instagram URL</Label>
              <Input 
                value={social.instagram} 
                onChange={(e) => setSocial({ ...social, instagram: e.target.value })} 
              />
            </div>
            <div className="space-y-2">
              <Label>TikTok URL</Label>
              <Input 
                value={social.tiktok} 
                onChange={(e) => setSocial({ ...social, tiktok: e.target.value })} 
              />
            </div>
            <div className="space-y-2">
              <Label>LinkedIn URL</Label>
              <Input 
                value={social.linkedin} 
                onChange={(e) => setSocial({ ...social, linkedin: e.target.value })} 
              />
            </div>
            <div className="space-y-2">
              <Label>X (Twitter) URL</Label>
              <Input 
                value={social.twitter} 
                onChange={(e) => setSocial({ ...social, twitter: e.target.value })} 
              />
            </div>
          </div>
        </div>
        
        <Button onClick={handleSave} className="w-full sm:w-auto">
          <Save className="w-4 h-4 mr-2" /> Save Changes
        </Button>
      </CardContent>
    </Card>
  );
}