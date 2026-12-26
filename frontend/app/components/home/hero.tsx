import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { playBell } from "~/lib/bell-sound";
import styles from "./hero.module.css";

// Line breaks are set by hand for every language.
const headlines = [
  { lang: "pl", lines: ["Recepcja,", "która mówi", "językiem", "gościa"] },
  { lang: "de", lines: ["Rezeption,", "die Ihre", "Sprache", "spricht"] },
  { lang: "en", lines: ["Reception", "that speaks", "your", "language"] },
  { lang: "es", lines: ["Recepción", "que habla", "su propio", "idioma"] },
  { lang: "fr", lines: ["Réception", "qui parle", "votre", "langue"] },
];

const portrait = "(max-aspect-ratio: 1/1)";

export function Hero() {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number>();
  const [pressed, setPressed] = useState(false);
  const [lit, setLit] = useState(false);
  const litImage = useRef<HTMLImageElement>(null);

  // The dim bell is on screen first. The light comes on once the full image is ready to paint.
  useEffect(() => {
    litImage.current?.decode().then(
      () => setLit(true),
      () => setLit(true),
    );
  }, []);

  function ring() {
    setPrevious(active);
    setActive((active + 1) % headlines.length);
    // Starting audio blocks the main thread, so let the headline begin moving first.
    requestAnimationFrame(() => setTimeout(playBell));
  }

  return (
    <header className={`${styles.hero} on-dark`}>
      <div className={styles.scene} data-lit={lit}>
        <picture>
          <source media={portrait} srcSet="/bell/tall-dim.avif" />
          <img src="/bell/wide-dim.avif" alt="" fetchPriority="high" />
        </picture>
        <picture>
          <source media={portrait} srcSet="/bell/tall-lit-860.avif 860w, /bell/tall-lit-1290.avif 1290w" sizes="100vw" />
          <img
            ref={litImage}
            className={styles.lit}
            srcSet="/bell/wide-lit-1600.avif 1600w, /bell/wide-lit-2880.avif 2880w"
            sizes="100vw"
            src="/bell/wide-lit-1600.avif"
            alt=""
          />
        </picture>
        <picture>
          <source media={portrait} srcSet="/bell/tall-pressed.avif" />
          <img className={styles.plunger} data-pressed={pressed} src="/bell/wide-pressed.avif" alt="" />
        </picture>
        <button
          type="button"
          className={styles.bell}
          aria-label="Naciśnij dzwonek, aby zmienić język nagłówka"
          onClick={ring}
          onPointerDown={() => setPressed(true)}
          onPointerUp={() => setPressed(false)}
          onPointerLeave={() => setPressed(false)}
          onPointerCancel={() => setPressed(false)}
        />
      </div>

      <nav className={styles.nav} aria-label="Główna">
        <Link to="/" className={styles.brand}>
          Hotel Desk AI
        </Link>
        <a href="#rozmowa">Rozmowa</a>
        <a href="#zasady">Zasady</a>
      </nav>

      <div className={styles.copy}>
        <h1 className={styles.headline} aria-live="polite">
          {headlines.map(({ lang, lines }, index) => (
            <span
              key={lang}
              lang={lang}
              className={styles.variant}
              data-state={index === active ? "active" : index === previous ? "leaving" : "waiting"}
              aria-hidden={index !== active}
            >
              {lines.map((line) => (
                <span key={line} className={styles.line}>
                  <span>{line} </span>
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p className={styles.lead}>
          Gość mówi w swoim języku, a recepcja czyta po polsku. Prośba od razu trafia do systemu hotelu.
        </p>
        <div className={styles.actions}>
          <Link className="button" to="/recepcja" viewTransition prefetch="intent">
            Otwórz panel recepcji
          </Link>
          <button type="button" className={styles.ring} onClick={ring}>
            Naciśnij dzwonek
          </button>
        </div>
      </div>
    </header>
  );
}
