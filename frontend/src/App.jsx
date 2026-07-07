import { useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StatsBar } from "@/components/StatsBar";
import { About } from "@/components/About";
import { Departments } from "@/components/Departments";
import { Doctors } from "@/components/Doctors";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { AppointmentDialog } from "@/components/AppointmentDialog";
import { ScrollProgress } from "@/components/anim";

const Home = () => {
  const [bookOpen, setBookOpen] = useState(false);
  const openBook = () => setBookOpen(true);

  return (
    <div className="App min-h-screen bg-sand">
      <ScrollProgress />
      <Navbar onBook={openBook} />
      <Hero onBook={openBook} />
      <StatsBar />
      <About />
      <Departments onBook={openBook} />
      <Doctors onBook={openBook} />
      <Testimonials />
      <Contact />
      <Footer onBook={openBook} />
      <AppointmentDialog open={bookOpen} onOpenChange={setBookOpen} />
    </div>
  );
};

function App() {
  return (
    <>
      <Toaster position="top-center" richColors />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
