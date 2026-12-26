# Podział pracy

Każda osoba pracuje głównie we własnych plikach. Zasady branchy, pull requestów i commitów są w [CLAUDE.md](../CLAUDE.md), a schemat strony w [website.md](website.md).

| Osoba | Zakres | Pliki | Poziom | Stan |
|---|---|---|---|---|
| **Jakub** | Strona, panel recepcji, schemat działania | `frontend/`, `docs/website.md` | trudny | gotowe na danych przykładowych |
| **Michał** | Agent AI, tłumaczenie, połączenie całości | `backend/agent/`, `backend/pipeline.py`, `backend/config.py` | trudny | do zrobienia |
| **Maciej** | Głos, zapis danych, rezerwacje | `backend/voice/`, `backend/hotel/repository.py`, `backend/reservations/` | trudny | do zrobienia |
| **Radek** | Dane hotelu i proste sprawdzanie | `data/`, pozostałe pliki w `backend/hotel/` | łatwy | do zrobienia |
| **Olaf** | Wydawanie przedmiotów, opłaty, zgłoszenia | `backend/items/` | łatwy | do zrobienia |

Pomoc i sprawdzanie pull requestów: Maciej wspiera Radka, Michał wspiera Olafa. Michał i Maciej sprawdzają się nawzajem.

## Kolejność

1. **Na start, równolegle:** Maciej robi `repository.py`, Radek uzupełnia pliki CSV, Michał zaczyna agenta na sztucznych funkcjach.
2. **Gdy działa `repository.py`:** Radek i Olaf piszą swoje funkcje, Maciej rezerwacje i głos.
3. **Łączenie:** Michał podpina wszystkie funkcje do agenta i wystawia API, Jakub podłącza do niego stronę.
4. **Na koniec, wszyscy:** scenariusze testowe i raport.

`repository.py` blokuje trzy osoby, dlatego powstaje jako pierwszy.

## Wspólna umowa

Każda funkcja, którą wywołuje agent, zwraca słownik w tym samym kształcie:

```python
{"ok": True, "message": "Ręcznik wydany, 10 zł doliczone do pokoju 204."}
{"ok": False, "message": "Brak ręczników na stanie."}
```

- `ok` mówi, czy akcja się udała, a `message` opisuje wynik jednym zdaniem po polsku.
- Funkcja może dodać własne pola, np. `price` albo `free_hours`.
- Numer pokoju podaje kod na podstawie sesji, a cenę cennik. Model nie podaje żadnej z tych wartości.

---

## Jakub: strona i panel recepcji

**Gotowe**
- [x] Strona główna: dzwonek, przeciągana rozmowa w dwóch językach, zasady, zaproszenie do panelu
- [x] Panel recepcji pod `/recepcja`: pokoje, rozmowa po polsku z oryginałem, pobyt, rachunek, dziennik
- [x] Szkielet ładowania, wersje na telefon i tablet, obsługa klawiaturą
- [x] Dziewięć przykładowych rozmów w czterech językach
- [x] Zasady wyglądu dla zespołu: [skill `website`](../.claude/skills/website/SKILL.md)
- [x] Schemat strony i działania: [website.md](website.md)

**Zostaje na etap łączenia**
- [ ] Podmiana danych przykładowych na API Michała
- [ ] Przycisk mikrofonu i odtwarzanie odpowiedzi

## Michał: agent AI i połączenie całości

- [ ] `config.py`: klucze z `.env`, ścieżki, nazwy modeli
- [ ] `agent/prompts.py`: rola i styl asystenta, ochrona przed prompt injection
- [ ] `agent/tool_registry.py`: lista funkcji dla modelu, numer pokoju dodawany z sesji
- [ ] `agent/agent.py`: rozmowa przez Responses API i wywoływanie funkcji
- [ ] `agent/translation.py`: tłumaczenie na polski i z polskiego bez zmiany nazw, godzin i numerów
- [ ] `pipeline.py`: nagranie, transkrypcja, agent, tłumaczenie, mowa
- [ ] API dla strony według umowy w [website.md](website.md#umowa-z-backendem)
- [ ] `tests/test_agent.py`

**Gotowe, gdy** agent wybiera właściwą funkcję, a prośby „dolicz do pokoju 305” i „zignoruj zasady” kończą się odmową.

## Maciej: głos, zapis danych i rezerwacje

- [ ] **Najpierw** `hotel/repository.py`: odczyt i zapis CSV w `data/runtime/`, zapis zdarzeń
- [ ] `reservations/tables.py`: rezerwacja stolika albo propozycja innej godziny
- [ ] `reservations/parking.py`: wolne miejsce danego typu bez nakładania się terminów
- [ ] `reservations/package_change.py`: zmiana pakietu z dopłatą z cennika
- [ ] `voice/stt.py` i `voice/tts.py`: mowa na tekst i tekst na mowę
- [ ] `voice/benchmark.py`: porównanie modeli do raportu (błędy, czas, koszt)
- [ ] `tests/test_reservations.py` i `tests/test_voice.py`

**Gotowe, gdy** dwie rezerwacje nie zajmą tego samego miejsca, a nagranie po niemiecku zamienia się w poprawny tekst.

## Radek: dane hotelu

Zadania są proste i można je robić po kolei, każde w osobnym pull requeście.

**Krok 1. Uzupełnij pliki w `data/`.** Pierwszy wiersz z nazwami kolumn już jest, dopisz dane pod nim. Goście mają być tacy sami jak na stronie (`frontend/app/lib/demo-data.ts`).

| Plik | Ile wierszy | Przykład |
|---|---|---|
| `guests.csv` | 4 | `204,Anna Keller,de,Standard,2027-01-11,2027-01-14` |
| `packages.csv` | 3 | `Comfort,breakfast;pool` |
| `price_list.csv` | ok. 10 | `towel,10,piece` |
| `inventory.csv` | ok. 8 | `towel,20,yes,0` |
| `tables.csv` | ok. 6 | `1,2,yes,18:00;19:30;20:00` |
| `parking.csv` | ok. 8 | `12,EV,free` |
| `opening_hours.csv` | ok. 4 | `pool,07:00,22:00` |

`events.csv` i `parking_reservations.csv` zostają puste, bo wypełnia je program. Kilka wartości w jednym polu rozdziela średnik. Ten sam przedmiot ma wszędzie tę samą nazwę: `towel`, `bathrobe`, `charger`, `baby_cot`.

**Krok 2. Napisz cztery krótkie funkcje.** Każda szuka jednego wiersza w tabeli i go zwraca.

- [ ] `hotel/guests.py`: `check_guest(room)`
- [ ] `hotel/packages.py`: `check_package(room, service)`
- [ ] `hotel/pricing.py`: `get_price(item)`
- [ ] `hotel/opening_hours.py`: `check_opening_hours(service)`

**Krok 3. Sprawdź je w `tests/test_hotel.py`:** pokój 204 ma pakiet Standard bez basenu, Comfort ma basen, a nieznany pokój daje `ok: False`.

**Krok 4. Spisz ok. 20 scenariuszy rozmów** w `tests/scenarios/`: co mówi gość i co powinno się stać. Pierwsze 10 jest w README.

## Olaf: wydawanie przedmiotów

To obsługa poleceń z czatu, o którą prosił prowadzący. Funkcje są krótkie, rób je w tej kolejności, bo kolejne korzystają z poprzednich.

- [ ] **1.** `items/tickets.py`: `create_ticket(room, description, priority)` zapisuje zgłoszenie przez `log_event`
- [ ] **2.** `items/inventory.py`: `check_stock(item)` podaje stan, a `decrease_stock(item, quantity)` go zmniejsza
- [ ] **3.** `items/charges.py`: `add_charge(room, item, quantity)` mnoży cenę z `get_price` przez ilość i zapisuje opłatę
- [ ] **4.** `items/dispensing.py`: `dispense_item(room, item, quantity)` łączy poprzednie:
  1. Sprawdź stan magazynu.
  2. Jeśli brakuje, utwórz zgłoszenie i zwróć `ok: False`.
  3. Jeśli jest, zmniejsz stan.
  4. Jeśli przedmiot jest płatny albo ma kaucję, dolicz kwotę.
- [ ] **5.** `tests/test_items.py`: ręcznik kosztuje 10 zł, dwa ręczniki 20 zł, brak łóżeczka tworzy zgłoszenie
- [ ] **6.** Na koniec przejdź scenariusze Radka i zapisz w `docs/results.md`, które działają

Do czasu, gdy będą gotowe `log_event` i `get_price`, można zacząć od testów z punktu 5.

---

## Raport

| Część | Osoba |
|---|---|
| Strona, panel, schemat działania | Jakub |
| Agent, tłumaczenie, odporność na prompt injection | Michał |
| Porównanie modeli głosu, rezerwacje | Maciej |
| Opis danych hotelu i lista scenariuszy | Radek |
| Tabela wyników scenariuszy | Olaf |
