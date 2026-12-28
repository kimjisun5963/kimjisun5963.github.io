import styles from "./Marquee.module.css";

const skills = ["WEB DESIGN", "REACT", "HTML · CSS", "EDITORIAL", "POSTER", "LOGO", "CARD NEWS"];
const items = [...skills, ...skills];


function Marquee(){
    return (
        <div className={styles.band}>
            <div className={styles.track}>
                {[0, 1].map((group) => (
                    <ul key={group} className={styles.group} aria-hidden={group === 1}>
                        {items.map((skill, index) => (
                            <li key={index}>{skill} ✦</li>
                        ))}
                    </ul>
                ))}
            </div>
        </div>
    );
}

export default Marquee;