'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ChevronLeftIcon from '../icons/ChevronLeftIcon';
import ChevronRightIcon from '../icons/ChevronRightIcon';

const slides = [
  {
    image: 'https://placehold.co/1920x1080/6A0F1A/F9F6F1?text=Bridal+Collection',
    headline: 'Exquisite Bridal Collection',
    subtext: 'Adorn yourself with the finest jewels for your special day.',
    buttonText: 'Shop Now',
    buttonLink: '/shop/bridal',
  },
  {
    image: 'https://placehold.co/1920x1080/0F3D3E/F9F6F1?text=Heritage+Jewellery',
    headline: 'Timeless Heritage Pieces',
    subtext: 'Discover jewellery that tells a story of tradition and craftsmanship.',
    buttonText: 'Explore Heritage',
    buttonLink: '/shop/heritage',
  },
  {
    image: 'https://placehold.co/1920x1080/C9A227/0F3D3E?text=Modern+Elegance',
    headline: 'Modern Elegance, Redefined',
    subtext: 'Contemporary designs for the modern woman.',
    buttonText: 'View Collection',
    buttonLink: '/shop/modern',
  },
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      handleNext();
    }, 7000); // Auto-scroll every 7 seconds
    return () => clearTimeout(timer);
  }, [currentSlide]);

  return (
    <section className="relative h-[75vh] w-full overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.headline}
            layout="fill"
            objectFit="cover"
            className="brightness-75"
            priority={index === 0}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-ivory-background p-4">
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">{slide.headline}</h1>
            <p className="text-lg md:text-xl mb-8 max-w-2xl">{slide.subtext}</p>
            <Link
              href={slide.buttonLink}
              className="bg-gold-accent text-deep-green px-8 py-3 rounded-md font-semibold text-lg hover:bg-opacity-90 transition-colors"
            >
              {slide.buttonText}
            </Link>
          </div>
        </div>
      ))}

      {/* Navigation Buttons */}
      <button
        onClick={handlePrev}
        className="absolute top-1/2 left-4 md:left-8 -translate-y-1/2 text-ivory-background bg-black/30 rounded-full p-2 hover:bg-black/50 transition-colors"
        aria-label="Previous Slide"
      >
        <ChevronLeftIcon className="h-6 w-6 md:h-8 md:w-8" />
      </button>
      <button
        onClick={handleNext}
        className="absolute top-1/2 right-4 md:right-8 -translate-y-1/2 text-ivory-background bg-black/30 rounded-full p-2 hover:bg-black/50 transition-colors"
        aria-label="Next Slide"
      >
        <ChevronRightIcon className="h-6 w-6 md:h-8 md:w-8" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-3 w-3 rounded-full transition-colors ${
              index === currentSlide ? 'bg-gold-accent' : 'bg-ivory-background/50 hover:bg-ivory-background/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
