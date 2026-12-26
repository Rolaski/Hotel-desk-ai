"""Odczyt i zapis plików CSV (Maciej).

To jedyne miejsce w projekcie, które korzysta bezpośrednio z plików CSV.

Planowane funkcje:
- reset_runtime_data(): kopiuje dane startowe z data/ do data/runtime/,
- read_table(name): wczytuje tabelę z data/runtime/,
- write_table(name, table): zapisuje tabelę w data/runtime/,
- log_event(...): dopisuje zdarzenie do events.csv.
"""
