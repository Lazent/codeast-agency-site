import { CONTENT } from "./content";

/**
 * DANE ADMINISTRATORA: jedno miejsce do aktualizacji.
 * Po rejestracji działalności (JDG / spółka) wpisz tu pełne dane firmy
 * (nazwa, NIP, REGON, adres siedziby). Dokumenty poniżej podstawią je automatycznie.
 *
 * UWAGA: to profesjonalnie przygotowane wzory, ale nie zastępują porady prawnika.
 * Przed publikacją poproś o ich weryfikację radcę prawnego / prawnika od RODO.
 */
export const LEGAL = {
  controller: "Codeast", // TODO: po rejestracji działalności: pełna nazwa firmy
  address: CONTENT.footer.address,
  email: CONTENT.footer.email,
  site: "codeast.pl",
  updated: "29 listopada 2026 r.",
  version: "1.0",
  consentKey: "codeast_cookies",
};

export type Block = {
  h: string;
  p?: string[];
  ol?: string[];
  ul?: string[];
  table?: string[][]; // pierwszy wiersz = nagłówek
  resetCookies?: boolean;
};
export type LegalDoc = { slug: string; path: string; title: string; short: string; intro: string; blocks: Block[] };

const L = LEGAL;

/* ═══════════════ POLITYKA PRYWATNOŚCI ═══════════════ */
const privacy: LegalDoc = {
  slug: "prywatnosc",
  path: "/polityka-prywatnosci",
  title: "Polityka prywatności",
  short: "Polityka prywatności",
  intro: `Poniżej wyjaśniamy, jakie dane osobowe zbieramy w serwisie ${L.site}, po co, na jakiej podstawie i jakie prawa Ci przysługują. Dokument spełnia obowiązek informacyjny z art. 13 i 14 RODO.`,
  blocks: [
    {
      h: "1. Administrator danych",
      p: [
        `Administratorem Twoich danych osobowych jest ${L.controller} (dalej: „Administrator”), adres do korespondencji: ${L.address}.`,
        `We wszystkich sprawach dotyczących danych osobowych możesz się z nami skontaktować pod adresem e-mail: ${L.email}.`,
      ],
    },
    {
      h: "2. Cele, podstawy prawne i okres przetwarzania",
      p: ["Dane przetwarzamy wyłącznie w zakresie niezbędnym do poniższych celów."],
      table: [
        ["Cel", "Zakres danych", "Podstawa prawna", "Okres przechowywania"],
        [
          "Odpowiedź na zapytanie z formularza i przygotowanie wstępnej estymacji",
          "imię i nazwisko, firma, e-mail, telefon (opcjonalnie), typ projektu, budżet, termin, treść wiadomości",
          "art. 6 ust. 1 lit. a RODO (zgoda)",
          "do cofnięcia zgody, nie dłużej niż 24 miesiące od ostatniego kontaktu",
        ],
        [
          "Czynności przed zawarciem umowy na Twoje żądanie (np. NDA, wycena, warsztaty)",
          "dane jak wyżej oraz dane z korespondencji",
          "art. 6 ust. 1 lit. b RODO",
          "do zakończenia negocjacji; w razie zawarcia umowy: zgodnie z jej warunkami i przepisami",
        ],
        [
          "Ustalenie, dochodzenie lub obrona roszczeń",
          "dane z korespondencji i dokumentacji współpracy",
          "art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes)",
          "do upływu terminów przedawnienia roszczeń",
        ],
        [
          "Bezpieczeństwo i prawidłowe działanie serwisu",
          "adres IP, data i godzina żądania, typ przeglądarki (logi serwera)",
          "art. 6 ust. 1 lit. f RODO",
          "zgodnie z ustawieniami dostawcy hostingu, zwykle do 90 dni",
        ],
        [
          "Zapamiętanie Twojego wyboru dotyczącego cookies",
          "stan wyboru zapisany w przeglądarce (nie jest wysyłany do nas)",
          "przepisy Prawa komunikacji elektronicznej oraz art. 6 ust. 1 lit. f RODO",
          "do czasu zmiany lub usunięcia przez Ciebie",
        ],
      ],
    },
    {
      h: "3. Dobrowolność podania danych",
      p: [
        "Podanie danych oznaczonych w formularzu gwiazdką jest konieczne, abyśmy mogli odpowiedzieć na zapytanie. Pozostałe dane (np. numer telefonu) są dobrowolne. Brak wymaganych danych uniemożliwia wysłanie formularza.",
      ],
    },
    {
      h: "4. Odbiorcy danych",
      p: ["Dane mogą być powierzane lub udostępniane wyłącznie podmiotom, które są nam niezbędne do prowadzenia serwisu i obsługi zapytań, na podstawie umów powierzenia przetwarzania lub innych podstaw wynikających z RODO:"],
      ul: [
        "dostawcom hostingu i infrastruktury serwisu,",
        "dostawcy usługi wysyłki wiadomości z formularza (EmailJS),",
        "dostawcy poczty elektronicznej i narzędzi do zarządzania korespondencją (np. CRM),",
        "doradcom prawnym i księgowym, o ile jest to konieczne,",
        "organom publicznym, jeśli obowiązek ujawnienia danych wynika z przepisów prawa.",
      ],
    },
    {
      h: "5. Przekazywanie danych poza EOG",
      p: [
        "Niektórzy dostawcy mogą przetwarzać dane poza Europejskim Obszarem Gospodarczym, w szczególności w Stanach Zjednoczonych. W takim przypadku dane przekazujemy wyłącznie na podstawie decyzji Komisji Europejskiej stwierdzającej odpowiedni stopień ochrony (np. EU-US Data Privacy Framework) albo standardowych klauzul umownych wraz z dodatkowymi zabezpieczeniami. Kopię zabezpieczeń możesz uzyskać, pisząc na adres " + L.email + ".",
      ],
    },
    {
      h: "6. Twoje prawa",
      p: ["W związku z przetwarzaniem danych przysługuje Ci prawo do:"],
      ul: [
        "dostępu do swoich danych i uzyskania ich kopii (art. 15 RODO),",
        "sprostowania danych (art. 16),",
        "usunięcia danych, czyli „prawo do bycia zapomnianym” (art. 17),",
        "ograniczenia przetwarzania (art. 18),",
        "przenoszenia danych (art. 20),",
        "sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie (art. 21),",
        "cofnięcia zgody w dowolnym momencie, bez wpływu na zgodność z prawem przetwarzania dokonanego przed jej cofnięciem.",
      ],
    },
    {
      h: "7. Skarga do organu nadzorczego",
      p: [
        "Jeśli uważasz, że przetwarzamy dane niezgodnie z prawem, masz prawo wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa, uodo.gov.pl).",
      ],
    },
    {
      h: "8. Profilowanie i zautomatyzowane decyzje",
      p: ["Nie podejmujemy wobec Ciebie decyzji w sposób wyłącznie zautomatyzowany i nie stosujemy profilowania w rozumieniu art. 22 RODO."],
    },
    {
      h: "9. Pliki cookies i podobne technologie",
      p: ["Zasady korzystania z plików cookies oraz pamięci przeglądarki opisujemy w osobnej Polityce cookies, dostępnej pod adresem /cookies."],
    },
    {
      h: "10. Bezpieczeństwo danych",
      p: [
        "Stosujemy środki techniczne i organizacyjne adekwatne do ryzyka: szyfrowane połączenie (TLS), ograniczenie dostępu do danych do osób upoważnionych, zobowiązania do zachowania poufności oraz regularne aktualizacje oprogramowania. Na życzenie podpisujemy umowę o poufności (NDA) przed otrzymaniem szczegółów projektu.",
      ],
    },
    {
      h: "11. Linki do innych stron",
      p: ["Serwis może zawierać odnośniki do stron zewnętrznych. Nie odpowiadamy za ich politykę prywatności i zachęcamy do zapoznania się z nią przed podaniem danych."],
    },
    {
      h: "12. Zmiany polityki",
      p: [`Polityka może być aktualizowana, np. w związku ze zmianą przepisów lub funkcjonalności serwisu. Aktualna wersja jest zawsze dostępna pod adresem ${L.site}${"/polityka-prywatnosci"}. Data ostatniej aktualizacji: ${L.updated}`],
    },
  ],
};

/* ═══════════════ POLITYKA COOKIES ═══════════════ */
const cookies: LegalDoc = {
  slug: "cookies",
  path: "/cookies",
  title: "Polityka cookies",
  short: "Polityka cookies",
  intro: "Wyjaśniamy, jakich plików cookies i pamięci przeglądarki używamy, do czego służą oraz jak możesz zarządzać swoją zgodą.",
  blocks: [
    {
      h: "1. Czym są cookies",
      p: [
        "Cookies to małe pliki tekstowe zapisywane na Twoim urządzeniu podczas korzystania ze strony. Podobną funkcję pełnią inne mechanizmy przeglądarki, np. localStorage. W tym dokumencie określamy je wspólnie „plikami cookies”.",
      ],
    },
    {
      h: "2. Z czego korzystamy",
      p: ["Aktualnie serwis wykorzystuje wyłącznie niezbędną pamięć techniczną:"],
      table: [
        ["Nazwa", "Rodzaj", "Cel", "Czas przechowywania", "Kategoria"],
        ["codeast_cookies", "localStorage (nasz serwis)", "zapamiętanie Twojego wyboru ustawień prywatności", "do zmiany lub usunięcia przez Ciebie", "niezbędny"],
        ["codeast_last_send", "localStorage (nasz serwis)", "ochrona formularza przed wielokrotnym wysłaniem (limit 1 wiadomości na minutę)", "do usunięcia przez Ciebie", "niezbędny"],
      ],
    },
    {
      h: "3. Cookies analityczne i marketingowe",
      p: [
        "Obecnie nie stosujemy cookies analitycznych ani marketingowych. Jeżeli w przyszłości wdrożymy takie narzędzia, uruchomimy je wyłącznie po uzyskaniu Twojej zgody, a tabelę powyżej uzupełnimy o ich nazwy, dostawców i okresy przechowywania.",
      ],
    },
    {
      h: "4. Podstawa prawna",
      p: [
        "Niezbędna pamięć techniczna nie wymaga zgody, ponieważ jest konieczna do świadczenia usługi, o którą prosisz, oraz do zapamiętania Twoich ustawień (przepisy Prawa komunikacji elektronicznej). Wszelkie inne cookies będziemy stosować wyłącznie za Twoją zgodą (art. 6 ust. 1 lit. a RODO).",
      ],
    },
    {
      h: "5. Zarządzanie zgodą",
      p: [
        "Wybór „Tylko niezbędne” lub „Akceptuję wszystkie” możesz zmienić w dowolnym momencie. Kliknij przycisk poniżej lub link „Ustawienia cookies” w stopce serwisu, a baner wyboru pojawi się ponownie.",
      ],
      resetCookies: true,
    },
    {
      h: "6. Ustawienia przeglądarki",
      p: [
        "Możesz też zablokować lub usunąć cookies i dane witryn w ustawieniach swojej przeglądarki (Chrome, Firefox, Safari, Edge). Pamiętaj, że wyłączenie niezbędnej pamięci może sprawić, że baner prywatności będzie pojawiał się przy każdej wizycie.",
      ],
    },
    {
      h: "7. Kontakt i zmiany",
      p: [`Pytania dotyczące cookies kieruj na adres ${L.email}. Dokument może być aktualizowany. Data ostatniej zmiany: ${L.updated}`],
    },
  ],
};

/* ═══════════════ REGULAMIN ═══════════════ */
const terms: LegalDoc = {
  slug: "regulamin",
  path: "/regulamin",
  title: "Regulamin serwisu",
  short: "Regulamin",
  intro: `Regulamin określa zasady korzystania z serwisu internetowego ${L.site} oraz świadczenia usług drogą elektroniczną, zgodnie z ustawą z dnia 18 lipca 2002 r. o świadczeniu usług drogą elektroniczną.`,
  blocks: [
    {
      h: "§ 1. Postanowienia ogólne",
      ol: [
        `Serwis ${L.site} (dalej: „Serwis”) prowadzi ${L.controller} (dalej: „Usługodawca”), adres: ${L.address}, e-mail: ${L.email}.`,
        "Użytkownikiem jest każda osoba korzystająca z Serwisu. Serwis jest skierowany przede wszystkim do podmiotów prowadzących działalność gospodarczą.",
        "Korzystanie z Serwisu oznacza akceptację niniejszego Regulaminu.",
        "Regulamin jest udostępniony nieodpłatnie w Serwisie, w formie umożliwiającej jego pobranie, utrwalenie i wydrukowanie.",
      ],
    },
    {
      h: "§ 2. Usługi świadczone drogą elektroniczną",
      ol: [
        "Usługodawca umożliwia nieodpłatnie: (a) przeglądanie treści Serwisu, (b) wysłanie zapytania za pomocą formularza kontaktowego.",
        "Usługa formularza kontaktowego ma charakter jednorazowy i kończy się z chwilą wysłania wiadomości albo zaprzestania jej wypełniania.",
        "Usługi informatyczne Usługodawcy (projektowanie i wytwarzanie oprogramowania, wdrożenia AI, doradztwo) są świadczone wyłącznie na podstawie odrębnych umów. Niniejszy Regulamin ich nie reguluje.",
      ],
    },
    {
      h: "§ 3. Wymagania techniczne",
      ol: [
        "Do korzystania z Serwisu niezbędne są: urządzenie z dostępem do internetu, aktualna wersja popularnej przeglądarki internetowej oraz włączona obsługa JavaScript.",
        "Do wysłania formularza niezbędny jest aktywny adres e-mail.",
      ],
    },
    {
      h: "§ 4. Zasady korzystania z Serwisu",
      ol: [
        "Użytkownik zobowiązuje się korzystać z Serwisu zgodnie z prawem, dobrymi obyczajami i Regulaminem.",
        "Zabronione jest w szczególności: dostarczanie treści bezprawnych lub wprowadzających w błąd, wysyłanie niezamówionych informacji handlowych (spam), podawanie danych osób trzecich bez ich zgody oraz podejmowanie prób zakłócenia działania lub obejścia zabezpieczeń Serwisu (w tym testów bezpieczeństwa bez pisemnej zgody Usługodawcy).",
        "Użytkownik powinien podawać dane prawdziwe i aktualne.",
      ],
    },
    {
      h: "§ 5. Charakter treści Serwisu",
      ol: [
        "Treści Serwisu mają charakter informacyjny i nie stanowią oferty w rozumieniu art. 66 Kodeksu cywilnego.",
        "Wstępna estymacja widełkowa przesłana w odpowiedzi na zapytanie jest niewiążąca. Wiążąca wycena powstaje po warsztatach technicznych (Discovery) i wymaga odrębnej oferty lub umowy.",
        "Przykłady wdrożeń, schematy architektury i wskaźniki prezentowane w Serwisie mają charakter poglądowy.",
      ],
    },
    {
      h: "§ 6. Poufność informacji",
      ol: [
        "Przed przekazaniem informacji stanowiących tajemnicę przedsiębiorstwa Użytkownik może zażądać podpisania umowy o poufności (NDA), zaznaczając odpowiednią opcję w formularzu lub pisząc na adres " + L.email + ".",
        "Prosimy, aby w formularzu nie przekazywać haseł, danych uwierzytelniających ani danych szczególnych kategorii.",
      ],
    },
    {
      h: "§ 7. Prawa autorskie",
      ol: [
        "Treści, grafiki, układ, nazwa i znaki towarowe Serwisu podlegają ochronie prawnej i należą do Usługodawcy lub podmiotów, które udzieliły mu licencji.",
        "Kopiowanie, rozpowszechnianie lub przetwarzanie treści Serwisu bez pisemnej zgody Usługodawcy jest zabronione, z wyjątkiem dozwolonego użytku wynikającego z przepisów prawa.",
      ],
    },
    {
      h: "§ 8. Odpowiedzialność",
      ol: [
        "Usługodawca dokłada starań, aby Serwis działał prawidłowo i zawierał aktualne informacje, lecz nie gwarantuje jego nieprzerwanej dostępności.",
        "Usługodawca nie ponosi odpowiedzialności za przerwy w działaniu Serwisu spowodowane przyczynami niezależnymi (awarie infrastruktury, działania osób trzecich, siła wyższa) ani za treści serwisów zewnętrznych, do których Serwis odsyła.",
      ],
    },
    {
      h: "§ 9. Reklamacje",
      ol: [
        `Reklamacje dotyczące działania Serwisu można zgłaszać na adres ${L.email}.`,
        "Zgłoszenie powinno zawierać dane kontaktowe zgłaszającego oraz opis problemu.",
        "Usługodawca rozpatruje reklamacje w terminie 14 dni od otrzymania zgłoszenia i informuje zgłaszającego o rozstrzygnięciu drogą elektroniczną.",
      ],
    },
    {
      h: "§ 10. Ochrona danych osobowych",
      ol: [
        "Zasady przetwarzania danych osobowych określa Polityka prywatności (/polityka-prywatnosci).",
        "Zasady korzystania z plików cookies określa Polityka cookies (/cookies).",
      ],
    },
    {
      h: "§ 11. Postanowienia końcowe",
      ol: [
        "Usługodawca może zmienić Regulamin z ważnych przyczyn, w szczególności w związku ze zmianą przepisów lub zakresu Serwisu. Zmiany wchodzą w życie z dniem opublikowania w Serwisie.",
        "W sprawach nieuregulowanych zastosowanie mają przepisy prawa polskiego.",
        `Regulamin obowiązuje od ${L.updated}`,
      ],
    },
  ],
};

export const DOCS: LegalDoc[] = [privacy, terms, cookies];
export const DOC_BY_PATH: Record<string, LegalDoc> = Object.fromEntries(DOCS.map((d) => [d.path, d]));