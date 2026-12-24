import styles from "./Header.module.css";

function Header() {
    return (
        <header className={styles.header}>
            <strong>김지선</strong>
            <nav className={styles.nav}>
                <ul>
                    <li><a href="#about">About</a></li>
                    <li><a href="#work">Work</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;