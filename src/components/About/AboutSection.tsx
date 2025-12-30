"use client";

import styles from "./Section.module.css";

export default function AboutSection() {
    return (
        <section className={styles.section} id="about">
            <div className={styles.container}>
                <h2 className={styles.heading}>About Gunu Farms</h2>
                <div className={styles.content}>
                    <p className={styles.text}>
                        We are a premier agricultural establishment committed to excellence in livestock breeding and poultry management.
                        With a focus on sustainability and modern farming practices, we supply the finest quality produce to our partners and community.
                    </p>
                    <div className={styles.highlight}>
                        <span className={styles.label}>Registered Company Number</span>
                        <span className={styles.value}>RC: 8387318</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
