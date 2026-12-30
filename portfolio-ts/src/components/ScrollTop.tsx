import { useEffect, useState } from "react";
import styles from "./ScrollTop.module.css";
import { FiArrowUp } from "react-icons/fi";

function ScrollTop(){

    const [show, setShow] = useState(false);

    useEffect(() => {
        const handleScroll = () => setShow(window.scrollY > 500);
        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    if (!show) return null;

    return(
        <button
            type="button"
            className={styles.button}
            aria-label="맨 위로"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth"})}
        >
            <FiArrowUp size={22}/>
        </button>
    );
}

export default ScrollTop;