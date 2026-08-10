import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import CursorFollower from "./Components/CursorFollower";
import FloatingContact from "./Components/FloatingContact";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import MainGallery from "./Pages/MainGallery";
import ScrollToTop from "./Components/ScrollToTop1";
function App() {
  return (
    <>
      <BrowserRouter>
        <ScrollToTop />
        <Header />
        <CursorFollower />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/main_gallery" element={<MainGallery />} />
        </Routes>
        <FloatingContact />
        <Footer id="footer" />
      </BrowserRouter>
    </>
  );
}

export default App;
