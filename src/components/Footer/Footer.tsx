import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer} id="contact">
            <div className={styles.container}>
                <div className={styles.section}>
                    <h3 className={styles.heading}>Gunu Farms</h3>
                    <p>RC: 8387318</p>
                    <p className={styles.copyright}>&copy; {new Date().getFullYear()} All Rights Reserved.</p>
                </div>

                <div className={styles.section}>
                    <h3 className={styles.heading}>Contact</h3>
                    <p>11, Al-halal street beside harmony estate,</p>
                    <p>Ilorin, Kwara State.</p>
                </div>

                <div className={styles.section}>
                    <h3 className={styles.heading}>Action</h3>
                    <Link href="#" className={styles.quoteLink}>Request a Quote</Link>
                </div>
            </div>
        </footer>
    );
}
