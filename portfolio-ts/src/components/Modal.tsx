import { useEffect } from "react";
import styles from "./Modal.module.css";
import type { Work } from "../data/works";

type ModalProps = {
    work : Work;
    onClose : () => void;
};

function Modal({ work, onClose }: ModalProps ){

    //esc닫기
    useEffect(() => {
        const handleKey = (e:KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [onClose]);

    return(
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal}
                role="dialog"
                aria-label="작업 상세"
                onClick={(e) => e.stopPropagation()}
            >
                <p className={styles.category}>{work.category}</p>
                <h3>{work.title}</h3>
                <div className={styles.text}>
                    <ul className={styles.list}>
                        <li className={styles.listItem}>
                            <span>문제</span>
                            <span>[어떤 과제였나요]</span>
                        </li>
                        <li className={styles.listItem}>
                            <span>내 역할</span>
                            <span>[내가 맡은 부분]</span>
                        </li>
                        <li className={styles.listItem}>
                            <span>결과</span>
                            <span>[완성된 모습]</span>
                        </li>
                    </ul>
                </div>
                <button type="button" className={styles.close} onClick={onClose}>닫기</button>
            </div>
        </div>
    );
}

export default Modal;
