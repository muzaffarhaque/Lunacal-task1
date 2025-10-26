import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import questionMark from "../assets/images/question-mark.png";
import draggerIcon from "../assets/images/dragger-icon.png";
import { imagesVar } from "../utils/constant.js";

export default function ImageSlider() {
  const scrollRef = useRef(null);
  const fileInputRef = useRef(null);
  const [images, setImages] = useState(imagesVar);

  
  const scroll = (direction) => {
    const container = scrollRef.current;
    const scrollAmount = container.offsetWidth / 3;
    if (direction === "left")
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    else container.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };


  const handleAddImageClick = () => {
    fileInputRef.current.click(); 
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const newImage = URL.createObjectURL(file);
      setImages((prev) => [...prev, newImage]);
    }
    e.target.value = ""; 
  };

  return (


      <div className="slider-wrapper">
        <div className="slider-header">
          <div className="left-controls">
            <button className="tab-btn active">Gallery</button>
          </div>

          <div className="right-controls">
            <button className="add-btn" onClick={handleAddImageClick}>
              <Plus size={12} /> ADD IMAGE
            </button>
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              style={{ display: "none" }}
              onChange={handleFileChange}
            />

            <div className="nav-btns">
              <button onClick={() => scroll("left")}>
                <ChevronLeft size={16} />
              </button>
              <button onClick={() => scroll("right")}>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="image-scroll-container" ref={scrollRef}>
          {images.map((img, i) => (
            <div key={i} className="image-card">
              <img src={img} alt={`img-${i}`} />
            </div>
          ))}
        </div>
      </div>
  
  );
}
