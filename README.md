# Senuto - Keyword Analytics

## Instalacja i Uruchomienie

```bash
npm install
npm run dev
```

Aplikacja dostępna na `http://localhost:5173`

### Skrypty

- `npm run dev` - dev server
- `npm run build` - build produkcyjny
- `npm run preview` - podgląd builda
- `npm run lint` - linting

## Funkcjonalności

- **Wyszukiwanie** - debounce 300ms, minimum 3 znaki
- **Filtrowanie** - po statusie (all/active/paused) i zakresie wartości (min/max)
- **Sortowanie** - alfabetyczne z obsługą polskich znaków
- **Paginacja** - 20 elementów na stronę z nawigacją

## Możliwe Rozszerzenia

- **Loading state** - spinner podczas ładowania danych
- **Wybór ilości elementów** - możliwość zmiany liczby elementów na stronę (10/20/50/100)
- **Eksport danych** - eksport wyników do CSV/JSON
- **Responsywność** - lepsze wsparcie dla urządzeń mobilnych
- Wszystkie style używają Tailwind CSS z możliwością custom wartości w nawiasach kwadratowych


## Struktura

```
src/
├── api/           # API i mock data
│   └── mockData.ts
├── components/    # Komponenty React
│   ├── Header.tsx
│   ├── KeywordsTable.tsx
│   ├── SearchInput.tsx
│   ├── Filters.tsx
│   ├── TableRow.tsx
│   ├── StatusBadge.tsx
│   ├── Pagination.tsx
│   ├── PaginationInfo.tsx
│   └── index.ts
├── hooks/         # Custom hooks
│   ├── useDebounce.ts
│   ├── useFilteredData.ts
│   └── index.ts
├── pages/         # Strony aplikacji
│   └── App.tsx
├── types/         # TypeScript types
│   └── index.ts
├── utils/         # Funkcje pomocnicze
│   ├── sorting.ts
│   ├── filtering.ts
│   └── index.ts
├── constants/     # Stałe konfiguracyjne
│   └── index.ts
├── index.css      # Globalne style
└── main.tsx       # Punkt wejścia
```


