import styles from "./desk.module.css";

/** Uses the same layout classes as the real panel, so nothing moves when the data arrives. */
export function DeskSkeleton() {
  return (
    <div className={`${styles.desk} ${styles.skeleton}`} aria-busy="true">
      <p className="visually-hidden" role="status">
        Wczytuję pokoje…
      </p>
      <div className={styles.rooms} aria-hidden="true">
        <span className={styles.brand}>Hotel Desk AI</span>
        <ul>
          {[62, 74, 58, 70].map((width) => (
            <li key={width}>
              <span className={styles.roomBone}>
                <i style={{ width: "2.5rem" }} />
                <i style={{ width: `${width}%` }} />
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.conversation} aria-hidden="true">
        <div className={styles.heading}>
          <i style={{ width: "min(16rem, 70%)", height: "2.25rem" }} />
          <i style={{ width: "min(12rem, 50%)" }} />
        </div>
        <div className={styles.log} />
        <div className={styles.requests}>
          <i style={{ width: "10rem" }} />
          <ul>
            {[15, 17, 19].map((width) => (
              <li key={width}>
                <i style={{ width: `${width}rem`, maxWidth: "100%", height: "2.75rem", borderRadius: 999 }} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={styles.folio} aria-hidden="true">
        {[3, 2].map((rows) => (
          <div key={rows} className={styles.folioBone}>
            <i style={{ width: "6rem", height: "1.5rem" }} />
            {Array.from({ length: rows }, (_, row) => (
              <i key={row} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
