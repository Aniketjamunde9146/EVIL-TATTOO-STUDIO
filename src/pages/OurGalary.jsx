import React, { useState, useRef } from "react";
import "./OurGalary.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const OurGallery = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const galleryRef = useRef(null);
  const thumbnailRef = useRef(null);

  // Array of tattoo images - Add your image names here
  const images = [
    { id: 1, src: "/assets/tattoo1.png", title: "Rose Tattoo" },
    { id: 2, src: "/assets/tattoo2.png", title: "Dragon Style Tattoo" },
    { id: 3, src: "/assets/tattoo3.png", title: "Baudhas Tattoo" },
    { id: 4, src: "/assets/tattoo4.png", title: "Architecture Tattoo" },
    { id: 5, src: "/assets/tattoo5.png", title: "Replace Tattoo" },
    { id: 6, src: "/assets/tattoo6.png", title: "Rider Tattoo" },
    { id: 7, src: "/assets/tattoo7.png", title: "Shree Ram Tattoo" },
    { id: 8, src: "/assets/tattoo8.png", title: "Mahadev Tattoo" },
    { id: 9, src: "/assets/tattoo9.png", title: "Anime Tattoo" },
    { id: 10, src: "/assets/tattoo10.png", title: "Evil Eye Tattoo" },
    { id: 11, src: "/assets/tattoo11.png", title: "illusion Tattoo" },
    { id: 12, src: "/assets/tattoo12.png", title: "Shree ganesha Tattoo" },
    { id: 13, src: "/assets/tattoo13.png", title: "Photos Tattoo" },
    { id: 14, src: "/assets/tattoo14.png", title: "Infinity Tattoo" },
   
  ];

  // Handle main gallery scroll
  const handleScroll = (direction) => {
    if (galleryRef.current) {
      const scrollAmount = 400;
      if (direction === "left") {
        galleryRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        galleryRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  // Handle thumbnail click
  const handleThumbnailClick = (index) => {
    setActiveIndex(index);
    if (galleryRef.current) {
      const scrollPosition = index * 410; // Adjust based on image width + gap
      galleryRef.current.scrollLeft = scrollPosition;
    }
  };

  // Handle thumbnail navigation scroll
  const handleThumbnailScroll = (direction) => {
    if (thumbnailRef.current) {
      const scrollAmount = 300;
      if (direction === "left") {
        thumbnailRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        thumbnailRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  return (
    <section className="gallery-container">
      <div className="gallery-header">
        <h2 className="gallery-title">Our Gallery</h2>
        <p className="gallery-subtitle">Scroll through our finest tattoo artistry</p>
      </div>

      {/* Main Gallery */}
      <div className="main-gallery-wrapper">
        <button
          className="scroll-btn scroll-btn-left main-scroll-left"
          onClick={() => handleScroll("left")}
          aria-label="Scroll left"
        >
          <FaChevronLeft />
        </button>

        <div className="main-gallery" ref={galleryRef}>
          {images.map((image, index) => (
            <div
              key={image.id}
              className={`gallery-item ${index === activeIndex ? "active" : ""}`}
              onClick={() => handleThumbnailClick(index)}
            >
              <img src={image.src} alt={image.title} />
              <div className="image-overlay">
                <p>{image.title}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          className="scroll-btn scroll-btn-right main-scroll-right"
          onClick={() => handleScroll("right")}
          aria-label="Scroll right"
        >
          <FaChevronRight />
        </button>
      </div>

      {/* Thumbnail Navigation */}
      <div className="thumbnail-container">
        <button
          className="thumb-scroll-btn thumb-scroll-left"
          onClick={() => handleThumbnailScroll("left")}
          aria-label="Scroll thumbnails left"
        >
          <FaChevronLeft />
        </button>

        <div className="thumbnails-wrapper" ref={thumbnailRef}>
          {images.map((image, index) => (
            <div
              key={image.id}
              className={`thumbnail ${index === activeIndex ? "active" : ""}`}
              onClick={() => handleThumbnailClick(index)}
            >
              <img src={image.src} alt={image.title} />
            </div>
          ))}
        </div>

        <button
          className="thumb-scroll-btn thumb-scroll-right"
          onClick={() => handleThumbnailScroll("right")}
          aria-label="Scroll thumbnails right"
        >
          <FaChevronRight />
        </button>
      </div>

      {/* Image Counter */}
      <div className="gallery-counter">
        <p>{activeIndex + 1} / {images.length}</p>
      </div>
    </section>
  );
};

export default OurGallery;