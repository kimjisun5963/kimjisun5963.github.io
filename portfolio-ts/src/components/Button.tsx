import styles from "./Button.module.css";

type ButtonProps = {
    text: string;
    link: string;
};

function Button ({ text, link }:ButtonProps){
    return(
        <a className={styles.button} href={link}>
            {text}
        </a>
    );
}

export default Button;