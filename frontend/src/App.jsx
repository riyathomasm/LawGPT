import { useState } from "react";
import "./App.css";
import Header from "./comp/header.jsx";
import LoadingSpinner from "./comp/spinner.jsx";
import Hero from "./comp/hero.jsx";
import About from "./comp/about.jsx"
import Footer from "./comp/footer.jsx";

export default function App() {
  const [loading, setLoading] = useState(true);

  
  useState(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="landing-page">
          <Header />
          <Hero />
          <About />
          <Footer />
        </div>
      )}
    </>
  );
}
