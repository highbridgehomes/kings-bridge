import { useState, useEffect } from "react";
import {
  Phone,
  MapPin,
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  Plus,
  Minus,
} from "lucide-react";
import { Helmet } from "react-helmet-async";

import KAPSubscriptionForm from "../assets/documents/KAP_SUBSCRIPTION_FORM_UPDATED.pdf";
import { IMAGES } from "../constants/images";
import NavBar from "../components/Navbar";
import Footer from "../components/Footer";

interface PricingItem {
  size: string;
  price: string;
}

interface Video {
  url: string;
  title: string;
}

interface DocumentObject {
  subscription?: string;
  brochure?: string;
  subscription2?: string;
}

interface PropertyData {
  title: string;
  status: string;
  location: string;
  image: string;
  tagline: string;
  description: string[];
  document: DocumentObject;
  pricing: PricingItem[];
  paymentPlan: string;
  features: string[];
  recreation: string[];
  landmarks: string[];
  titleDoc: string;
  videos: Video[];
  descriptionImage1?: string;
  descriptionImage2?: string;
  descriptionImage3?: string;
  descriptionImage4?: string;
  descriptionImage5?: string;
}

interface FaqSection {
  title: string;
  content?: string | PricingItem[];
  type?: "pricing" | "features" | "list";
  features?: string[];
  recreation?: string[];
  facilities?: string[];
  items?: string[];
}

const kapPropertyData: PropertyData = {
  title: "Kingsbridge Aviation Plaza",
  status: "Available",
  location: "Old/New Ife Road, Adegbayi-Alakia, Airport Area, Ibadan",
  image: IMAGES.kapMainImage,
  tagline: "Premium Commercial Suites in the Heart of Ibadan's Aviation Hub",
  description: [
    "Kingsbridge Aviation Plaza (KAP) is a premier commercial development strategically located facing Old/New Ife Road, Adegbayi-Alakia, Airport Area Ibadan. This ultra-modern business hub is a joint venture between Kingsbridge Construction and Facility Management Ltd (a member of Highbridge Group) and the Oyo State Government.",
    "The project offers versatile premium business spaces spanning the Ground, First, and Second floors, designed to cater to various business needs. With a Certificate of Occupancy and Joint Venture agreement with the Oyo State Government, your investment is secured with absolute legal security.",
    "KAP features advanced amenities including 24/7 reliable power supply with dedicated backup generators, state-of-the-art fire detection and suppression systems, advanced security architecture with CCTV surveillance and access control, professional facility management, modern waste management systems, and paved internal road networks.",
  ],
  document: {
    subscription: KAPSubscriptionForm,
    brochure: "#",
  },
  pricing: [
    {
      size: "Starter Business Suite (Ground Floor - Starting from 18 SQM)",
      price: "₦25,000,000",
    },
    {
      size: "Starter Business Suite (1st Floor - Starting from 18 SQM)",
      price: "₦24,000,000",
    },
    {
      size: "Starter Business Suite (2nd Floor - Starting from 18 SQM)",
      price: "₦23,000,000",
    },
    {
      size: "Standard Business Suite (Ground Floor - Starting from 20 SQM)",
      price: "₦28,000,000",
    },
    {
      size: "Standard Business Suite (1st Floor - Starting from 20 SQM)",
      price: "₦27,000,000",
    },
    {
      size: "Standard Business Suite (2nd Floor - Starting from 20 SQM)",
      price: "₦26,000,000",
    },
    {
      size: "Standard Executive Business Suite (Ground Floor - 22 SQM)",
      price: "₦32,000,000",
    },
    {
      size: "Standard Executive Business Suite (1st Floor - 22 SQM)",
      price: "₦31,000,000",
    },
    {
      size: "Standard Executive Business Suite (2nd Floor - 22 SQM)",
      price: "₦30,000,000",
    },
    {
      size: "Classic Business Suite (Ground Floor - Starting from 23 SQM)",
      price: "₦33,000,000",
    },
    {
      size: "Classic Business Suite (1st Floor - Starting from 23 SQM)",
      price: "₦32,000,000",
    },
    {
      size: "Classic Business Suite (2nd Floor - Starting from 23 SQM)",
      price: "₦31,000,000",
    },
    {
      size: "Classic Executive Business Suite (Ground Floor - Starting from 35 SQM)",
      price: "₦37,000,000",
    },
    {
      size: "Classic Executive Business Suite (1st Floor - Starting from 35 SQM)",
      price: "₦36,000,000",
    },
    {
      size: "Classic Executive Business Suite (2nd Floor - Starting from 35 SQM)",
      price: "₦35,000,000",
    },
    {
      size: "Premium Business Suite (Ground Floor - Starting from 48 SQM)",
      price: "₦45,000,000",
    },
    {
      size: "Premium Business Suite (1st Floor - Starting from 48 SQM)",
      price: "₦45,000,000",
    },
    {
      size: "Premium Business Suite (2nd Floor - Starting from 48 SQM)",
      price: "₦44,000,000",
    },
    {
      size: "Premium Executive Business Suite (Ground Floor - Starting from 63 SQM)",
      price: "₦70,000,000",
    },
    {
      size: "Premium Executive Business Suite (1st Floor - Starting from 63 SQM)",
      price: "₦69,000,000",
    },
    {
      size: "Premium Executive Business Suite (2nd Floor - Starting from 63 SQM)",
      price: "₦68,000,000",
    },
    {
      size: "Business Suite Supermarket (Ground Floor - Starting from 223 SQM)",
      price: "₦180,000,000",
    },
    {
      size: "Business Suite Supermarket (1st Floor - Starting from 223 SQM)",
      price: "₦175,000,000",
    },
    {
      size: "Business Suite Supermarket (2nd Floor - Starting from 223 SQM)",
      price: "₦170,000,000",
    },
    {
      size: "Queen Business Suite (Ground Floor - Starting from 42 SQM)",
      price: "₦50,000,000",
    },
    {
      size: "Queen Business Suite (1st Floor - Starting from 42 SQM)",
      price: "₦49,000,000",
    },
    {
      size: "Queen Business Suite (2nd Floor - Starting from 42 SQM)",
      price: "₦48,000,000",
    },
    {
      size: "Kings Business Suite (Ground Floor - Starting from 47 SQM)",
      price: "₦55,000,000",
    },
    {
      size: "Kings Business Suite (1st Floor - Starting from 47 SQM)",
      price: "₦54,000,000",
    },
    {
      size: "Kings Business Suite (2nd Floor - Starting from 47 SQM)",
      price: "₦53,000,000",
    },
    {
      size: "Royal Business Suite (Ground Floor - Starting from 50 SQM)",
      price: "₦60,000,000",
    },
    {
      size: "Royal Business Suite (1st Floor - Starting from 50 SQM)",
      price: "₦59,000,000",
    },
    {
      size: "Royal Business Suite (2nd Floor - Starting from 50 SQM)",
      price: "₦58,000,000",
    },
  ],
  paymentPlan:
    "6 Months Interest-Free Installment Plan OR 12 Months Installment with 10% Interest",
  features: [
    "Paved heavy-duty internal road networks",
    "Pedestrian walkways",
    "24/7 reliable power supply system",
    "Dedicated backup generators",
    "State-of-the-art fire detection system",
    "Fire suppression and emergency response units",
    "Advanced 24/7 security architecture",
    "CCTV surveillance",
    "Access control systems",
    "Manned security guards",
    "On-site administrative office",
    "Professional automated facility management",
    "Modern waste management systems",
    "Central drainage system",
    "Premium public conveniences",
  ],
  recreation: [
    "Modern business environment",
    "Professional networking opportunities",
    "Strategic location near airport",
  ],
  landmarks: [
    "Old/New Ife Road",
    "Adegbayi-Alakia",
    "Airport Area Ibadan",
    "Ibadan Airport",
  ],
  titleDoc:
    "Certificate of Occupancy / Joint Venture with the Oyo State Government ensuring absolute legal security for your investment.",
  videos: [],
  descriptionImage1: IMAGES.kapImage1,
  descriptionImage2: IMAGES.kapImage2,
  descriptionImage3: IMAGES.kapImage3,
  descriptionImage4: IMAGES.kapImage4,
  descriptionImage5: IMAGES.kapImage5,
};

export default function KingsbridgeProject() {
  const property = kapPropertyData;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const galleryImages = [
    property.image,
    property.descriptionImage1,
    property.descriptionImage2,
    property.descriptionImage3,
    property.descriptionImage4,
    property.descriptionImage5,
  ].filter(Boolean) as string[];

  const selectedImage =
    selectedIndex !== null ? galleryImages[selectedIndex] : null;

  const showNextImage = () => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev + 1) % galleryImages.length : 0,
    );
  };

  const showPrevImage = () => {
    setSelectedIndex((prev) =>
      prev !== null
        ? (prev - 1 + galleryImages.length) % galleryImages.length
        : galleryImages.length - 1,
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [selectedIndex]);

  const faqSections: FaqSection[] = [
    {
      title: "WHAT IS THE DOCUMENT?",
      content:
        property.titleDoc ||
        "Title document details are available upon request.",
    },
    {
      title: "PRICING OPTIONS",
      content: property.pricing,
      type: "pricing",
    },
    {
      title: "PAYMENT PLAN",
      content: property.paymentPlan,
    },
    {
      title: "FEATURES & AMENITIES",
      type: "features",
      features: property.features,
      recreation: property.recreation,
    },
    {
      title: "LANDMARKS",
      type: "list",
      items: property.landmarks,
    },
  ];

  return (
    <>
      <Helmet>
        <title>Kingsbridge Aviation Plaza | KingsBridge</title>
        <meta name="description" content="Welcome to KingsBridge Real Estate" />
      </Helmet>
      <NavBar />

      <div className="bg-[#F9FCF7] min-h-screen text-gray-800 antialiased">
        {/* Modal Lightbox */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-red-600 hover:bg-red-700 transition-colors z-50 shadow-lg"
              aria-label="Close modal"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            <div className="relative max-w-5xl w-full flex items-center justify-center">
              <img
                src={selectedImage}
                alt="Enlarged property view of Kingsbridge Aviation Plaza"
                className="max-w-full max-h-[85vh] object-contain rounded-lg"
              />

              {galleryImages.length > 1 && (
                <>
                  <button
                    onClick={showPrevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black p-3 rounded-full shadow-xl transition-all"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>

                  <button
                    onClick={showNextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black p-3 rounded-full shadow-xl transition-all"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {/* Hero Section */}
        <section className="relative mt-4 h-[420px] sm:h-[500px] md:h-[550px] bg-gray-900 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={property.image}
              alt={property.title}
              className="w-full h-full object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          </div>

          <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 z-10 text-white">
            <span className="inline-block bg-[#6AB536] text-white text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-sm mb-4">
              {property.status}
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-2 uppercase">
              {property.title}
            </h1>
            <div className="flex items-center gap-2 text-gray-200 text-sm sm:text-base">
              <MapPin className="w-4 h-4 text-[#6AB536]" />
              <span>{property.location}</span>
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="mb-2 text-base text-[#6AB536] font-semibold">
                PROPERTY OVERVIEW
              </p>
              <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight leading-tight">
                ABOUT <br className="hidden sm:inline" /> {property.title}
              </h3>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-[#6AB536] font-semibold text-xl leading-snug">
                {property.tagline}
              </p>
              <div className="text-gray-700 leading-relaxed space-y-4 text-base sm:text-lg">
                {property.description.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {property.document.subscription && (
                <div className="pt-4">
                  <a
                    href={property.document.subscription}
                    download
                    className="inline-flex items-center gap-2 text-sm bg-[#6AB536] hover:bg-[#5A9C2E] text-white font-medium py-3.5 px-6 rounded-lg tracking-wide transition-all shadow-sm hover:shadow-md"
                  >
                    <Download className="h-4 w-4" />
                    Subscription Form
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 lg:col-span-8 overflow-hidden bg-gray-200 rounded-2xl aspect-[4/3] md:aspect-auto md:h-[520px]">
              <img
                src={galleryImages[0]}
                alt={property.title}
                className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-500"
                onClick={() => setSelectedIndex(0)}
              />
            </div>

            <div className="md:col-span-5 lg:col-span-4 grid grid-cols-2 gap-4 h-[520px]">
              {galleryImages.slice(1, 5).map((imgUrl, idx) => (
                <div
                  key={idx}
                  className="relative overflow-hidden bg-gray-200 rounded-2xl h-full"
                >
                  <img
                    src={imgUrl}
                    alt={`Property view ${idx + 2}`}
                    className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-500"
                    onClick={() => setSelectedIndex(idx + 1)}
                  />
                  {idx === 3 && galleryImages.length > 5 && (
                    <div
                      className="absolute inset-0 bg-black/50 hover:bg-black/40 transition-colors flex items-center justify-center cursor-pointer"
                      onClick={() => setSelectedIndex(4)}
                    >
                      <span className="text-white font-bold text-xl">
                        +{galleryImages.length - 5} More
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="bg-white rounded-2xl max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="text-center lg:text-left mb-8">
                <p className="mb-2 text-base text-[#6AB536] font-semibold">
                  FREQUENTLY ASKED QUESTIONS
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                  {property.title} FAQ
                </h2>
              </div>

              <div className="border-t border-gray-200">
                {faqSections.map((faq, index) => {
                  const isOpen = openFaqIndex === index;

                  return (
                    <div key={index} className="border-b border-gray-200 py-2">
                      <button
                        className="w-full flex justify-between items-center text-left py-4 font-medium text-gray-900 text-sm sm:text-base hover:text-[#6AB536] transition-colors uppercase focus:outline-none"
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      >
                        <span>{faq.title}</span>
                        {isOpen ? (
                          <Minus className="w-5 h-5 text-[#6AB536] shrink-0 ml-4" />
                        ) : (
                          <Plus className="w-5 h-5 text-[#6AB536] shrink-0 ml-4" />
                        )}
                      </button>

                      <div
                        className={`grid transition-all duration-300 ease-in-out ${
                          isOpen
                            ? "grid-rows-[1fr] opacity-100 pb-6"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden text-sm sm:text-base text-gray-700 leading-relaxed pl-1 pt-2">
                          {!faq.type && <p>{faq.content as string}</p>}

                          {faq.type === "pricing" && (
                            <ul className="space-y-2">
                              {(faq.content as PricingItem[])?.map(
                                (item, i) => (
                                  <li
                                    key={i}
                                    className="flex justify-between items-center border-b border-gray-100 py-2 max-w-lg"
                                  >
                                    <span className="font-medium text-gray-800 pr-4">
                                      {item.size}:
                                    </span>
                                    <span className="font-bold text-[#6AB536] shrink-0">
                                      {item.price}
                                    </span>
                                  </li>
                                ),
                              )}
                            </ul>
                          )}

                          {faq.type === "features" && (
                            <div className="space-y-4">
                              {faq.features && (
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 list-disc pl-4">
                                  {faq.features.map((item, i) => (
                                    <li key={i}>{item}</li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          )}

                          {faq.type === "list" && (
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 list-disc pl-4">
                              {faq.items?.map((item, i) => (
                                <li key={i}>{item}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sticky Sidebar */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 w-full max-w-md mx-auto">
              <div className="bg-[#F9FCF7] border border-gray-200 rounded-2xl p-8 shadow-sm space-y-6 text-center lg:text-left">
                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">
                    Property Price (Starting From)
                  </span>
                  <p className="text-3xl font-bold text-gray-900">
                    {property.pricing[0]?.price || "Contact for Price"}
                  </p>
                </div>

                <a
                  href="https://wa.me/2349162732614"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-[#6AB536] hover:bg-[#5A9C2E] text-white rounded-lg text-sm font-medium tracking-wider uppercase transition-all shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  Contact Agent via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}
