import React from 'react';
import Slider from 'react-slick';
import '../styles/Slidemed.css';
import img1 from '../assets/1.jpg';
import img2 from '../assets/2.jpg';
import img3 from '../assets/3.jpg';
import img4 from '../assets/4.jpg';
import img5 from '../assets/5.jpg';
import img6 from '../assets/6.jpg';
import img7 from '../assets/7.jpg';

const items = [
  {
    image: img1,
    title: 'Handcrafted Collection',
    description: 'Keep your phone, keys, and wallet together, so you can lose everything at once.'
  },
  {
    image: img2,
    title: 'Organized Desk Collection',
    description: 'The rest of the house will still be a mess, but your desk will look great.'
  },
  {
    image: img3,
    title: 'Focus Collection',
    description: 'Be more productive than enterprise project managers with a single piece of paper.'
  },
  {
    image: img4,
    title: 'Essential Kit',
    description: 'Make your workspace inspiring with minimal and beautiful tools.'
  },
  {
    image: img5,
    title: 'Vision Collection',
    description: 'Enhance your clinical results with sharpness and precision in every tool.'
  },
  {
    image: img6,
    title: 'Mindful Practice',
    description: 'Tools that help you stay calm, collected, and in control.'
  },
  {
    image: img7,
    title: 'Clinical Essentials',
    description: 'Designed with healthcare professionals in mind. Beautiful and functional.'
  }
];

const CollectionSlider = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    rtl: true, // Esto hace que el movimiento vaya de derecha a izquierda
    responsive: [
      {
        breakpoint: 960,
        settings: {
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
        }
      }
    ]
  };

  return (
    <section className="collection-section">
      <h2>Shop by Collection</h2>
      <p>
        Each season, we collaborate with world-class designers to create a collection inspired by the natural world.
      </p>
      <Slider {...settings} className="collection-slider">
        {items.map((item, index) => (
          <div key={index} className="collection-card">
            <img src={item.image} alt={item.title} />
            <h4>{item.title}</h4>
            <p>{item.description}</p>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default CollectionSlider;
