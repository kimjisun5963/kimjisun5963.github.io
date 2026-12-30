import { useState } from "react";
import type { MouseEvent } from "react";
import Modal from "./Modal";
import { works } from "../data/works";                   // 실제 데이터
import type { Work as WorkItem } from "../data/works";   // 타입(모양)
import styles from "./Work.module.css";

const tabs = ["전체", "Web", "Editorial", "Content", "Study"];

function Work() {
  const [filter, setFilter] = useState("전체");
  const [selected, setSelected] = useState<WorkItem | null>(null);

  const filtered = works.filter(
    (work) => filter === "전체" || work.category === filter
  );

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <section id="work">
      <h2 className={styles.heading}>Work</h2>

      <div className={styles.tabs}>
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            className={filter === tab ? `${styles.tab} ${styles.active}` : styles.tab}
            onClick={() => setFilter(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <ul className={styles.grid}>
        {filtered.map((work) => (
          <li key={work.id} className={styles.item} onMouseMove={handleMove} onClick={() => setSelected(work)}>
            <div className={styles.card}>
              <div
                className={styles.thumb}
                style={{ background: work.color, color: work.textColor }}
              >
                {work.images
                  ? <img src={work.images[0]} alt={work.title} />
                  : work.category}
              </div>
            
              <div className={styles.info}>
                <h3>
                  <button type="button" className={styles.title}>
                    {work.title}
                  </button>
                </h3>
                <p>{work.desc}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {selected && <Modal work={selected} onClose={() => setSelected(null)}/>}
    </section>
  );
}

export default Work;