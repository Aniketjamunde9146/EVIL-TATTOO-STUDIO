import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import OurGallery from "./pages/OurGalary";
import Contact from "./pages/Contact";
import Footer from "./pages/Footer";
import Form from "./components/Form";
import "./App.css";

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const openForm = () => setIsFormOpen(true);
  const closeForm = () => setIsFormOpen(false);

  return (
    <div className="App">
      <Navbar onBookClick={openForm} />
      <Home onBookClick={openForm} />
      <OurGallery />
      <Contact onBookClick={openForm} />
      <Form isOpen={isFormOpen} onClose={closeForm} />
      <Footer />
    </div>
  );
}

export default App;