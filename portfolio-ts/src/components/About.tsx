import CountUp from "./CountUp";
import styles from "./About.module.css";

const stats = [
  { end: 5, unit: "년+", label: "웹디자인" },
  { end: 1, unit: "년+", label: "풀스택 개발" },
  { end: 6, unit: "개월", label: "현 직장" },
];

const careers = [
  { period: "현재 · 6개월", role: "웹디자이너", desc: "React 프로젝트, 리플렛 · 책자 · 포스터" },
  { period: "1년+", role: "풀스택 개발자", desc: "디자인을 병행하며 개발 경험" },
  { period: "5년+", role: "웹디자이너", desc: "HTML · CSS 퍼블리싱, 책자 · 리플렛 · 명함 · 로고" },
];

function About(){
    return (
        <section id="about" className={styles.about}>
            <div className={styles.intro}>
                <h2>About</h2>
                <p>웹과 편집 디자인을 해왔고, 디자인과 개발을 함께 경험했습니다. 화면이 실제로 어떻게 구현되는지 고려하며 디자인합니다.</p>
            </div>

            <div className={styles.detail}>
                <ul className={styles.stats}>
                    {stats.map((stat) => (
                        <li key={stat.label}>
                            <CountUp end={stat.end}/>
                            <span>{stat.unit}</span>
                            <p>{stat.label}</p>
                        </li>
                    ))}
                </ul>
           
                <ul className={styles.careers}>
                    {careers.map((career) => (
                        <li key={career.period}>
                            <strong>{career.period}</strong>
                            <div>
                                <h3>{career.role}</h3>
                                <p>{career.desc}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

        </section>
    );
}

export default About;