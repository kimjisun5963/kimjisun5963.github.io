import styles from "./Contact.module.css";

const contacts = [
  { label: "Email", text: "example@email.com", link: "mailto:example@email.com" },
  { label: "GitHub", text: "github.com/kimjisun5963", link: "https://github.com/kimjisun5963" },
];

function Contact(){
    return(
        <section id="contact" className={styles.contact}>
            <h2>Contact</h2>
            <p className={styles.message}></p>
            <ul className={styles.list}>
                {contacts.map((contact) => (
                    <li key={contact.label}>
                        <span>{contact.label}</span>
                        <a href={contact.link}
                         target={contact.label === "GitHub" ? "_blank" : undefined}
                         rel="noreferrer">
                            {contact.text}
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Contact;