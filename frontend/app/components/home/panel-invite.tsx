import { Link } from "react-router";
import styles from "./panel-invite.module.css";

export function PanelInvite() {
  return (
    <>
      <section className={styles.section}>
        <div className={styles.copy}>
          <h2>Recepcja widzi wszystko na jednym ekranie</h2>
          <div>
            <p>Rozmowa po polsku, pakiet gościa i rachunek, który zmienia się razem z rozmową.</p>
            <Link className={`button ${styles.open}`} to="/recepcja" viewTransition prefetch="intent">
              Otwórz panel recepcji
            </Link>
          </div>
        </div>
        <img
          className={styles.screen}
          src="/panel.avif"
          width={2560}
          height={1800}
          loading="lazy"
          decoding="async"
          alt="Panel recepcji: lista pokoi, rozmowa z gościem po polsku oraz jego rachunek"
        />
      </section>
      <footer className={`${styles.footer} on-dark`}>
        <p>Hotel Desk AI</p>
        <p>
          Projekt zaliczeniowy z przedmiotu Zastosowanie metod sztucznej inteligencji, UEW. Goście, ceny i rozmowy na tej
          stronie są przykładowe.
        </p>
      </footer>
    </>
  );
}
