"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./HeroSlider.module.css";

const slides = [
    {
        id: 1,
        image: "/hero/slide1.png",
        title: "Premium Livestock Breeding",
        subtitle: "Genetically superior stock for sustainable farming.",
    },
    {
        id: 2,
        image: "/hero/slide2.png",
        title: "Professional Poultry Services",
        subtitle: "End-to-end management and consultancy for your poultry business.",
    },
    {
        id: 3,
        image: "/hero/slide3.png",
        title: "Reliable Sourcing & Sales",
        subtitle: "Your trusted partner in procuring the finest livestock in Ilorin and beyond.",
    },
    {
        id: 4,
        image: "/hero/slide4.png",
        title: "Superior Goat Breeds",
        subtitle: "Premium Boer and Kalahari Red goats raised for quality and resilience.",
    },
    {
        id: 5,
        image: "/hero/slide5.png",
        title: "Modern Farm Logistics",
        subtitle: "Efficient supply chain management ensuring timely delivery and quality assurance.",
    },
];

export default function HeroSlider() {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000); // 5 seconds per slide

        return () => clearInterval(interval);
    }, []);

    const goToSlide = (index: number) => {
        setCurrentSlide(index);
    };

    return (
        <section className={styles.sliderContainer}>
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`${styles.slide} ${index === currentSlide ? styles.active : ""
                        }`}
                >
                    {/* Image */}
                    <div className={styles.imageContainer}>
                        <Image
                            src={slide.image}
                            alt={slide.title}
                            fill
                            className={styles.image}
                            priority={index === 0}
                        />
                    </div>

                    {/* Overlay */}
                    <div className={styles.overlay}></div>

                    {/* Content */}
                    <div className={styles.content}>
                        <h1 className={styles.title}>{slide.title}</h1>
                        <p className={styles.subtitle}>{slide.subtitle}</p>
                        <a href="#contact" className={styles.ctaButton}>
                            Contact Us
                        </a>
                    </div>
                </div>
            ))}

            {/* Navigation Dots */}
            <div className={styles.indicators}>
                {slides.map((_, index) => (
                    <div
                        key={index}
                        className={`${styles.dot} ${index === currentSlide ? styles.dotActive : ""
                            }`}
                        onClick={() => goToSlide(index)}
                    ></div>
                ))}
            </div>
        </section>
    );
}
