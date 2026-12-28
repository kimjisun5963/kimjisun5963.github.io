import type { MouseEvent } from "react";
import Button from "./Button";
import styles from "./Hero.module.css";


function Hero(){

    //마우스 이벤트 추가
    const handleMove = (e:MouseEvent<HTMLElement>) =>{
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
    }

    return(
        <section className={styles.hero} onMouseMove={handleMove}>
            <div className={styles.glow}/>
            
            <div className={styles.content}>
                <p className={styles.label}>WEB DESIGNER PORTFOLIO</p>
                <h1 className={styles.title}>
                    <span>DESIGN</span>
                    <span>meets CODE.</span>
                </h1>
                <p className={styles.desc}>
                    개발을 이해하는 웹디자이너, 김지선입니다.
                </p>
                <Button text="작업물 보기 →" link="#work" />
            </div>

            <div className={styles.visual} aria-hidden="true">
                <div className={styles.codeCard}>
                    <p>Button.tsx</p>
                    <p>function Button() {"{"}</p>
                    <p>&nbsp;&nbsp;return &lt;a&gt;작업물 보기&lt;/a&gt;;</p>
                    <p>{"}"}</p>
                </div>
                <div className={styles.colorCard}>
                    <strong>Aa</strong>
                    <div className={styles.colorCard}>
                        <span /><span /><span /><span />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;