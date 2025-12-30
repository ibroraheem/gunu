"use client";

import styles from "../About/Section.module.css"; // Reuse styles

export default function LocationSection() {
    return (
        <section className={styles.section} id="location">
            <div className={styles.container}>
                <h2 className={styles.heading}>Our Location</h2>
                <div className={styles.content}>
                    <p>Visit our farm at:</p>
                    <address style={{ fontStyle: 'normal', fontWeight: 'bold', fontSize: '1.2rem', marginTop: '1rem' }}>
                        11, Al-halal street beside harmony estate,<br />
                        Ilorin, Kwara State.
                    </address>
                </div>
                <div className={styles.mapPlaceholder}>
                    Twitter/Google Map Placeholder
                </div>
            </div>
        </section>
    );
}
