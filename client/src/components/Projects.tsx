import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { useEffect, useState } from "react";
import { IMAGES } from "../constants/images";
import { Link } from "react-router-dom";

const featuredProjects = [
  {
    text: "A premier residential development showcasing modern architecture and sustainable design",
    name: "Highbridge Residences",
    title: "Highbridge Residences",
    image: IMAGES.residences,
  },
  {
    text: "A serene estate offering a blend of luxury and affordability",
    name: "Highbridge Gardens Estate",
    title: "Highbridge Gardens Estate",
    image: IMAGES.gardensEstate,
  },
  {
    text: "A contemporary housing project emphasizing comfort and community living",
    name: "Highbridge Chestnut Estate",
    title: "Highbridge Chestnut Estate",
    image: IMAGES.chestnut,
  },
  {
    text: "An exclusive estate designed for tranquility and elegance",
    name: "Highbridge Haven Estate",
    title: "Highbridge Haven Estate",
    image: IMAGES.haven,
  },
  {
    text: "A modern fully serviced recreational facility developed to meet the lifestyle needs of the Awoyaya community",
    name: "Awoyaya Club House",
    title: "Awoyaya Club House",
    image: IMAGES.awoyayaClubHouse,
  },
];

const FeaturedProjects = () => {
  const [index, setIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const visibleCards =
    typeof window !== "undefined" && window.innerWidth >= 1024 ? 3 : 1;

  const next = () => {
    if (index < featuredProjects.length - visibleCards) {
      setIndex(index + 1);
    }
  };

  const prev = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isSwipe = Math.abs(distance) > 50;

    if (isSwipe) {
      if (distance > 0) {
        next();
      } else {
        prev();
      }
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    setIsTouchDevice(isTouch);
  }, []);

  return (
    <>
      {/* KAP Property CTA */}
      <section
        id="featured-projects"
        className="scroll-mt-20 bg-[#F9FCF7] py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-shadow duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0">
              {/* Image Section */}
              <div className="relative h-64 sm:h-80 lg:h-auto min-h-[300px] overflow-hidden">
                <img
                  src={IMAGES.kapMainImage}
                  alt="Kingsbridge Aviation Plaza"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent lg:bg-gradient-to-r lg:from-black/30 lg:to-transparent" />

                {/* Status Badge */}
                <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
                  <span className="inline-flex items-center gap-2 bg-[#6AB536] text-white text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full shadow-lg">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
                    </span>
                    Currently Selling
                  </span>
                </div>
              </div>

              {/* Content Section */}
              <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                {/* Label */}
                <p className="text-xs font-bold tracking-widest text-[#6AB536] uppercase mb-2">
                  PREMIUM COMMERCIAL PROPERTY
                </p>

                {/* Title */}
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-3">
                  Kingsbridge Aviation Plaza
                </h2>

                {/* Location */}
                <div className="flex items-start gap-2 text-gray-600 mb-4">
                  <MapPin className="w-4 h-4 text-[#6AB536] shrink-0 mt-1" />
                  <span className="text-sm sm:text-base">
                    Old/New Ife Road, Adegbayi-Alakia, Airport Area, Ibadan
                  </span>
                </div>

                {/* Pricing Badge */}
                <div className="mb-5 inline-flex items-baseline gap-2 bg-[#F9FCF7] border border-[#6AB536]/20 px-4 py-2 rounded-xl self-start">
                  <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                    Starting from
                  </span>
                  <span className="text-2xl font-extrabold text-[#6AB536]">
                    ₦30,000,000
                  </span>
                </div>

                {/* Description */}
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6">
                  Experience the new standard of commerce at Kingsbridge
                  Aviation Plaza (KAP), a premium destination for business,
                  shopping and investment in Ibadan. Featuring a range of Luxury
                  and Royal business suites ranging from 22 SQM to 223 SQM.
                  Developed by Kingsbridge Construction and Facility Management
                  Ltd, in strategic partnership with the Oyo State Government.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Link
                    to="/property/kap"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#6AB536] px-8 py-3.5 font-medium text-white shadow-sm hover:bg-[#5A9C2E] transform transition-all duration-200 hover:scale-105 group"
                  >
                    <span>View Property Details</span>
                    <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 bg-[#FFFFFF] mx-auto px-4 py-12 sm:px-6 lg:px-16 sm:mt-10 lg:mt-16">
        <h2
          data-aos="fade-down"
          className="flex items-center mb-4 justify-center text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900"
        >
          Featured Projects
        </h2>

        <p
          data-aos="fade-down"
          className="mb-12 mx-auto text-center max-w-[80ch] text-base text-gray-700 sm:text-lg"
        >
          Discover our latest projects, reflecting our commitment to innovative
          solutions and exceptional quality in all aspects of property
          development and management.
        </p>

        <div data-aos="fade-up" className="overflow-hidden relative">
          <div
            className="flex transition-transform duration-500"
            style={{
              transform: `translateX(-${index * (100 / visibleCards)}%)`,
            }}
            onTouchStart={isTouchDevice ? handleTouchStart : undefined}
            onTouchMove={isTouchDevice ? handleTouchMove : undefined}
            onTouchEnd={isTouchDevice ? handleTouchEnd : undefined}
          >
            {featuredProjects.map((project, idx) => (
              <div
                key={idx}
                className="min-w-full lg:min-w-[33.3333%] px-4 box-border"
              >
                <div className="flex flex-col gap-6 p-4 shadow border rounded-2xl border-gray-200 h-full bg-white">
                  <img
                    alt={project.name}
                    src={project.image}
                    className="w-full h-60 rounded-2xl object-cover transition-transform duration-300 ease-out hover:rotate-[-3deg]"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600">{project.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={prev}
            disabled={index === 0}
            className={`p-3 rounded-full transition ${
              index === 0
                ? "bg-gray-300 text-white"
                : "bg-[#6AB536] text-white hover:bg-[#5A9C2E]"
            }`}
          >
            <ChevronLeftIcon size={20} />
          </button>

          <button
            onClick={next}
            disabled={index >= featuredProjects.length - visibleCards}
            className={`p-3 rounded-full transition ${
              index >= featuredProjects.length - visibleCards
                ? "bg-gray-300 text-white"
                : "bg-[#6AB536] text-white hover:bg-[#5A9C2E]"
            }`}
          >
            <ChevronRightIcon size={20} />
          </button>
        </div>
      </section>
    </>
  );
};

export default FeaturedProjects;
