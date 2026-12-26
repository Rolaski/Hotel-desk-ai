import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { formatDay, formatMoney, speaks } from "~/lib/format";
import type { HotelClient } from "~/lib/hotel-client";
import type { HotelEvent, Message, Room } from "~/lib/types";
import styles from "./desk.module.css";

interface Session {
  messages: Message[];
  events: HotelEvent[];
  done: string[];
  checking?: string;
  busy: boolean;
}

const emptySession: Session = { messages: [], events: [], done: [], busy: false };

export function Desk({ rooms, client }: { rooms: Room[]; client: HotelClient }) {
  const [params] = useSearchParams();
  const room = rooms.find(({ number }) => number === params.get("pokoj")) ?? rooms[0];
  const [sessions, setSessions] = useState<Record<string, Session>>({});
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  if (!room) return <p className={styles.empty}>Nie ma zameldowanych gości.</p>;

  const session = sessions[room.number] ?? emptySession;

  const update = (number: string, change: (session: Session) => Partial<Session>) =>
    setSessions((all) => {
      const current = all[number] ?? emptySession;
      return { ...all, [number]: { ...current, ...change(current) } };
    });

  async function send(number: string, requestId: string) {
    update(number, ({ done }) => ({ busy: true, done: [...done, requestId] }));
    for await (const step of client.send(number, requestId)) {
      if (!mounted.current) return;
      if (step.type === "checking") update(number, () => ({ checking: step.text }));
      if (step.type === "message")
        update(number, ({ messages }) => ({ checking: undefined, messages: [...messages, step.message] }));
      if (step.type === "event") update(number, ({ events }) => ({ events: [...events, step.event] }));
    }
    update(number, () => ({ busy: false, checking: undefined }));
  }

  return (
    <div className={styles.desk}>
      <title>{`Pokój ${room.number}, panel recepcji`}</title>
      <RoomList rooms={rooms} sessions={sessions} current={room.number} />
      <Conversation
        key={room.number}
        room={room}
        session={session}
        onSend={(id) => void send(room.number, id)}
        onReset={() => update(room.number, () => emptySession)}
      />
      <Folio room={room} events={session.events} />
    </div>
  );
}

function RoomList({
  rooms,
  sessions,
  current,
}: {
  rooms: Room[];
  sessions: Record<string, Session>;
  current: string;
}) {
  return (
    <nav className={`${styles.rooms} on-dark`} aria-label="Pokoje">
      <Link to="/" className={styles.brand} viewTransition>
        Hotel Desk AI
      </Link>
      <ul>
        {rooms.map(({ number, guest }) => (
          <li key={number}>
            <Link to={`?pokoj=${number}`} aria-current={number === current ? "page" : undefined} preventScrollReset>
              <strong>{number}</strong>
              <span>{guest}</span>
              <span className={styles.last}>{sessions[number]?.events.at(-1)?.text ?? "Bez próśb"}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className={styles.note}>Goście, ceny i rozmowy są przykładowe.</p>
    </nav>
  );
}

function Conversation({
  room,
  session,
  onSend,
  onReset,
}: {
  room: Room;
  session: Session;
  onSend: (requestId: string) => void;
  onReset: () => void;
}) {
  const log = useRef<HTMLDivElement>(null);
  const { messages, checking, busy, done } = session;
  const waiting = room.requests.filter(({ id }) => !done.includes(id));

  useEffect(() => {
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: smooth ? "smooth" : "instant" });
  }, [messages.length, checking]);

  return (
    <main className={styles.conversation}>
      <header className={styles.heading}>
        <h1>{room.guest}</h1>
        <p>
          Pokój {room.number}, {speaks[room.language]}
        </p>
      </header>

      <div ref={log} className={styles.log} role="log" aria-live="polite" tabIndex={0} aria-label="Rozmowa">
        {messages.length === 0 && !busy && (
          <p className={styles.start}>
            Rozmowa pojawi się tutaj, gdy gość się odezwie. Wybierz prośbę poniżej, żeby zobaczyć przykład.
          </p>
        )}
        {messages.map((message, index) => (
          <article key={index} className={styles.message} data-from={message.from}>
            <h2 className="visually-hidden">{message.from === "guest" ? room.guest : "Asystent"}</h2>
            <p>{message.polish}</p>
            <p className={styles.original} lang={room.language}>
              {message.original}
            </p>
          </article>
        ))}
        {checking && <p className={styles.checking}>{checking}…</p>}
      </div>

      <div className={styles.requests}>
        {waiting.length > 0 ? (
          <>
            <h2>Przykładowe prośby</h2>
            <ul>
              {waiting.map(({ id, polish }) => (
                <li key={id}>
                  <button type="button" disabled={busy} onClick={() => onSend(id)}>
                    {polish}
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <h2>{busy ? "Trwa ostatnia rozmowa" : "Wszystkie prośby są obsłużone"}</h2>
            <ul>
              <li>
                <button type="button" disabled={busy} onClick={onReset}>
                  Zacznij od nowa
                </button>
              </li>
            </ul>
          </>
        )}
      </div>
    </main>
  );
}

function Folio({ room, events }: { room: Room; events: HotelEvent[] }) {
  const charges = events.filter(({ amount }) => amount !== undefined);
  const total = charges.reduce((sum, { amount = 0 }) => sum + amount, 0);

  return (
    <aside className={styles.folio} aria-label="Pobyt i rachunek">
      <h2>Pobyt</h2>
      <dl>
        <div>
          <dt>Pakiet</dt>
          <dd>{room.package}</dd>
        </div>
        <div>
          <dt>Przyjazd</dt>
          <dd>{formatDay(room.checkIn)}</dd>
        </div>
        <div>
          <dt>Wyjazd</dt>
          <dd>{formatDay(room.checkOut)}</dd>
        </div>
      </dl>

      <h2>Rachunek</h2>
      {charges.length > 0 ? (
        <dl>
          {charges.map(({ text, amount = 0 }, index) => (
            <div key={index} className={styles.entry}>
              <dt>{text}</dt>
              <dd>{formatMoney(amount)}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className={styles.none}>Brak dodatkowych opłat.</p>
      )}
      <p className={styles.total}>
        <span>Razem</span>
        <span>{formatMoney(total)}</span>
      </p>

      <h2>Dziennik</h2>
      {events.length > 0 ? (
        <ol>
          {events.map(({ text }, index) => (
            <li key={index} className={styles.entry}>
              {text}
            </li>
          ))}
        </ol>
      ) : (
        <p className={styles.none}>Tu zapisują się wydania, rezerwacje i odmowy.</p>
      )}
    </aside>
  );
}
