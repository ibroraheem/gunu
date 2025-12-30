"use client";

import { Dna, Handshake, BadgeDollarSign, Egg } from "lucide-react";
import styles from "./Services.module.css";

const services = [
    {
        id: 1,
        title: "Breeding",
        description: "Focus on genetic quality and health to ensure superior livestock for your farm.",
        icon: Dna,
    },
    {
        id: 2,
        title: "Sourcing",
        description: "Expert procurement services to help you find the best livestock matched to your needs.",
        icon: Handshake,
    },
    {
        id: 3,
        title: "Sales of Livestock",
        description: "Direct-to-market healthy farm animals raised in premium conditions.",
        icon: BadgeDollarSign,
    },
    {
        id: 4,
        title: "Poultry Services",
        description: "Comprehensive management, health care, and supply for your poultry business.",
        icon: Egg,
    },
];

export default function Services() {
    return (
        <section className={styles.servicesSection}>
            <h2 className={styles.heading}>Our Services</h2>
            <p className={styles.intro}>
                Gunu Farms is dedicated to providing top-tier agricultural solutions with a focus on quality, sustainability, and reliability.
            </p>
            <div className={styles.grid}>
                {services.map((service) => {
                    const Icon = service.icon;
                    return (
                        <div key={service.id} className={styles.card}>
                            <div className={styles.iconWrapper}>
                                <Icon size={40} strokeWidth={1.5} />
                            </div>
                            <h3 className={styles.cardTitle}>{service.title}</h3>
                            <p className={styles.cardDescription}>{service.description}</p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
