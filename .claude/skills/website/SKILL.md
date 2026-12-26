---
name: website
description: Zasady wyglądu, ruchu, wydajności i treści strony Hotel Desk AI. Użyj przed każdą zmianą w frontend/, czyli przy nowych sekcjach, komponentach, stylach, animacjach, tekstach i ekranach ładowania oraz przy przeglądzie wyglądu.
---

# Strona Hotel Desk AI

Strona ma wyglądać jak praca doświadczonego zespołu produktowego: spokojna, precyzyjna i o tym konkretnym produkcie. Jeśli element pasowałby do dowolnego innego startupu, usuń go albo zaprojektuj od nowa.

## Pomysł przewodni

**Lada recepcji.** Po jednej stronie gość mówi w swoim języku, po drugiej recepcja czyta po polsku.

- **Dzwonek** jest jedynym efektownym elementem strony głównej. Naciśnięcie zmienia język nagłówka.
- **Linia lady** rozdziela obie wersje rozmowy i można ją przeciągać.
- Wszystko wokół jest ciche. Nie dodawaj drugiego efektu, który konkurowałby z dzwonkiem.

## Czego nie robimy

| Zakaz | Zamiast tego |
|---|---|
| Strzałki w przyciskach i linkach | Tekst mówi, co się stanie: „Otwórz panel recepcji” |
| Kremowe tło | Biel albo kolory z palety |
| Iskierki, świecące plamy, gradienty dla ozdoby | Płaskie płaszczyzny koloru i zdjęcie produktu |
| Mała etykieta nad nagłówkiem | Sam nagłówek |
| Trzy karty z trzema ikonami | Układ wynikający z treści: rozmowa, lista, tabela |
| Kolorowa linia po lewej stronie bloku | Odstęp, grubość pisma, pełne wypełnienie |
| Migająca zielona kropka i inne kropki statusu | Status zapisany słowami |
| Kropki między słowami („A · B · C”) | Osobne wiersze, kolumny albo zdanie |
| Pojawianie się każdej sekcji przy scrollu | Treść jest na miejscu od razu |
| Ozdobny font szeryfowy | Hanken Grotesk |
| Tekst pisany literka po literce | Cała wypowiedź naraz |
| Ikony przy każdym elemencie, emoji | Słowa. Ikona tylko tam, gdzie słowo się nie mieści |
| Jedno słowo nagłówka w innym kolorze | Jeden kolor nagłówka |
| Karta w karcie, ten sam cień pod wszystkim | Grupowanie odstępem i linią |
| Wymyślone opinie, liczby i logotypy klientów | Prawdziwe scenariusze z README |

## Kolor

Wartości są w `frontend/app/styles/tokens.css`. W komponentach używaj tylko zmiennych.

| Nazwa | Hex | Rola |
|---|---|---|
| Ink Black | `#000814` | Tło otwarcia i stopki, tekst na jasnym |
| Prussian Blue | `#001d3d` | Lada, pasek boczny panelu |
| Oxford Navy | `#003566` | Strona gościa |
| School Bus Yellow | `#ffc300` | Główna akcja, wybór, linia lady |
| Gold | `#ffd60a` | Stan hover żółtych elementów, obrys fokusu na ciemnym |

- Żółty oznacza działanie albo wybór. Na jednym ekranie ma go jeden główny element.
- Żółty tekst na bieli jest nieczytelny. Na żółtym zawsze stoi tekst w Ink Black.
- Szarości są chłodne, wyprowadzone z Ink Black. Kontrast tekstu co najmniej 4,5:1.

## Typografia

- Jedna rodzina: Hanken Grotesk, z własnego serwera, `latin` i `latin-ext`.
- Nagłówki: 600, ciasny odstęp między literami i wierszami. Tekst: 400, do 65 znaków w wierszu.
- Podział wierszy w głównym nagłówku ustalamy ręcznie dla każdego języka.
- Kwoty, godziny i numery pokoi mają `tabular-nums`.
- Tylko zwykła pisownia zdaniowa, bez wersalików.

## Ruch

Najpierw zapytaj, czy ruch coś wyjaśnia: skąd element się wziął, co się zmieniło, czy kliknięcie zadziałało. Jeśli nie, nie animuj.

- Animujemy tylko `transform` i `opacity`. Nigdy `width`, `height`, `top`, `margin`, `filter` ani `box-shadow`.
- Nigdy `transition: all`.
- Naciśnięcie 120 ms, zmiana stanu 200 ms, duży ruch do 520 ms. Wyjątek to zapalenie światła na dzwonku, raz na wejście.
- Krzywe: `--ease-out` dla wejść i reakcji, `--ease-in-out` dla przesunięć. Nie używamy `ease-in`.
- Elementy interaktywne używają `transition`, a nie `@keyframes`, żeby dało się je przerwać w połowie.
- Akcje z klawiatury działają natychmiast.
- Nie przejmujemy scrolla i nie dodajemy bibliotek do płynnego przewijania.
- `prefers-reduced-motion`: bez przesunięć, zostaje krótka zmiana przezroczystości.

## Płynność i ładowanie

Budżet: 60 klatek na sekundę przy scrollu i przeciąganiu, LCP poniżej 1,5 s, CLS poniżej 0,02, JavaScript strony głównej do 130 kB po kompresji.

- Strony są generowane przy buildzie, więc treść widać przed uruchomieniem JavaScriptu.
- Przeciąganie zapisuje `style.transform` w `requestAnimationFrame` i nie zmienia stanu Reacta przy każdym ruchu.
- Obrazy są w AVIF, mają wymiary i wersję na telefon. Najpierw ładuje się lekka wersja przygaszona, potem oświetlona.
- Zdjęcie dzwonka jest nad ladą jednolicie w Ink Black, więc stoi na dolnej krawędzi i nie musi pokrywać całej wysokości. Okna pionowe dostają wersję `tall`, poziome `wide`.
- Kosztowną pracę po kliknięciu (np. dźwięk) uruchamiamy po pierwszej klatce animacji.
- Szkielet ma te same wymiary co gotowy ekran. Buduje go ten sam układ CSS, więc nic nie przeskakuje.
- Stan pusty i błąd zajmują to samo miejsce co treść i mówią, co zrobić dalej.
- Nowa biblioteka wymaga uzasadnienia w pull requeście.

## Treść

- Piszemy po polsku, prosto i konkretnie. Przycisk mówi, co zrobi.
- Prośby gości to pełne zdania, które ktoś mógłby naprawdę powiedzieć.
- Dane przykładowe są opisane jako przykładowe.
- Używamy `…`, cudzysłowów „” i twardej spacji między liczbą a jednostką. Kwoty i daty formatuje `Intl`.
- Każdy tekst w innym języku ma atrybut `lang`.

## Dostępność

- Wszystko działa z klawiatury i ma widoczny fokus.
- Przyciski to `<button>`, nawigacja to `<a>`. Pole dotyku ma co najmniej 44 px.
- Nowe wiadomości w rozmowie są ogłaszane przez `aria-live="polite"`.

## Dane

Komponenty korzystają tylko z `HotelClient` (`frontend/app/lib/hotel-client.ts`). Teraz działa wersja przykładowa. Gdy powstanie API, podmieniamy implementację, a komponenty zostają bez zmian.

`frontend/public/panel.avif` to zrzut prawdziwego panelu (1280 × 900, skala 2×, pokój 204 po prośbie o ręcznik). Po zmianie wyglądu panelu zrób go od nowa.

## Zanim oddasz zmianę

1. `npm run typecheck` i `npm run build` przechodzą.
2. Obejrzyj ekran w szerokościach 390, 768, 1440 i 1920 px.
3. Przejdź go samą klawiaturą i z włączonym ograniczeniem ruchu.
4. Nagraj scroll i przeciąganie w zakładce Performance. Nie ma zadań dłuższych niż 50 ms.
5. Przejrzyj tabelę „Czego nie robimy” wiersz po wierszu.
6. Usuń jeden element, który nic nie wnosi.
