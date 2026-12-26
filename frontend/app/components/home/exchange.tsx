import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import styles from "./exchange.module.css";

const polish = [
  "Czy mogę prosić o ręcznik na basen?",
  "Oczywiście. Kosztuje 10 zł. Czy doliczyć go do pokoju 204?",
  "Tak, poproszę.",
  "Gotowe. Ręcznik czeka w skrytce przy basenie.",
];

const languages = [
  {
    lang: "de",
    name: "Deutsch",
    side: "Gość mówi po niemiecku",
    lines: [
      "Könnte ich ein Handtuch für den Pool bekommen?",
      "Gerne. Es kostet 10 Zloty. Soll ich es auf Zimmer 204 schreiben?",
      "Ja, bitte.",
      "Erledigt. Das Handtuch liegt im Fach am Pool.",
    ],
  },
  {
    lang: "en",
    name: "English",
    side: "Gość mówi po angielsku",
    lines: [
      "Could I get a towel for the pool?",
      "Of course. It costs 10 zloty. Shall I add it to room 204?",
      "Yes, please.",
      "Done. The towel is in the locker by the pool.",
    ],
  },
  {
    lang: "es",
    name: "Español",
    side: "Gość mówi po hiszpańsku",
    lines: [
      "¿Me puede dar una toalla para la piscina?",
      "Claro. Cuesta 10 eslotis. ¿La cargo a la habitación 204?",
      "Sí, por favor.",
      "Listo. La toalla está en la taquilla de la piscina.",
    ],
  },
  {
    lang: "fr",
    name: "Français",
    side: "Gość mówi po francusku",
    lines: [
      "Pourrais-je avoir une serviette pour la piscine ?",
      "Bien sûr. Elle coûte 10 zlotys. Je l'ajoute à la chambre 204 ?",
      "Oui, merci.",
      "C'est fait. La serviette est dans le casier de la piscine.",
    ],
  },
] as const;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function Exchange() {
  const [language, setLanguage] = useState<(typeof languages)[number]>(languages[0]);
  const stage = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);
  const position = useRef(1);
  const drag = useRef<{ startX: number; startPosition: number; width: number; frame: number }>(undefined);

  // Written straight to the elements: dragging never re-renders React. The Polish layer is a
  // moving window whose content moves the opposite way, so only transforms change.
  function moveTo(next: number, glide = false) {
    position.current = clamp(next);
    const percent = position.current * 100;
    stage.current!.dataset.glide = String(glide);
    windowRef.current!.style.transform = `translateX(${percent}%)`;
    contentRef.current!.style.transform = `translateX(${-percent}%)`;
    line.current!.style.transform = `translateX(${percent}%)`;
    handle.current!.setAttribute("aria-valuenow", String(Math.round(percent)));
  }

  // The first time the conversation is in view, the line slides to the middle to show it can move.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        if (position.current === 1) moveTo(0.5, true);
      },
      { threshold: 0.45 },
    );
    observer.observe(stage.current!);
    return () => observer.disconnect();
  }, []);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || drag.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      startX: event.clientX,
      startPosition: position.current,
      width: event.currentTarget.clientWidth,
      frame: 0,
    };
  }

  function continueDrag(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current;
    if (!current) return;
    const next = current.startPosition + (event.clientX - current.startX) / current.width;
    cancelAnimationFrame(current.frame);
    current.frame = requestAnimationFrame(() => moveTo(next));
  }

  function endDrag() {
    drag.current = undefined;
  }

  function moveWithKeys(event: KeyboardEvent) {
    const step = { ArrowLeft: -0.05, ArrowDown: -0.05, ArrowRight: 0.05, ArrowUp: 0.05 }[event.key];
    const next = event.key === "Home" ? 0 : event.key === "End" ? 1 : step && position.current + step;
    if (next === undefined) return;
    event.preventDefault();
    moveTo(next);
  }

  return (
    <section id="rozmowa" className={styles.section}>
      <div className={`${styles.intro} on-dark`}>
        <h2>Jedna rozmowa, dwie strony lady</h2>
        <p>Przeciągnij linię. Po lewej jest rozmowa w języku gościa, po prawej ta sama rozmowa po polsku.</p>
        <fieldset className={styles.languages}>
          <legend className="visually-hidden">Język gościa</legend>
          {languages.map((option) => (
            <label key={option.lang} lang={option.lang}>
              <input
                type="radio"
                name="jezyk"
                checked={option === language}
                onChange={() => setLanguage(option)}
              />
              <span>{option.name}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <div
        ref={stage}
        className={styles.stage}
        onPointerDown={startDrag}
        onPointerMove={continueDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className={`${styles.layer} ${styles.guest}`}>
          <p className={styles.side}>{language.side}</p>
          <Lines lines={language.lines} lang={language.lang} />
        </div>
        <div ref={windowRef} className={`${styles.layer} ${styles.window}`}>
          <div ref={contentRef} className={`${styles.layer} ${styles.reception}`}>
            <p className={styles.side}>Recepcja czyta po polsku</p>
            <Lines lines={polish} lang="pl" />
          </div>
        </div>
        <div ref={line} className={styles.line}>
          <div
            ref={handle}
            className={styles.handle}
            role="slider"
            tabIndex={0}
            aria-label="Linia między językiem gościa a polskim"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={100}
            onKeyDown={moveWithKeys}
          />
        </div>
      </div>
    </section>
  );
}

function Lines({ lines, lang }: { lines: readonly string[]; lang: string }) {
  return lines.map((text, index) => (
    <p key={index} lang={lang} className={index % 2 ? styles.reply : styles.request}>
      {text}
    </p>
  ));
}
