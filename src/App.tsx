import { useState,useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { ChevronLeft, ChevronRight, Home } from "lucide-react";

const slides = [
  { id: 0, title: "Title", component: TitleSlide },
  { id: 1, title: "Introduction", component: IntroductionSlide },
  { id: 2, title: "Personas", component: PersonasSlide },
  { id: 3, title: "Business Model", component: BusinessModelSlide },
  { id: 4, title: "Market Analysis", component: MarketAnalysisSlide },
  { id: 5, title: "Next Steps", component: NextStepsSlide },
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const navigateToSlide = (index: number) => {
    if (index >= 0 && index < slides.length) {
      setDirection(index > currentSlide ? 1 : -1);
      setCurrentSlide(index);
    }
  };

  const nextSlide = () => navigateToSlide(currentSlide + 1);
  const prevSlide = () => navigateToSlide(currentSlide - 1);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
      scale: 0.9,
    }),
  };

  const CurrentSlideComponent = slides[currentSlide].component;



useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      nextSlide();
    } else if (e.key === "ArrowLeft") {
      prevSlide();
    } else if (e.code === "Space") {
      e.preventDefault(); // sayfa aşağı kaymasın
      toggleFullscreen();
    }
  };

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };
}, [currentSlide]);


const toggleFullscreen = () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
};



  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Top navigation bar */}
        <div className="p-4 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2"
          >
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigateToSlide(0)}
              className="text-slate-300 hover:text-orange-400 hover:bg-slate-800"
            >
              <Home className="w-4 h-4" />
            </Button>
            <span className="text-slate-400 text-sm">Discovery</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-slate-400 text-sm"
          >
            {currentSlide + 1} / {slides.length}
          </motion.div>
        </div>

        {/* Slide content */}
        <div className="flex-1 flex items-center justify-center p-6">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentSlide}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
                scale: { duration: 0.2 },
              }}
              className="w-full max-w-6xl"
            >
              <CurrentSlideComponent />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom navigation */}
        <div className="p-6">
          <div className="flex items-center justify-between max-w-6xl mx-auto">
            <Button
              onClick={prevSlide}
              disabled={currentSlide === 0}
              variant="outline"
              className="border-slate-600 bg-slate-800/50 text-slate-300 hover:bg-slate-700 hover:text-orange-400 disabled:opacity-30"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>

            {/* Slide indicators */}
            <div className="flex gap-2">
              {slides.map((slide, index) => (
                <motion.button
                  key={slide.id}
                  onClick={() => navigateToSlide(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentSlide
                      ? "bg-gradient-to-r from-orange-500 to-blue-500 w-8"
                      : "bg-slate-600 w-2 hover:bg-slate-500"
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>

            <Button
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
              variant="outline"
              className="border-slate-600 bg-slate-800/50 text-slate-300 hover:bg-slate-700 hover:text-orange-400 disabled:opacity-30"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function TitleSlide() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-center py-20"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
      >
        <h1 className="text-6xl mb-6 bg-gradient-to-r from-orange-400 via-orange-500 to-blue-400 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(251,146,60,0.6)]">
          Events Based Life Insurance (EBLI)
        </h1>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <p className="text-2xl text-slate-200 mb-8 drop-shadow-lg">Customer Interview Insight Analysis</p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-12 text-slate-400 text-sm drop-shadow-md"
      >
        Press → or click Next to begin
      </motion.div>
    </motion.div>
  );
}

function IntroductionSlide() {
  return (
    <Card className="bg-slate-800/80 border-slate-700 backdrop-blur-sm shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-white">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring" }}
          >
            <Badge variant="outline" className="border-orange-500 text-orange-400 shadow-lg">
              01
            </Badge>
          </motion.div>
          <motion.span
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent drop-shadow-lg"
          >
            Introduction
          </motion.span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-orange-950/40 border-l-4 border-orange-500 p-5 rounded-lg shadow-lg"
        >
          <p className="text-sm text-orange-100 leading-relaxed drop-shadow-md">
            Insights come from one B2B interview (iTicket); the concept may change or pivot after additional B2B and B2C interviews.
          </p>
        </motion.div>

        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-slate-900/50 p-5 rounded-lg shadow-lg"
        >
          <h3 className="mb-4 bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent drop-shadow-md">Interview Information</h3>
          <div className="space-y-4">
            <motion.div
              whileHover={{ scale: 1.05, x: 10 }}
              className="bg-slate-800/50 p-4 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            >
              <p className="text-xs text-slate-400 mb-1">Date</p>
              <p className="text-slate-100 drop-shadow-sm">19.11.2025</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05, x: 10 }}
              className="bg-slate-800/50 p-4 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            >
              <p className="text-xs text-slate-400 mb-2">Interviewees</p>
              <div className="space-y-2">
                <div>
                  <p className="text-slate-100 drop-shadow-sm">Kamran Abasov</p>
                  <p className="text-xs text-orange-400 mt-1 drop-shadow-sm">CEO, iTicket</p>
                </div>
                <div>
                  <p className="text-slate-100 drop-shadow-sm">Afgan Malikov</p>
                  <p className="text-xs text-orange-400 mt-1 drop-shadow-sm">Deputy Head of Finance</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-blue-950/40 border-l-4 border-blue-500 p-5 rounded-lg shadow-lg"
        >
          <h3 className="mb-3 text-blue-200 drop-shadow-md">Problem Hypothesis</h3>
          <p className="text-slate-100 italic leading-relaxed drop-shadow-sm">
            "We believe event participants seek protection against unexpected incidents at crowded events, and organizers want to safeguard reputation and financial exposure. Both parties prefer a low-cost guarantee. As the largest digital ticketing platform, iTicket requires an optional, frictionless, and transparent insurance layer that does not negatively impact customer conversion or organizer pricing logic."
          </p>
        </motion.div>
      </CardContent>
    </Card>
  );
}

function PersonasSlide() {
  return (
    <Card className="bg-slate-800/80 border-slate-700 backdrop-blur-sm shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-white">
          <Badge variant="outline" className="border-orange-500 text-orange-400 shadow-lg">
            02
          </Badge>
          <span className="bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent drop-shadow-lg">Personas Profile</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Event Organizers */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-gradient-to-br from-orange-950/60 to-orange-900/30 p-6 rounded-lg border-2 border-orange-700/50 cursor-pointer shadow-lg hover:shadow-[0_8px_30px_rgba(251,146,60,0.4)] transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-slate-100 drop-shadow-md">Event Organizers</h3>
              <Badge className="bg-gradient-to-r from-orange-600 to-blue-600 hover:from-orange-700 hover:to-blue-700 shadow-md text-xs">B2B</Badge>
            </div>
            <ul className="space-y-3 text-sm text-slate-200">
              {[
                "Organize concerts, festivals, sports events",
                "Partner with iTicket (10% commission)",
                "Sensitive to reputation & customer satisfaction",
                "Have insurance experience with foreign artists",
                "Negative reaction to visible fee increases",
                "Prefer optional insurance, not forced",
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-orange-400 rounded-full shadow-[0_0_8px_rgba(251,146,60,0.8)]" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Event Participants */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-gradient-to-br from-blue-950/60 to-blue-900/30 p-6 rounded-lg border-2 border-blue-700/50 cursor-pointer shadow-lg hover:shadow-[0_8px_30px_rgba(59,130,246,0.4)] transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-slate-100 drop-shadow-md">Event Participants</h3>
              <Badge className="bg-gradient-to-r from-orange-600 to-blue-600 hover:from-orange-700 hover:to-blue-700 shadow-md text-xs">Ticket Buyers</Badge>
            </div>
            <ul className="space-y-3 text-sm text-slate-200">
              {[
                "Purchase tickets via iTicket",
                "Buy multiple tickets per order",
                "Prefer optional add-ons",
                "Accept micro-fees (e.g., 0.80 AZN)",
                "Expect minimal friction in UX",
                "Concerned with personal safety",
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* iTicket */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-gradient-to-br from-slate-800/60 to-slate-700/30 p-6 rounded-lg border-2 border-slate-600/50 cursor-pointer shadow-lg hover:shadow-[0_8px_30px_rgba(148,163,184,0.4)] transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-slate-100 drop-shadow-md">iTicket</h3>
              <Badge className="bg-gradient-to-r from-orange-600 to-blue-600 hover:from-orange-700 hover:to-blue-700 shadow-md text-xs">Platform</Badge>
            </div>
            <ul className="space-y-3 text-sm text-slate-200">
              {[
                "~95% market share in Azerbaijan",
                "2,000,000+ tickets sold annually",
                "Handles buyer identity data only",
                "Cannot add mandatory fees",
                "Interested in PASHA Life partnership",
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full shadow-[0_0_8px_rgba(148,163,184,0.8)]" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </CardContent>
    </Card>
  );
}

function BusinessModelSlide() {
  const sections = [
    {
      title: "Customer Segments",
      color: "orange",
      items: ["Event organizers", "Event participants", "iTicket"],
    },
    {
      title: "Revenue Streams",
      color: "orange",
      items: ["Fixed micro-fee per ticket (~0.80 AZN)", "Revenue share with iTicket"],
    },
    {
      title: "Channels",
      color: "orange",
      items: ["iTicket app & website checkout", "Optional 'Add Life Protection' toggle"],
    },
    {
      title: "Key Activities",
      color: "orange",
      items: ["Micro-underwriting by event type", "Technical integration to iTicket UX", "Fraud prevention", "Multi-party contract management"],
    },
    {
      title: "Key Partners",
      color: "orange",
      items: ["iTicket", "Organizers", "PASHA Life underwriting & IT"],
    },
    {
      title: "Cost Structure",
      color: "orange",
      items: ["Claims cost", "API & integration", "Revenue-share"],
    },
  ];

  return (
    <Card className="bg-slate-800/80 border-slate-700 backdrop-blur-sm shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-white">
          <Badge variant="outline" className="border-orange-500 text-orange-400 shadow-lg">
            03
          </Badge>
          <span className="bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent drop-shadow-lg">Business Model Canvas</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Value Proposition - Full Width */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-orange-950/60 to-blue-900/30 p-6 rounded-lg border-2 border-orange-600/50 shadow-lg shadow-orange-900/20"
        >
          <h3 className="bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent mb-4 drop-shadow-md">Value Proposition</h3>
          <div className="space-y-3 text-sm text-slate-200">
            <motion.p whileHover={{ x: 10 }}>
              <span className="text-slate-100">For Participants:</span> A simple approx. 0.80 AZN micro-insurance that protects against fatal or severe incidents during event attendance.
            </motion.p>
            <motion.p whileHover={{ x: 10 }}>
              <span className="text-slate-100">For Organizers:</span> Enhanced reputation, safety signal, and reduced risk exposure.
            </motion.p>
            <motion.p whileHover={{ x: 10 }}>
              <span className="text-slate-100">For iTicket:</span> A new revenue stream without harming conversion.
            </motion.p>
          </div>
        </motion.div>

        {/* Grid Sections */}
        <div className="grid md:grid-cols-3 gap-4">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`bg-${section.color}-950/30 p-4 rounded-lg border border-${section.color}-700/50 cursor-pointer shadow-md hover:shadow-xl transition-shadow`}
            >
              <h4 className={`text-${section.color}-300 mb-3 text-sm drop-shadow-md`}>{section.title}</h4>
              <ul className="space-y-2 text-xs text-slate-200">
                {section.items.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 + index * 0.1 + i * 0.05 }}
                  >
                    • {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function MarketAnalysisSlide() {
  return (
    <Card className="bg-slate-800/80 border-slate-700 backdrop-blur-sm shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-white">
          <Badge variant="outline" className="border-orange-500 text-orange-400 shadow-lg">
            04
          </Badge>
          <span className="bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent drop-shadow-lg">Market Analysis</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-slate-900/50 p-5 rounded-lg shadow-lg"
        >
          <p className="text-sm text-slate-200 leading-relaxed">
            To estimate the market size, we start from the national ticketing market (TAM), inferable from iTicket's 95% penetration. We then narrow down to iTicket's own sales volume (SAM), which represents the portion we can directly serve. Finally, we estimate SOM as 30% of SAM to reflect the realistic first-year adoption of an optional micro-insurance add-on.
          </p>
        </motion.div>

        {/* TAM/SAM/SOM Cards */}
        <div className="space-y-4">
          {/* TAM */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.02, x: 10 }}
            className="bg-gradient-to-r from-orange-950/60 to-orange-900/30 border-l-4 border-orange-500 p-5 rounded-lg cursor-pointer shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-white text-2xl drop-shadow-md">TAM</h4>
                  <span className="text-xs text-slate-400">Total Addressable Market</span>
                </div>
                <p className="text-sm text-slate-200 mb-2">All Ticket Sales in Azerbaijan</p>
                <p className="text-xs text-slate-300 mb-2">
                  Because no official national ticketing volume exists, we use iTicket's 95% market penetration to infer total ticket sales.
                </p>
                <p className="text-xs text-orange-300 mb-1">Formula: TAM = (iTicket tickets × insurance fee) ÷ 0.95</p>
                <p className="text-xs text-slate-400">TAM = (2,000,000 × 0.80) ÷ 0.95</p>
              </div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="text-right"
              >
                <p className="text-2xl bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent drop-shadow-md">1,777,778 AZN</p>
                <p className="text-xs text-slate-400 mt-1">yearly GWP</p>
              </motion.div>
            </div>
          </motion.div>

          {/* SAM */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.02, x: 10 }}
            className="bg-gradient-to-r from-blue-950/60 to-blue-900/30 border-l-4 border-blue-500 p-5 rounded-lg cursor-pointer shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-white text-2xl drop-shadow-md">SAM</h4>
                  <span className="text-xs text-slate-400">Serviceable Addressable Market</span>
                </div>
                <p className="text-sm text-slate-200 mb-2">Tickets Sold via iTicket</p>
                <p className="text-xs text-slate-300 mb-2">
                  SAM reflects the portion PASHA Life can access immediately through the dominant distribution channel — iTicket.
                </p>
                <p className="text-xs text-blue-300 mb-1">Formula: SAM = 2,000,000 × 0.80</p>
                <p className="text-xs text-slate-400">iTicket sells 2,000,000 tickets per year</p>
              </div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6, type: "spring" }}
                className="text-right"
              >
                <p className="text-2xl bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent drop-shadow-md">1,600,000 AZN</p>
                <p className="text-xs text-slate-400 mt-1">yearly GWP</p>
              </motion.div>
            </div>
          </motion.div>

          {/* SOM */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.02, x: 10 }}
            className="bg-gradient-to-r from-emerald-950/60 to-emerald-900/30 border-l-4 border-emerald-500 p-5 rounded-lg cursor-pointer shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-white text-2xl drop-shadow-md">SOM</h4>
                  <span className="text-xs text-slate-400">Serviceable Obtainable Market (Year 1)</span>
                </div>
                <p className="text-sm text-slate-200 mb-2">Year 1 Target: 30%</p>
                <p className="text-xs text-slate-300 mb-2">
                  SOM represents the realistic portion of SAM we can capture in year one. Now using 30% adoption, instead of 10%.
                </p>
                <p className="text-xs text-emerald-300 mb-1">Formula: SOM = SAM × 30%</p>
                <p className="text-xs text-slate-400">SOM = 1,600,000 × 0.30</p>
              </div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.7, type: "spring" }}
                className="text-right"
              >
                <p className="text-2xl bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent drop-shadow-md">480,000 AZN</p>
                <p className="text-xs text-slate-400 mt-1">yearly GWP</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </CardContent>
    </Card>
  );
}

function NextStepsSlide() {
  const steps = [
    {
      title: "Request Annual Statistical Data",
      description:
        "Request annual statistical event/ticket breakdown from iTicket (event categories, volumes, seasonal patterns, order size distribution).",
      icon: "📊",
    },
    {
      title: "Implement Fake-Door Test",
      description:
        "Adding a 'Pay for Insurance' button in iTicket's checkout flow for 2–4 weeks to measure interest.",
      icon: "🚪",
    },
    {
      title: "Run A/B Pricing Experiments",
      description:
        "Test different insurance fee levels (e.g., 0.80 AZN, 1.00 AZN, 1.50 AZN, 2.00 AZN) across user groups.",
      icon: "🧪",
    },
    {
      title: "Conduct B2B Interviews",
      description:
        "Interview 2–3 event organizers to understand willingness for inclusion, revenue sharing, and operational alignment.",
      icon: "🏢",
    },
    {
      title: "Conduct B2C Interviews",
      description:
        "Interview 3–5 ticket buyers to test willingness to opt-in at different fee levels and validate psychological perception of event safety.",
      icon: "👥",
    },
    {
      title: "Align with PASHA Life Underwriting",
      description:
        "Determine feasible coverage type, exclusions, event categories, and order-level insurance logic.",
      icon: "📋",
    },
    {
      title: "Assess Operational Feasibility",
      description:
        "Assess operational feasibility of covering attendee groups under a single buyer identity since individual attendee data is unavailable.",
      icon: "⚙️",
    },
    {
      title: "Prepare Pilot Proposal",
      description:
        "Prepare a pilot proposal for 1–2 major events once A/B test to validate real interest.",
      icon: "🚀",
    },
  ];

  return (
    <Card className="bg-slate-800/80 border-slate-700 backdrop-blur-sm shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-white">
          <Badge variant="outline" className="border-orange-500 text-orange-400 shadow-lg">
            05
          </Badge>
          <span className="bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent drop-shadow-lg">Next Steps</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ scale: 1.03, x: 10 }}
              className="flex gap-5 bg-gradient-to-r from-slate-900/80 to-slate-800/50 p-5 rounded-lg border border-slate-700 cursor-pointer shadow-lg hover:shadow-xl transition-shadow"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
                className="flex-shrink-0"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-blue-600 rounded-full flex items-center justify-center text-white text-lg shadow-lg shadow-orange-900/30">
                  {step.icon}
                </div>
              </motion.div>
              <div className="flex-1">
                <motion.h4
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="mb-1 text-slate-100 drop-shadow-md text-sm"
                >
                  {index + 1}. {step.title}
                </motion.h4>
                <motion.p
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="text-xs text-slate-200 leading-relaxed"
                >
                  {step.description}
                </motion.p>
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
