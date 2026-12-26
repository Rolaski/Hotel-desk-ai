# Hotel Desk AI: zasady projektu

Asystent recepcji hotelowej. Gość mówi w swoim języku, recepcjonista czyta po polsku, a kod w Pythonie sprawdza ceny, pakiety i dostępność. Projekt zaliczeniowy zespołu 5-osobowego. Opis jest w `README.md`, podział pracy w `docs/team.md`, a schemat strony w `docs/website.md`.

## Gdzie co jest

| Ścieżka | Zawartość |
|---|---|
| `backend/` | Python, moduły podzielone między osoby z `docs/team.md` |
| `data/` | Dane startowe w CSV |
| `frontend/` | Strona i panel recepcji: React Router, Vite, TypeScript, CSS Modules |
| `tests/`, `docs/` | Testy i scenariusze, podział pracy, schemat strony, raport |

**Przed każdą zmianą w `frontend/` przeczytaj `.claude/skills/website/SKILL.md`.** Tam są zasady wyglądu, ruchu, wydajności i treści.

## Zasady, których nie łamiemy

- Ceny pochodzą z cennika, a numer pokoju z sesji gościa. Model nie podaje żadnej z tych wartości.
- Pliki CSV czyta i zapisuje tylko `backend/hotel/repository.py`. Zmiany trafiają do `data/runtime/`, nigdy do `data/`.
- Klucze API są tylko w `.env`. Nigdy nie trafiają do repozytorium ani do kodu frontendu.
- Nazwy plików i kod piszemy po angielsku, dokumentację po polsku. README ma sekcje EN i PL, więc każdą zmianę wprowadzamy w obu.

## Praca w zespole

**Branche.** `main` zawsze działa i nie pushujemy do niego bezpośrednio. Każde zadanie ma własny branch z aktualnego `main`, nazwany `typ/krotki-opis`, np. `feat/book-table`, `fix/room-charge`.

**Pull requesty**
1. Jeden pull request dotyczy jednego zadania.
2. Opis mówi, co się zmieniło i jak to sprawdzić. Przy zmianie wyglądu dodaj zrzut z komputera i telefonu.
3. Przed otwarciem przechodzą testy (niżej).
4. Scala się po akceptacji co najmniej jednej osoby.
5. Zmiany w plikach innej osoby uzgodnij z nią wcześniej. O zmianie plików wspólnych (`backend/config.py`, `backend/pipeline.py`, `requirements.txt`, `README.md`, `CLAUDE.md`, `frontend/app/styles/tokens.css`) uprzedź zespół.

**Commity.** Format `typ: krótki opis po angielsku`, np. `feat: add table booking`. Typy: `feat`, `fix`, `test`, `docs`, `data`, `refactor`, `chore`.

## Komendy

```powershell
python -m pytest
```

```powershell
cd frontend; npm install; npm run dev
```

```powershell
cd frontend; npm run typecheck; npm run build
```
