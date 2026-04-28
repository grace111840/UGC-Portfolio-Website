import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { defaultContent } from "@/lib/default-content";

type SiteContent = typeof defaultContent;

interface SiteContentContextType {
  content: SiteContent;
  setContent: (newContent: SiteContent) => void;
  updateProfile: (profile: Partial<SiteContent["profile"]>) => void;
  updateContact: (contact: Partial<SiteContent["contact"]>) => void;
  updateSocial: (social: Partial<SiteContent["social"]>) => void;
  updateServices: (services: SiteContent["services"]) => void;
  updatePortfolio: (portfolio: SiteContent["portfolio"]) => void;
  updateTestimonials: (testimonials: SiteContent["testimonials"]) => void;
  updatePricing: (pricing: SiteContent["pricing"]) => void;
  resetContent: () => void;
}

const SiteContentContext = createContext<SiteContentContextType | undefined>(undefined);

const CONTENT_VERSION = "2";
const VERSION_KEY = "mide_site_content_version";
const CONTENT_KEY = "mide_site_content";

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContentState] = useState<SiteContent>(defaultContent);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedVersion = localStorage.getItem(VERSION_KEY);
    if (savedVersion !== CONTENT_VERSION) {
      localStorage.removeItem(CONTENT_KEY);
      localStorage.setItem(VERSION_KEY, CONTENT_VERSION);
      setIsLoaded(true);
      return;
    }
    const saved = localStorage.getItem(CONTENT_KEY);
    if (saved) {
      try {
        setContentState(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse site content", e);
      }
    }
    setIsLoaded(true);
  }, []);

  const setContent = (newContent: SiteContent) => {
    setContentState(newContent);
    localStorage.setItem("mide_site_content", JSON.stringify(newContent));
  };

  const updateProfile = (profileUpdate: Partial<SiteContent["profile"]>) => {
    setContent({ ...content, profile: { ...content.profile, ...profileUpdate } });
  };

  const updateContact = (contactUpdate: Partial<SiteContent["contact"]>) => {
    setContent({ ...content, contact: { ...content.contact, ...contactUpdate } });
  };

  const updateSocial = (socialUpdate: Partial<SiteContent["social"]>) => {
    setContent({ ...content, social: { ...content.social, ...socialUpdate } });
  };

  const updateServices = (services: SiteContent["services"]) => {
    setContent({ ...content, services });
  };

  const updatePortfolio = (portfolio: SiteContent["portfolio"]) => {
    setContent({ ...content, portfolio });
  };

  const updateTestimonials = (testimonials: SiteContent["testimonials"]) => {
    setContent({ ...content, testimonials });
  };

  const updatePricing = (pricing: SiteContent["pricing"]) => {
    setContent({ ...content, pricing });
  };

  const resetContent = () => {
    setContent(defaultContent);
  };

  if (!isLoaded) return null;

  return (
    <SiteContentContext.Provider
      value={{
        content,
        setContent,
        updateProfile,
        updateContact,
        updateSocial,
        updateServices,
        updatePortfolio,
        updateTestimonials,
        updatePricing,
        resetContent,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const context = useContext(SiteContentContext);
  if (!context) {
    throw new Error("useSiteContent must be used within a SiteContentProvider");
  }
  return context;
}