/**
 * Polska typografia: jednoliterowe spójniki i przyimki (a, i, o, u, w, z)
 * nie mogą zostawać na końcu wiersza. Zamieniamy spację po nich na twardą.
 * Dwa przebiegi, bo regex zużywa spację i pomijałby sąsiednie ("w z").
 */
const RE = /(^|[\s(„"])([aiouwzAIOUWZ])\s+/g;

export const nb = (s: string): string => s.replace(RE, "$1$2\u00A0").replace(RE, "$1$2\u00A0");