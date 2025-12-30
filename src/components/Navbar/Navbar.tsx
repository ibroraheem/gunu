"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import styles from "./Navbar.module.css";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className={styles.navbar}>
            <div className={styles.container}>
                <div className={styles.logo}>
                    <Link href="/">GUNU FARMS</Link>
                </div>

                {/* Desktop Menu */}
                <div className={styles.desktopMenu}>
                    <Link href="/" className={styles.navLink}>Home</Link>
                    <Link href="#services" className={styles.navLink}>Services</Link>
                    <Link href="#about" className={styles.navLink}>About</Link>
                    <Link href="#location" className={styles.navLink}>Location</Link>
                    <Link href="#contact" className={styles.ctaButton}>Contact Us</Link>
                </div>

                {/* Mobile Menu Button */}
                <div className={styles.mobileToggle} onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className={styles.mobileMenu}>
                    <Link href="/" onClick={() => setIsOpen(false)} className={styles.mobileLink}>Home</Link>
                    <Link href="#services" onClick={() => setIsOpen(false)} className={styles.mobileLink}>Services</Link>
                    <Link href="#about" onClick={() => setIsOpen(false)} className={styles.mobileLink}>About</Link>
                    <Link href="#location" onClick={() => setIsOpen(false)} className={styles.mobileLink}>Location</Link>
                    <Link href="#contact" onClick={() => setIsOpen(false)} className={styles.mobileLink}>Contact Us</Link>
                </div>
            )}
        </nav>
    );
}
