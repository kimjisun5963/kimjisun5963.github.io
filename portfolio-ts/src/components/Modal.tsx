import { useEffect, useState } from "react";
import styles from "./Modal.module.css";
import type { Work } from "../data/works";

type ModalProps = {
    work : Work;
    onClose : () => void;
};

function Modal({ work, onClose }: ModalProps ){

    const [page, setPage] = useState(0);
    const images = work.images ?? [];
    const isSlide = 
        work.category === "Content" ||
        work.title.startsWith("책자") ||
        work.title === "달력";


    const move = (step: number) =>
        setPage((page + step + images.length) % images.length);

    //esc닫기
    useEffect(() => {
        const handleKey = (e:KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [onClose]);

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal}
                role="dialog"
                aria-label="작업 상세"
                onClick={(e) => e.stopPropagation()}
            >
                {/* 헤더 */}
                <header className={styles.header}>
                    <p className={styles.category}>{work.category}</p>
                    <h3>{work.title}</h3>
                </header>

                {/* 컨텐츠 */}
                <div className={styles.body}>
                    {isSlide && images.length > 0 ? (
                        <div className={styles.viewer}>
                            <img src={images[page]} alt={`${work.title} ${page + 1}`} />
                            <div className={styles.pager}>
                                <button type="button" onClick={() => move(-1)}>이전</button>
                                <span>{page + 1} / {images.length}</span>
                                <button type="button" onClick={() => move(1)}>다음</button>
                            </div>
                        </div>
                    ) : (
                        <div className={styles.stack}>
                            {images.map((src, i) => (
                                <img key={src} src={src} alt={`${work.title} ${i + 1}`} loading="lazy" />
                            ))}
                        </div>
                    )}

                    <div className={styles.text}>
                        <ul className={styles.list}>
                            {[["소개", work.intro], ["내 역할", work.role], ["결과", work.result]]
                                .filter(([, value]) => value)
                                .map(([label, value]) => (
                                    <li key={label} className={styles.listItem}>
                                        <span>{label}</span>
                                        <span>{value}</span>
                                    </li>
                                ))}
                        </ul>
                    </div>
                </div>

                {/* 푸터 */}
                <footer className={styles.footer}>
                    <div className={styles.links}>
                        {work.links?.map((link) => (
                            <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
                                {link.label} ↗
                            </a>
                        ))}
                    </div>
                    <button type="button" className={styles.close} onClick={onClose}>닫기</button>
                </footer>
            </div>
        </div>
    );
}

export default Modal;
