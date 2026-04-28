export const defaultContent = {
  profile: {
    name: "Mide",
    brandName: "Mide Creative Designs",
    tagline: "Turning Content Into Conversions",
    bio: "Hi, I'm a creative web developer and AI video specialist who helps brands turn ideas into visuals that actually convert.\n\nI don't just build websites—I create digital experiences that capture attention and keep people engaged. With a strong eye for design and strategy, I combine clean web development with high-performing AI-generated video content to help brands show up confidently online.\n\nFrom sleek, responsive websites to scroll-stopping videos, my goal is simple: help your brand look good, feel real, and drive results.\n\nI understand what works in today's fast-moving digital space, and I create content that connects with real people—not just algorithms.",
    image: "/src/assets/images/portrait.png",
  },
  services: [
    {
      id: "1",
      title: "Website Design",
      description: "Modern, responsive websites that convert.",
      icon: "Code2"
    },
    {
      id: "2",
      title: "AI Video Content Creation",
      description: "Next-level visuals powered by AI.",
      icon: "Cpu"
    },
    {
      id: "3",
      title: "UGC Content Creation",
      description: "Content that feels real, performs better.",
      icon: "Video"
    },
    {
      id: "4",
      title: "Branding Support",
      description: "Authentic identity your audience trusts.",
      icon: "Star"
    }
  ],
  portfolio: [
    { id: "1", src: "/src/assets/images/portfolio-1.png", alt: "Skincare product shot", span: "col-span-1 row-span-1", category: "Web" },
    { id: "2", src: "/src/assets/images/portfolio-5.png", alt: "Tech workspace", span: "col-span-1 md:col-span-2 row-span-1", category: "Web" },
    { id: "3", src: "/src/assets/images/portfolio-3.png", alt: "Cinematic coffee pour", span: "col-span-1 row-span-2", category: "AI Video" },
    { id: "4", src: "/src/assets/images/portfolio-4.png", alt: "Fashion editorial shot", span: "col-span-1 row-span-1", category: "UGC" },
    { id: "5", src: "/src/assets/images/portfolio-6.png", alt: "Luxury perfume photography", span: "col-span-1 row-span-1", category: "UGC" },
    { id: "6", src: "/src/assets/images/portfolio-2.png", alt: "Website mockup on laptop", span: "col-span-1 md:col-span-2 row-span-1", category: "Web" },
  ],
  testimonials: [
    {
      id: "1",
      quote: "The UGC content created for our launch was breathtaking. It perfectly captured our brand's elegant aesthetic and drove a 40% increase in conversions.",
      name: "Sarah Jenkins",
      brand: "Aura Skincare",
      avatar: "/src/assets/images/avatar-1.png",
      rating: 5
    },
    {
      id: "2",
      quote: "Working with her transformed our online presence. The website is sleek, and the AI videos brought a level of sophistication we didn't know we needed.",
      name: "Marcus Thorne",
      brand: "Lumina Roasters",
      avatar: "/src/assets/images/avatar-2.png",
      rating: 5
    },
    {
      id: "3",
      quote: "Her eye for detail is unmatched. The product photography and Reels she directed look like they belong in a high-end fashion magazine.",
      name: "Elena Rossi",
      brand: "Maison Archive",
      avatar: "/src/assets/images/avatar-3.png",
      rating: 5
    }
  ],
  pricing: [
    {
      id: "1",
      name: "Basic",
      price: "$1,500",
      description: "Perfect for brands needing a quick visual refresh.",
      features: [
        "1-Page Landing Website",
        "3 UGC Videos (15-30s)",
        "Basic Product Photography (10 edited photos)",
        "1 Revision Round"
      ],
      popular: false
    },
    {
      id: "2",
      name: "Standard",
      price: "$3,500",
      description: "Comprehensive package for serious brands.",
      features: [
        "Multi-page Website (up to 5 pages)",
        "8 UGC & AI-Powered Videos",
        "Premium Product Photography (25 photos)",
        "Brand Strategy Consultation",
        "2 Revision Rounds"
      ],
      popular: true
    },
    {
      id: "3",
      name: "Premium",
      price: "$7,500+",
      description: "Full-scale creative direction and execution.",
      features: [
        "Custom Web App / E-commerce setup",
        "Monthly Retainer for AI & UGC Content",
        "Full Editorial Photoshoots",
        "Dedicated Creative Direction",
        "Unlimited Revisions"
      ],
      popular: false
    }
  ],
  contact: {
    whatsapp: "2347054122021",
    whatsappDisplay: "+234 705 412 2021",
    email: "midecreativedesigns34@gmail.com"
  },
  social: {
    instagram: "#",
    tiktok: "#",
    linkedin: "#",
    twitter: "#"
  }
};