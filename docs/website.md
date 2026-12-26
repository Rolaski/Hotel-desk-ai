# Schemat i działanie strony

Dokument opisuje stronę w `frontend/`: co na niej jest, jak działa i jak połączyć ją z backendem. Zasady wyglądu są w [skillu `website`](../.claude/skills/website/SKILL.md).

**Stan:** strona i panel działają na danych przykładowych. Rozmowy są zapisane w pliku, a AI, głos i backend nie są jeszcze podłączone.

## Mapa strony

```mermaid
flowchart LR
  subgraph home["Strona główna /"]
    direction TB
    hero["Otwarcie z dzwonkiem"] --> talk["Rozmowa w dwóch językach"]
    talk --> rules["Zasady: sześć próśb"]
    rules --> invite["Zaproszenie do panelu"]
  end
  subgraph desk["Panel recepcji /recepcja"]
    direction TB
    rooms["Lista pokoi"] --> chat["Rozmowa"]
    chat --> folio["Pobyt, rachunek, dziennik"]
  end
  hero -- "Otwórz panel recepcji" --> desk
  invite -- "Otwórz panel recepcji" --> desk
  desk -- "Hotel Desk AI" --> home
```

## Strona główna

| Sekcja | Co widać | Co można zrobić | Plik w `components/home/` |
|---|---|---|---|
| Otwarcie | Nagłówek i złoty dzwonek | Nacisnąć dzwonek: słychać dźwięk, nagłówek zmienia język | `hero.tsx` |
| Rozmowa | Ta sama rozmowa po lewej w języku gościa, po prawej po polsku | Przeciągnąć żółtą linię, wybrać język | `exchange.tsx` |
| Zasady | Sześć próśb gościa | Wybrać prośbę i zobaczyć, co sprawdza kod i co trafia na rachunek | `decisions.tsx` |
| Zaproszenie | Zrzut panelu | Przejść do panelu | `panel-invite.tsx` |

## Panel recepcji

```
┌──────────────┬──────────────────────────────┬──────────────────┐
│ Pokoje       │ Anna Keller                  │ Pobyt            │
│              │ Pokój 204, mówi po niemiecku │ pakiet, daty     │
│ 204  wybrany │                              │                  │
│ 112          │ Prośba gościa po polsku      │ Rachunek         │
│ 318          │ i pod spodem w oryginale     │ opłaty, razem    │
│ 226          │           Odpowiedź asystenta│                  │
│              │                              │ Dziennik         │
│              │ Przykładowe prośby           │ wydania, odmowy  │
└──────────────┴──────────────────────────────┴──────────────────┘
```

- Wybrany pokój jest w adresie, np. `/recepcja?pokoj=204`, więc link otwiera od razu właściwą rozmowę.
- Każdy pokój ma osobną rozmowę i osobny rachunek. Po odświeżeniu strony zaczynają się od nowa.
- Na telefonie pokoje są paskiem u góry, a rachunek znajduje się pod rozmową.
- Zanim przyjdą dane, widać szkielet o tym samym układzie.

## Co dzieje się po prośbie gościa

Tak działa to teraz, na danych przykładowych:

```mermaid
sequenceDiagram
  actor R as Recepcja
  participant P as Panel
  participant C as HotelClient
  R->>P: wybiera przykładową prośbę
  P->>C: send(pokój, prośba)
  C-->>P: message: słowa gościa
  C-->>P: checking: „Sprawdzam magazyn i cennik”
  C-->>P: message: odpowiedź asystenta
  C-->>P: event: ręcznik, 10 zł
  P->>P: dopisuje opłatę do rachunku i dziennika
```

A tak ma działać po podłączeniu backendu:

```mermaid
flowchart LR
  voice["Gość mówi"] --> stt["Transkrypcja<br/>Maciej"]
  stt --> agent["Agent wybiera funkcję<br/>Michał"]
  agent --> logic["Zasady i dane hotelu<br/>Radek, Olaf, Maciej"]
  logic --> agent
  agent --> translate["Tłumaczenie<br/>Michał"]
  translate --> panel["Panel po polsku<br/>Jakub"]
  translate --> tts["Mowa w języku gościa<br/>Maciej"]
```

## Umowa z backendem

Komponenty znają tylko interfejs `HotelClient` (`frontend/app/lib/hotel-client.ts`). Podłączenie API polega na napisaniu jego drugiej wersji i podmianie w `routes/desk.tsx`. Wygląd się nie zmienia.

Proponowane adresy, do potwierdzenia przez Michała i Jakuba:

| Adres | Co robi | Odpowiedź |
|---|---|---|
| `GET /api/rooms` | Lista zameldowanych gości | Tablica `Room` |
| `POST /api/rooms/{room}/messages` | Wysyła wypowiedź gościa | Kolejne kroki rozmowy, po jednym obiekcie JSON w wierszu |

Kroki rozmowy mają trzy rodzaje:

```json
{"type": "checking", "text": "Sprawdzam magazyn i cennik"}
{"type": "message", "message": {"from": "assistant", "original": "Gerne.", "polish": "Oczywiście."}}
{"type": "event", "event": {"text": "Ręcznik basenowy", "amount": 10}}
```

- `amount` pojawia się tylko wtedy, gdy zmienia się rachunek.
- Pełne typy są w `frontend/app/lib/types.ts`. Pole `requests` w `Room` służy tylko przykładowym prośbom i zniknie po podłączeniu mikrofonu.
- Sposób przesyłania nagrań ustalimy na etapie łączenia.

## Pliki

| Ścieżka w `frontend/app/` | Zawartość |
|---|---|
| `routes/` | Dwie strony: `home.tsx` i `desk.tsx` |
| `components/home/`, `components/desk/` | Sekcje strony głównej i panel |
| `lib/demo-data.ts`, `lib/demo-client.ts` | Przykładowi goście i rozmowy |
| `lib/hotel-client.ts`, `lib/types.ts` | Umowa z backendem |
| `styles/tokens.css` | Kolory, pismo, odstępy, czasy animacji |

Uruchomienie opisuje [README](../README.md).
