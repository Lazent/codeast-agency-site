/**
 * CODEAST: treść serwisu (PL)
 *
 * UWAGA: pola oznaczone [PLACEHOLDER] / "TODO" wymagają podmiany na prawdziwe dane
 * (liczby, nazwy klientów, certyfikaty). Nie publikuj ich w obecnej formie, bo
 * niepotwierdzone deklaracje w B2B działają na niekorzyść marki i mogą naruszać
 * przepisy o nieuczciwych praktykach rynkowych.
 */

export const CONTENT = {
  brand: "CODEAST",

  nav: [
    { label: "Kompetencje", href: "#kompetencje" },
    { label: "Dlaczego agencja", href: "#porownanie" },
    { label: "Metodologia", href: "#proces" },
    { label: "Bezpieczeństwo", href: "#bezpieczenstwo" },
    { label: "Case studies", href: "#case-studies" },
    { label: "FAQ", href: "#faq" },
  ],

  /* Duże nagłówki sekcji (title = mała etykieta, heading = teza) */
  headings: {
    trustedBy: "Budujemy dla organizacji, w których awaria kosztuje.",
    services: "Cztery dyscypliny inżynierii. Jeden odpowiedzialny zespół.",
    comparison: "Własny zespół czy agencja? To zależy od tego, co budujesz.",
    process: "Trzy fazy, jasne artefakty i zero niespodzianek.",
    security: "Bezpieczeństwo jest w architekturze, a nie w aneksie do umowy.",
    caseStudies: "Wyzwanie, decyzja, mierzalny wynik.",
    engagement: "Model współpracy dopasowany do etapu Twojego produktu.",
    techStack: "Sprawdzone technologie, dobrane pod problem.",
    faq: "Pytania, które zadają nam CTO i zarządy.",
    form: "Porozmawiajmy o Twoim projekcie.",
  },

  /* ───────────── 1. HERO ───────────── */
  hero: {
    badge: "Digital Engineering Agency",
    headline: "Inżynieria systemów, które skalują się razem z Twoim biznesem.",
    slogan:
      "Projektujemy i budujemy skalowalne systemy cyfrowe, platformy SaaS, aplikacje mobilne oraz autonomiczne rozwiązania AI, które usuwają wąskie gardła w Twojej organizacji.",
    subline:
      "Od architektury i modelu danych, przez CI/CD i obserwowalność, po wdrożenie i rozwój produkcyjny. Jeden zespół odpowiada za cały cykl życia systemu.",
    cta: {
      label: "Rozpocznij projekt",
      href: "#kontakt",
      micro: "Wstępna estymacja widełkowa w 24 godziny. Bezpłatnie i pod NDA.",
    },
    secondaryCta: { label: "Zobacz kompetencje", href: "#kompetencje" },
    // Krótkie "metryki techniczne" pod nagłówkiem. Uzupełnij prawdziwymi danymi.
    highlights: [
      { value: "24 h", label: "do wstępnej estymacji widełkowej" },
      { value: "48 h", label: "od podpisania umowy do startu prac" },
      { value: "100%", label: "praw autorskich po opłaceniu faktur" },
      { value: "On-prem", label: "lub chmura. Ty decydujesz, gdzie są dane" },
    ],
  },

  /* ───────────── 2. SOCIAL PROOF ───────────── */
  trustedBy: {
    title: "ZAUFALI NAM KLIENCI GLOBALNI",
    subtitle:
      "Dostarczamy systemy dla organizacji, w których awaria, opóźnienie lub wyciek danych mają realny koszt biznesowy.",
    // TODO: używaj wyłącznie nazw klientów, którzy wyrazili zgodę na publikację.
    companies: ["NexusPay (UK)", "VeloLogistics (DE)", "AltHealth (SE)", "NovaTech (USA)"],
    sectors: ["FinTech & Payments", "Logistyka & Supply Chain", "HealthTech", "Platformy B2B / SaaS"],
    disclaimer: "Nazwy klientów publikowane za ich zgodą. Część projektów objęta jest NDA.",
  },

  /* ───────────── 3. USŁUGI ───────────── */
  services: {
    title: "NASZE KOMPETENCJE",
    intro:
      "Cztery filary inżynierii, które wzajemnie się uzupełniają. Aplikacja bez solidnej architektury nie przetrwa wzrostu, a AI bez dobrze zaprojektowanych danych nie przyniesie wartości. Dlatego pracujemy na styku wszystkich czterech obszarów.",
    items: [
      {
        id: "01",
        name: "Systemy Webowe & SaaS",
        tagline: "Platformy, które obsługują miliony zapytań, a nie tylko demo dla inwestora.",
        desc: "Tworzymy dedykowane portale, panele B2B i rozwiązania chmurowe zdolne obsłużyć miliony zapytań.",
        paragraphs: [
          "Projektujemy systemy webowe od pierwszego dnia z myślą o skalowaniu, bezpieczeństwie i rozwoju. W zależności od etapu produktu wybieramy między modularnym monolitem (szybszy start, niższy koszt utrzymania) a architekturą mikroserwisową opartą o komunikację asynchroniczną (kolejki, event streaming), CQRS i Event Sourcing tam, gdzie domena tego wymaga. Nie wprowadzamy złożoności, której Twój biznes jeszcze nie potrzebuje.",
          "Po stronie frontendu pracujemy w React i TypeScript, z naciskiem na wydajność (Core Web Vitals), dostępność (WCAG 2.2) i spójny design system. Backend budujemy w ASP.NET Core (C#), z Entity Framework Core i PostgreSQL jako domyślnym fundamentem danych, a tam, gdzie potrzeba, uzupełniamy go o Redis, Elasticsearch/OpenSearch czy kolejki komunikatów. API projektujemy kontraktowo (OpenAPI), z wersjonowaniem i pełną dokumentacją.",
          "W produktach SaaS rozwiązujemy problemy, które ujawniają się dopiero przy skali: multi-tenancy (izolacja danych klientów na poziomie schematu lub wiersza), rozliczenia subskrypcyjne i metered billing, RBAC/ABAC, audyt zdarzeń, SSO (SAML, OIDC) oraz integracje z CRM, ERP i systemami płatności. Całość dostarczamy z obserwowalnością (logi, metryki, distributed tracing), aby awarię było widać, zanim zobaczy ją klient.",
        ],
        capabilities: [
          "Portale i panele B2B, platformy multi-tenant",
          "Integracje: CRM, ERP, płatności, systemy zewnętrzne (REST, gRPC, webhooki)",
          "Modernizacja legacy: strangler pattern, migracja bez przestoju",
          "Wydajność: caching, optymalizacja zapytań, testy obciążeniowe",
        ],
        stack: ["React", "TypeScript", "ASP.NET Core", "EF Core", "PostgreSQL", "Redis", "OpenAPI"],
      },
      {
        id: "02",
        name: "Aplikacje Mobilne",
        tagline: "Natywna jakość, jeden przemyślany proces dostarczania.",
        desc: "Natywne i wieloplatformowe aplikacje (iOS & Android) zaprojektowane z naciskiem na wybitny UX/UI.",
        paragraphs: [
          "Dobór technologii mobilnej to decyzja biznesowa, nie religijna. Rekomendujemy rozwiązanie na podstawie wymagań produktu: aplikacje natywne (Swift/Kotlin) tam, gdzie liczy się dostęp do zaawansowanych API urządzenia, wydajność graficzna lub tryb offline, oraz podejście wieloplatformowe (React Native, Flutter), gdy priorytetem jest szybkość wejścia na rynek i wspólna baza kodu dla iOS i Androida. Każdą rekomendację uzasadniamy w dokumencie decyzji architektonicznej (ADR).",
          "Aplikacje projektujemy w podejściu offline-first, z synchronizacją danych odporną na utratę połączenia, bezpiecznym przechowywaniem sekretów (Keychain / Keystore), uwierzytelnianiem biometrycznym oraz certificate pinningiem. Integrujemy powiadomienia push, geolokalizację, płatności mobilne, skanowanie dokumentów i komunikację z urządzeniami IoT.",
          "Cykl wydawniczy automatyzujemy end-to-end: pipeline CI/CD buduje, testuje i podpisuje aplikację, a dystrybucja do testerów (TestFlight, Firebase App Distribution) odbywa się po każdym sprincie. Przeprowadzamy też proces publikacji w App Store i Google Play, w tym zgodność z wytycznymi platform oraz prywatnością danych.",
        ],
        capabilities: [
          "Aplikacje natywne iOS/Android oraz React Native / Flutter",
          "Offline-first, synchronizacja danych, tryb pracy w terenie",
          "Biometria, bezpieczne przechowywanie danych, MDM",
          "Analityka produktowa, crash reporting, A/B testy",
        ],
        stack: ["Swift", "Kotlin", "React Native", "Flutter", "Firebase", "Fastlane"],
      },
      {
        id: "03",
        name: "AI & Machine Learning",
        tagline: "Sztuczna inteligencja wdrożona w Twojej infrastrukturze, na Twoich danych, pod Twoją kontrolą.",
        desc: "Wdrażamy lokalne modele LLM, automatyzujemy procesy i tworzymy agentów analitycznych RAG.",
        paragraphs: [
          "Dla wielu organizacji wysyłanie danych firmowych do zewnętrznych API jest nie do zaakceptowania. Dlatego specjalizujemy się we wdrożeniach on-premise i w prywatnej chmurze: uruchamiamy modele open-weight (np. rodziny Llama, Mistral, Qwen) na infrastrukturze klienta, z optymalizacją inferencji (kwantyzacja, batching, vLLM) oraz pełną izolacją danych zgodną z RODO. Dane nie opuszczają Twojego środowiska.",
          "Systemy RAG (Retrieval-Augmented Generation) budujemy jako kompletny pipeline inżynierski: ingestia i czyszczenie dokumentów, inteligentny chunking, embeddingi, baza wektorowa (pgvector, Qdrant), hybrydowe wyszukiwanie (semantyczne + leksykalne), reranking oraz cytowanie źródeł w odpowiedziach. Uzupełniamy to o warstwę ewaluacji (zestawy testowe, metryki trafności i halucynacji) oraz guardrails ograniczające ryzyko niepożądanych odpowiedzi.",
          "Tworzymy także agentów, czyli autonomiczne przepływy pracy, które łączą LLM z narzędziami: odpytują bazy danych, wywołują API, przygotowują raporty i eskalują do człowieka w sytuacjach niepewności (human-in-the-loop). Poza generatywną AI realizujemy klasyczne modele ML: predykcję popytu, wykrywanie anomalii, scoring, klasyfikację dokumentów i OCR. Każde wdrożenie zawiera MLOps: wersjonowanie modeli, monitoring dryfu i kontrolowane aktualizacje.",
        ],
        capabilities: [
          "Lokalne LLM (on-premise / private cloud), fine-tuning i LoRA",
          "RAG, wyszukiwanie semantyczne, asystenci wiedzy firmowej",
          "Agenci AI i automatyzacja procesów z human-in-the-loop",
          "Predykcja, wykrywanie anomalii, przetwarzanie dokumentów (IDP/OCR)",
        ],
        stack: ["Python", "PyTorch", "vLLM", "pgvector", "Qdrant", "LangGraph", "MLflow"],
      },
      {
        id: "04",
        name: "Architektura & Cloud",
        tagline: "Fundament, który wytrzymuje wzrost, audyt i awarię.",
        desc: "Projektujemy bezpieczne bazy danych, migrujemy systemy do AWS/Azure i wdrażamy potoki CI/CD.",
        paragraphs: [
          "Zaczynamy od modelu domeny i danych. Projektujemy schematy relacyjne i strategie partycjonowania, indeksowania i replikacji, a także politykę backupów z regularnie testowanym odtwarzaniem (RPO/RTO uzgadniane z biznesem). Prowadzimy przeglądy architektury istniejących systemów (architecture review), identyfikujemy dług techniczny i przygotowujemy mapę drogową modernizacji z wycenionym ryzykiem.",
          "Migracje do chmury (AWS, Azure) realizujemy etapowo, w podejściu lift-and-shift, replatforming lub refactoring, zależnie od opłacalności. Infrastrukturę definiujemy jako kod (Terraform/Bicep), pracujemy na kontenerach (Docker) i orkiestracji (Kubernetes), a koszty kontrolujemy praktykami FinOps. Tam, gdzie regulacje lub polityka firmy tego wymagają, projektujemy architektury hybrydowe i on-premise.",
          "Potoki CI/CD są standardem w każdym projekcie: automatyczne build, testy jednostkowe i integracyjne, skan zależności i obrazów (SAST/DAST), wdrożenia typu blue-green lub canary oraz szybki rollback. Całość uzupełnia obserwowalność (OpenTelemetry, Prometheus, Grafana), alerting i runbooki, dzięki czemu zespół operacyjny reaguje na podstawie danych, a nie intuicji.",
        ],
        capabilities: [
          "Architecture review, audyt techniczny i roadmapa modernizacji",
          "Migracje do AWS/Azure, Infrastructure as Code, Kubernetes",
          "CI/CD, strategie wdrożeń, DevSecOps",
          "Observability, SLO/SLA, disaster recovery",
        ],
        stack: ["AWS", "Azure", "Terraform", "Docker", "Kubernetes", "GitHub Actions", "OpenTelemetry"],
      },
    ],
  },

  /* ───────────── 4. PORÓWNANIE ───────────── */
  comparison: {
    title: "AGENCJA VS WŁASNY ZESPÓŁ",
    intro:
      "Własny dział IT ma sens, gdy technologia jest rdzeniem Twojej przewagi konkurencyjnej i masz stały strumień pracy. W pozostałych przypadkach agencja daje szybszy start, niższe ryzyko i elastyczność kosztową.",
    labels: { us: "CODEAST", them: "WŁASNY ZESPÓŁ IN-HOUSE" },
    items: [
      {
        title: "Koszty utrzymania",
        us: "Rozliczenie za efekt i realny czas pracy. Płacisz za dostarczoną wartość, a nie za czas bez zadań.",
        them: "Wysokie koszty stałe: wynagrodzenia, ZUS, urlopy, sprzęt, licencje, biuro i rekrutacja.",
      },
      {
        title: "Czas do startu",
        us: "Zaczynamy projekt w 48 godzin od podpisania umowy. Zespół jest gotowy i zgrany.",
        them: "Miesiące na rekrutację, onboarding i budowę wspólnych standardów pracy.",
      },
      {
        title: "Zakres skilli",
        us: "Dostęp do całego zespołu: Dev, AI/ML, DevOps, QA, UX i architekt. Angażowani zgodnie z potrzebą projektu.",
        them: "Ograniczone do zatrudnionych ról. Brakującą kompetencję trzeba kupić lub zbudować od zera.",
      },
      {
        title: "Zarządzanie",
        us: "Bierzemy na siebie PM, planowanie sprintów i odpowiedzialność za dostawę.",
        them: "Wymaga Twojego zaangażowania i mikrozarządzania lub zatrudnienia kadry kierowniczej.",
      },
      {
        title: "Skalowanie zespołu",
        us: "Zwiększamy lub zmniejszamy moc przerobową w ciągu dni, bez zwolnień i procesów rekrutacyjnych.",
        them: "Skalowanie w górę trwa miesiące, a w dół jest kosztowne i trudne organizacyjnie.",
      },
      {
        title: "Ryzyko kadrowe",
        us: "Wiedza jest w zespole i dokumentacji, a nie w głowie jednej osoby. Zastępowalność wpisana w proces.",
        them: "Odejście kluczowego inżyniera może zatrzymać projekt (bus factor).",
      },
      {
        title: "Doświadczenie",
        us: "Wnosimy sprawdzone wzorce z wielu wdrożeń i branż, unikając kosztownych błędów architektonicznych.",
        them: "Wiedza ograniczona do doświadczeń jednej organizacji.",
      },
    ],
    hybridNote:
      "Model hybrydowy: wielu klientów łączy własny zespół produktowy z naszym wsparciem inżynieryjnym (staff augmentation, zespół dedykowany), a po stabilizacji produktu przejmuje go w pełni, z dokumentacją i transferem wiedzy.",
  },

  /* ───────────── 5. PROCES ───────────── */
  process: {
    title: "METODOLOGIA WDROŻENIA",
    intro:
      "Przejrzysty, powtarzalny proces z jasnymi artefaktami na każdym etapie. Wiesz, co dostajesz, kiedy i na jakiej podstawie podejmujemy decyzje.",
    steps: [
      {
        num: "01",
        name: "Discovery",
        duration: "1-3 tygodnie",
        desc: "Mapujemy procesy i projektujemy architekturę bazy.",
        details:
          "Warsztaty z interesariuszami, analiza procesów biznesowych i istniejących systemów, definicja zakresu MVP oraz kryteriów sukcesu. Projektujemy architekturę docelową, model danych i plan integracji, a ryzyka techniczne weryfikujemy prototypami (proof of concept).",
        deliverables: [
          "Specyfikacja funkcjonalna i backlog z priorytetami",
          "Architektura systemu (C4) i model danych (ERD)",
          "Decyzje architektoniczne (ADR) i rejestr ryzyk",
          "Prototyp UX/UI i dokładna wycena z harmonogramem",
        ],
        yourRole: "Udział decydentów w warsztatach i dostęp do wiedzy domenowej.",
      },
      {
        num: "02",
        name: "Development",
        duration: "Sprinty 2-tygodniowe",
        desc: "Programujemy w sprintach, dając Ci dostęp do testów.",
        details:
          "Pracujemy iteracyjnie. Po każdym sprincie otrzymujesz działający przyrost produktu na środowisku testowym. Kod przechodzi code review i automatyczne testy w pipeline CI, a postęp śledzisz w transparentnym backlogu. Zmiany zakresu obsługujemy kontrolowanym procesem, bez niespodzianek w budżecie.",
        deliverables: [
          "Demo i działająca wersja na środowisku staging po każdym sprincie",
          "Pokrycie testami jednostkowymi i integracyjnymi",
          "Raport postępu, burn-down i aktualizacja ryzyk",
          "Dokumentacja techniczna rozwijana równolegle z kodem",
        ],
        yourRole: "Udział w przeglądach sprintów i priorytetyzacja backlogu.",
      },
      {
        num: "03",
        name: "Wdrożenie",
        duration: "1-2 tygodnie + wsparcie",
        desc: "Rygorystyczne testy QA i płynny deploy na produkcję.",
        details:
          "Testy regresyjne, wydajnościowe i bezpieczeństwa (w tym skan podatności), następnie wdrożenie z użyciem strategii minimalizujących przestój (blue-green / canary) wraz z planem rollbacku. Po starcie monitorujemy system, a zespół klienta otrzymuje szkolenie i dokumentację.",
        deliverables: [
          "Raport z testów QA, wydajności i bezpieczeństwa",
          "Wdrożenie produkcyjne z monitoringiem i alertami",
          "Runbooki operacyjne i transfer wiedzy",
          "Okres gwarancyjny i opcjonalny SLA",
        ],
        yourRole: "Akceptacja UAT i decyzja o terminie uruchomienia.",
      },
    ],
    afterLaunch: {
      title: "Po wdrożeniu: rozwój i utrzymanie",
      desc: "Oferujemy utrzymanie i rozwój systemu w ramach umowy SLA: monitoring 24/7 (opcjonalnie), aktualizacje bezpieczeństwa, optymalizację kosztów chmury oraz zespół, który rozwija produkt w kolejnych iteracjach.",
    },
  },

  /* ───────────── 6. NOWE: BEZPIECZEŃSTWO ───────────── */
  security: {
    title: "NASZE STANDARDY BEZPIECZEŃSTWA",
    intro:
      "Bezpieczeństwo nie jest dodatkiem na końcu projektu. Wbudowujemy je w architekturę, kod i proces dostarczania (Secure SDLC).",
    items: [
      {
        name: "RODO & suwerenność danych",
        desc: "Projektujemy systemy zgodnie z zasadami privacy by design i privacy by default. Podpisujemy umowy powierzenia przetwarzania danych (DPA), wspieramy prowadzenie rejestru czynności przetwarzania i oceny skutków (DPIA). Dane mogą pozostać w UE lub wyłącznie w Twojej infrastrukturze.",
      },
      {
        name: "On-premise & private cloud",
        desc: "Wdrażamy rozwiązania w środowiskach izolowanych (air-gapped), w prywatnej chmurze lub w modelu hybrydowym, szczególnie dla sektorów regulowanych i organizacji z wysokimi wymaganiami poufności.",
      },
      {
        name: "Szyfrowanie & zarządzanie sekretami",
        desc: "Szyfrowanie danych w spoczynku i w tranzycie (TLS 1.2+), zarządzanie kluczami i sekretami w dedykowanych vaultach (np. Azure Key Vault, AWS KMS, HashiCorp Vault). Zero sekretów w repozytoriach.",
      },
      {
        name: "Kontrola dostępu & audyt",
        desc: "Zasada najmniejszych uprawnień, RBAC/ABAC, uwierzytelnianie wieloskładnikowe i SSO. Pełny audit log kluczowych operacji i śledzalność zmian.",
      },
      {
        name: "Secure SDLC & DevSecOps",
        desc: "Praktyki zgodne z OWASP ASVS i Top 10: threat modeling, code review, SAST/DAST, skanowanie zależności i obrazów kontenerów w pipeline CI/CD oraz regularne testy penetracyjne wykonywane przez niezależnych specjalistów.",
      },
      {
        name: "Ciągłość działania",
        desc: "Automatyczne backupy, regularnie testowane odtwarzanie, redundancja i plany disaster recovery z ustalonymi celami RPO/RTO.",
      },
    ],
    // TODO: dodaj tylko certyfikaty, które faktycznie posiadasz (np. ISO 27001).
    badges: ["RODO / GDPR", "OWASP ASVS", "NDA przed rozmową", "Umowa DPA"],
    note: "Szczegółową politykę bezpieczeństwa i kwestionariusz dla działów compliance udostępniamy na życzenie.",
  },

  /* ───────────── 7. NOWE: CASE STUDIES (SZABLONY) ───────────── */
  caseStudies: {
    title: "STUDIA PRZYPADKÓW",
    intro: "Wybrane wdrożenia. Konkretne wyzwania, decyzje architektoniczne i mierzalne rezultaty.",
    // UWAGA: klienci i wyniki poniżej są PRZYKŁADOWE. Przed publikacją zastąp je prawdziwymi projektami i liczbami (za zgodą klientów).
    items: [
      {
        client: "NexusPay (UK)",
        industry: "FinTech",
        title: "Platforma rozliczeń B2B w architekturze event-driven",
        challenge:
          "Monolityczny system nie nadążał za wzrostem wolumenu transakcji, a każde wdrożenie wymagało okna serwisowego.",
        solution:
          "Stopniowa migracja (strangler pattern) do modularnej architektury opartej o kolejki zdarzeń, PostgreSQL z partycjonowaniem oraz pipeline CI/CD z wdrożeniami canary.",
        results: [
          { value: "−42%", label: "czas odpowiedzi API (p95)" },
          { value: "6×", label: "wzrost przepustowości" },
          { value: "0", label: "okien serwisowych przy wdrożeniach" },
        ],
        stack: ["ASP.NET Core", "PostgreSQL", "Kafka", "AWS", "Kubernetes"],
      },
      {
        client: "VeloLogistics (DE)",
        industry: "Logistyka",
        title: "Aplikacja mobilna offline-first dla pracowników terenowych",
        challenge: "Kierowcy tracili dane przy słabym zasięgu, a dokumentacja dostaw była uzupełniana ręcznie po zmianie.",
        solution:
          "Aplikacja React Native z lokalną bazą i mechanizmem synchronizacji, skanowaniem dokumentów oraz integracją z systemem TMS.",
        results: [
          { value: "−38%", label: "czas obsługi dostawy" },
          { value: "−71%", label: "błędów w dokumentacji" },
          { value: "1 200", label: "aktywnych użytkowników dziennie" },
        ],
        stack: ["React Native", "SQLite", "ASP.NET Core", "Azure"],
      },
      {
        client: "AltHealth (SE)",
        industry: "HealthTech",
        title: "Lokalny asystent wiedzy medycznej oparty o RAG",
        challenge: "Wrażliwe dane nie mogły opuścić infrastruktury klienta, a personel tracił czas na wyszukiwanie procedur.",
        solution:
          "Wdrożenie modelu LLM on-premise z pipeline'em RAG, hybrydowym wyszukiwaniem, cytowaniem źródeł i kontrolą dostępu zgodną z uprawnieniami użytkownika.",
        results: [
          { value: "−65%", label: "czas wyszukiwania informacji" },
          { value: "100%", label: "danych w infrastrukturze klienta" },
          { value: "91%", label: "trafność odpowiedzi w ewaluacji" },
        ],
        stack: ["Python", "vLLM", "pgvector", "Docker", "On-premise"],
      },
    ],
  },

  /* ───────────── 8. NOWE: MODELE WSPÓŁPRACY ───────────── */
  engagement: {
    title: "MODELE WSPÓŁPRACY",
    intro: "Dopasowujemy formę współpracy do etapu produktu i apetytu na ryzyko.",
    items: [
      {
        name: "Fixed Scope",
        for: "Jasno zdefiniowany projekt lub MVP",
        desc: "Stała cena za zakres ustalony po Discovery. Przewidywalny budżet i harmonogram, kontrolowany proces zmian.",
      },
      {
        name: "Time & Materials",
        for: "Produkty rozwijane iteracyjnie",
        desc: "Rozliczenie za faktycznie przepracowany czas, z pełną transparentnością i elastycznością priorytetów w każdym sprincie.",
      },
      {
        name: "Dedicated Team",
        for: "Długoterminowy rozwój produktu",
        desc: "Stały zespół (dev, QA, DevOps, PM), który działa jak Twój wewnętrzny dział, bez kosztów rekrutacji i zatrudnienia.",
      },
      {
        name: "Audyt & Konsulting",
        for: "Weryfikacja architektury lub kodu",
        desc: "Niezależny przegląd techniczny, ocena ryzyka, plan modernizacji oraz rekomendacje przed kluczowymi decyzjami inwestycyjnymi.",
      },
    ],
  },

  /* ───────────── 9. NOWE: STACK ───────────── */
  techStack: {
    title: "STACK TECHNOLOGICZNY",
    intro: "Wybieramy sprawdzone, wspierane technologie. Dobieramy je pod problem, nie pod modę.",
    groups: [
      { name: "Frontend", items: ["React", "TypeScript", "Next.js / Vite", "Tailwind CSS"] },
      { name: "Backend", items: ["ASP.NET Core (C#)", "Entity Framework Core", "Node.js", "Python"] },
      { name: "Dane", items: ["PostgreSQL", "Redis", "Elasticsearch / OpenSearch", "pgvector / Qdrant"] },
      { name: "Chmura & DevOps", items: ["AWS", "Azure", "Docker", "Kubernetes", "Terraform", "GitHub Actions"] },
      { name: "AI / ML", items: ["PyTorch", "vLLM", "LangGraph", "MLflow", "Llama / Mistral / Qwen"] },
      { name: "Mobile", items: ["Swift", "Kotlin", "React Native", "Flutter"] },
    ],
  },

  /* ───────────── 10. FAQ ───────────── */
  faq: {
    title: "CZĘSTO ZADAWANE PYTANIA",
    questions: [
      {
        q: "Jak wygląda proces wyceny?",
        a: "Po pierwszej rozmowie przygotowujemy bezpłatną estymację widełkową (zwykle w 24 godziny), która pozwala ocenić rząd wielkości budżetu. Dokładna, wiążąca wycena powstaje po warsztatach technicznych (Discovery), gdy znamy zakres, architekturę i ryzyka. Otrzymujesz harmonogram, podział na etapy i jasne kryteria odbioru.",
      },
      {
        q: "Czy podpisujecie NDA?",
        a: "Tak. Umowę o poufności podpisujemy jeszcze przed poznaniem szczegółów Twojego projektu. Możemy pracować na Twoim wzorze NDA lub zaproponować nasz. Dostęp do danych i kodu ograniczamy do niezbędnych osób.",
      },
      {
        q: "Kto posiada prawa autorskie?",
        a: "Po opłaceniu faktur pełne majątkowe prawa autorskie do kodu przechodzą na Ciebie. Jesteś 100% właścicielem produktu. Dostajesz też dostęp do repozytoriów, dokumentacji i konfiguracji infrastruktury, więc nie ma ryzyka uzależnienia od nas (vendor lock-in). Biblioteki open source używane w projekcie podlegają swoim licencjom, a ich listę udostępniamy.",
      },
      {
        q: "Jak zapewniacie jakość kodu i oprogramowania?",
        a: "Każda zmiana przechodzi code review i zautomatyzowane testy (jednostkowe, integracyjne, E2E) w pipeline CI. Stosujemy analizę statyczną, skanowanie zależności oraz standardy kodowania. Przed wdrożeniem przeprowadzamy testy regresyjne i wydajnościowe, a po wdrożeniu monitorujemy system i reagujemy na anomalie.",
      },
      {
        q: "Czy możecie wdrożyć AI w naszej infrastrukturze, bez wysyłania danych na zewnątrz?",
        a: "Tak, to jedna z naszych specjalizacji. Uruchamiamy modele open-weight lokalnie (on-premise lub w Twojej prywatnej chmurze), więc dane nie opuszczają Twojego środowiska. Dobieramy model do zadania i dostępnego sprzętu (GPU), optymalizujemy inferencję i zapewniamy kontrolę dostępu oraz logowanie zgodne z wymogami RODO i polityką bezpieczeństwa.",
      },
      {
        q: "Jak ograniczacie ryzyko halucynacji w systemach LLM?",
        a: "Opieramy odpowiedzi na Twoich danych (RAG) z obowiązkowym cytowaniem źródeł, stosujemy guardrails, progi pewności i eskalację do człowieka przy niskiej pewności. Jakość mierzymy ewaluacją na zestawach testowych, a nie wrażeniem. Wyniki i dryf monitorujemy po wdrożeniu. Nie obiecujemy zerowej omylności, ale projektujemy system tak, by błędy były wykrywalne i kontrolowane.",
      },
      {
        q: "Jak wygląda komunikacja i raportowanie w trakcie projektu?",
        a: "Pracujemy w sprintach z demo na koniec każdego z nich. Masz dostęp do backlogu, środowiska testowego i regularnych raportów postępu. Wyznaczamy jedną osobę kontaktową (PM) oraz ustalamy kanał komunikacji (Slack, Teams, e-mail) i rytm spotkań dopasowany do Twojej organizacji.",
      },
      {
        q: "Co jeśli zakres projektu się zmieni?",
        a: "Zmiany są naturalną częścią rozwoju produktu. Zarządzamy nimi przez priorytetyzację backlogu: nowe wymagania są wyceniane, a Ty decydujesz, co wchodzi do kolejnych sprintów, a co czeka. W modelu Fixed Scope obowiązuje formalny proces zmian, a w Time & Materials zmiany wchodzą płynnie.",
      },
      {
        q: "Czy zajmujecie się utrzymaniem i rozwojem systemu po wdrożeniu?",
        a: "Tak. Oferujemy umowy SLA obejmujące monitoring, reagowanie na incydenty, aktualizacje bezpieczeństwa i dalszy rozwój funkcjonalny. Możesz też przejąć system do własnego zespołu, a my zapewnimy dokumentację, szkolenia i transfer wiedzy.",
      },
      {
        q: "Czy pracujecie z istniejącym kodem (legacy) i systemami zewnętrznymi?",
        a: "Tak. Zaczynamy od audytu technicznego, który określa stan kodu, dług techniczny i ryzyka. Następnie proponujemy ścieżkę modernizacji (np. strangler pattern), aby zmieniać system etapami bez zatrzymywania biznesu. Integrujemy się z CRM, ERP, systemami płatności i API partnerów.",
      },
      {
        q: "Jaka jest minimalna wielkość projektu, którą realizujecie?",
        a: "Realizujemy projekty od kilkudziesięciu tysięcy złotych (MVP, prototypy, audyty) po wieloletnie programy rozwoju produktu. Jeśli Twój projekt jest mniejszy, chętnie doradzimy ścieżkę startu lub rekomendujemy bardziej odpowiednie rozwiązanie.",
      },
      {
        q: "Czy zapewniacie dokumentację i transfer wiedzy?",
        a: "Tak, dokumentacja jest elementem dostawy: opis architektury (C4), dokumentacja API (OpenAPI), instrukcje wdrożeniowe, runbooki operacyjne i decyzje architektoniczne (ADR). Na życzenie prowadzimy szkolenia dla Twojego zespołu.",
      },
      {
        q: "Pracujecie z klientami spoza Polski?",
        a: "Tak. Realizujemy projekty dla klientów z Wielkiej Brytanii, Niemiec, Szwecji i USA. Komunikujemy się w języku polskim i angielskim, a organizację pracy dostosowujemy do stref czasowych i wymagań formalnych (umowy, faktury, compliance).",
      },
    ],
  },

  /* ───────────── 11. FORMULARZ ───────────── */
  form: {
    title: "POROZMAWIAJMY O PROJEKCIE",
    intro:
      "Opisz krótko swoje wyzwanie. Odpowiemy w ciągu jednego dnia roboczego, a pierwszą estymację widełkową przygotujemy w 24 godziny. Wszystkie informacje traktujemy jako poufne.",
    fields: {
      name: { label: "Imię i nazwisko", placeholder: "Jan Kowalski" },
      company: { label: "Firma", placeholder: "Nazwa organizacji" },
      email: { label: "E-mail służbowy", placeholder: "jan@firma.pl" },
      phone: { label: "Telefon (opcjonalnie)", placeholder: "+48 000 000 000" },
      projectType: { label: "Typ projektu" },
      budget: { label: "Szacowany budżet" },
      timeline: { label: "Oczekiwany termin startu" },
      message: {
        label: "Opis projektu",
        placeholder: "Jaki problem chcesz rozwiązać? Jakie systemy są już używane? Jakie są kluczowe ograniczenia (termin, compliance, integracje)?",
      },
    },
    projectTypes: ["Aplikacja Webowa", "Aplikacja Mobilna", "System AI / Automatyzacja", "Strona / Portal", "Inne"],
    budgets: ["Poniżej 20k PLN", "20k - 50k PLN", "50k - 100k PLN", "Powyżej 100k PLN", "Nie wiem, potrzebuję doradztwa"],
    timelines: ["Jak najszybciej", "W ciągu 1-3 miesięcy", "W ciągu 3-6 miesięcy", "Dopiero planuję"],
    rodo: "Zapoznałem(-am) się z Polityką prywatności i wyrażam zgodę na przetwarzanie moich danych osobowych w celu odpowiedzi na zapytanie.",
    rodoInfo:
      "Administratorem danych jest Codeast. Dane przetwarzamy w celu odpowiedzi na zapytanie i przygotowania oferty. Przysługuje Ci prawo dostępu, sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia danych, sprzeciwu oraz cofnięcia zgody w dowolnym momencie, a także wniesienia skargi do Prezesa UODO.",
    submit: "Wyślij zapytanie",
    nda: "Chcesz podpisać NDA przed wysłaniem szczegółów? Zaznacz opcję, a odezwiemy się z dokumentem.",
    ndaCheckbox: "Proszę o NDA przed dalszą rozmową",
    success: "Dziękujemy! Zapytanie dotarło do nas. Odezwiemy się w ciągu jednego dnia roboczego.",
    error: "Nie udało się wysłać formularza. Spróbuj ponownie lub napisz na contact@codeast.pl.",
    validation: {
      required: "To pole jest wymagane.",
      email: "Podaj poprawny adres e-mail.",
      rodo: "Zgoda jest wymagana do wysłania formularza.",
    },
    reassurance: ["Odpowiedź w 1 dzień roboczy", "Estymacja w 24 godziny", "Poufność i NDA", "Bez zobowiązań"],
  },

  /* ───────────── 12. FOOTER ───────────── */
  footer: {
    company: "CODEAST",
    tagline: "Digital Engineering Agency",
    address: "ul. Innowacyjna 42, 00-001 Warszawa",
    email: "contact@codeast.pl",
    links: [
      { label: "Polityka prywatności", href: "/polityka-prywatnosci" },
      { label: "Polityka cookies", href: "/cookies" },
      { label: "Regulamin", href: "/regulamin" },
    ],
    copyright: "© 2026 CODEAST Wszelkie prawa zastrzeżone.",
  },
};