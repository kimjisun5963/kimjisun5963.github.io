import CountUp from "./CountUp";
import styles from "./About.module.css";

const stats = [
  { end: 5, unit: "년+", label: "웹디자인" },
  { end: 1, unit: "년+", label: "풀스택 개발" },
  { end: 6, unit: "개월", label: "현 직장" },
];

const careers = [
  { period: "현재 · 6개월", role: "웹디자이너", desc: "React 프로젝트, 리플렛 · 책자 · 포스터" },
  { period: "2024.09 ~ 2025.12", role: "㈜담아페이먼츠 개발팀", desc: "PHP 홈페이지 제작·유지보수, 결제 연동 페이지 디자인·퍼블리싱" },
  { period: "2024", role: "KDT 풀스택 과정", desc: "팀프로젝트 최우수상" },
  { period: "2018.03 ~ 2023.12", role: "㈜에프피하우스 디자인팀", desc: "웹·편집 디자인, 퍼블리싱" },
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