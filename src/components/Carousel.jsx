import { useState } from 'react';
import Carousel from 'react-bootstrap/Carousel';
import img2 from "../assets/images/img2.webp"
import img3 from "../assets/images/img3.webp"
import img4 from "../assets/images/img4.webp"

function ControlledCarousel() {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  return (
    <Carousel activeIndex={index} onSelect={handleSelect}>
      <Carousel.Item>
      <img className='w-100' src={img2} alt="" />

      </Carousel.Item>
      
      <Carousel.Item>
        <img className='w-100' src={img3} alt="" />
      </Carousel.Item>
      
      

      <Carousel.Item>
    
    <img className='w-100' src={img4} alt="" />

      </Carousel.Item>
    </Carousel>
  );
}

export default ControlledCarousel;