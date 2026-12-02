import { DateTime } from "luxon";

export function localToUtc(
  date: string,
  time: string,
  tz: string,
  lon: number
): Date {
  const clock = time && time.length >= 4 ? time : "12:00";
  if (tz === "LMT") {
    const [y, m, d] = date.split("-").map(Number);
    const [hh, mm] = clock.split(":").map(Number);
    const localAsUtc = Date.UTC(y, m - 1, d, hh, mm, 0);
    const offsetMs = (lon / 15) * 3600 * 1000;
    return new Date(localAsUtc - offsetMs);
  }
  const dt = DateTime.fromISO(`${date}T${clock}:00`, { zone: tz });
  if (!dt.isValid) {
    throw new Error(dt.invalidExplanation || dt.invalidReason || "Virheellinen aika");
  }
  return dt.toJSDate();
}

export function formatHelsinki(date: Date): string {
  return DateTime.fromJSDate(date, { zone: "Europe/Helsinki" })
    .setLocale("fi")
    .toFormat("d.M.yyyy 'klo' HH:mm");
}

export function formatUtc(date: Date): string {
  return DateTime.fromJSDate(date, { zone: "utc" })
    .setLocale("fi")
    .toFormat("d.M.yyyy HH:mm 'UTC'");
}

export const COMMON_TIMEZONES: { id: string; label: string }[] = [
  { id: "Europe/Helsinki", label: "Eurooppa/Helsinki" },
  { id: "Europe/Mariehamn", label: "Eurooppa/Maarianhamina" },
  { id: "LMT", label: "Paikallinen keskiaika (LMT)" },
  { id: "UTC", label: "UTC" },
  { id: "Europe/Stockholm", label: "Eurooppa/Tukholma" },
  { id: "Europe/Tallinn", label: "Eurooppa/Tallinna" },
  { id: "Europe/London", label: "Eurooppa/Lontoo" },
  { id: "Europe/Paris", label: "Eurooppa/Pariisi" },
  { id: "Europe/Berlin", label: "Eurooppa/Berliini" },
  { id: "Europe/Rome", label: "Eurooppa/Rooma" },
  { id: "Europe/Madrid", label: "Eurooppa/Madrid" },
  { id: "Europe/Athens", label: "Eurooppa/Ateena" },
  { id: "Europe/Moscow", label: "Eurooppa/Moskova" },
  { id: "Europe/Istanbul", label: "Eurooppa/Istanbul" },
  { id: "America/New_York", label: "Amerikka/New York" },
  { id: "America/Chicago", label: "Amerikka/Chicago" },
  { id: "America/Denver", label: "Amerikka/Denver" },
  { id: "America/Los_Angeles", label: "Amerikka/Los Angeles" },
  { id: "America/Toronto", label: "Amerikka/Toronto" },
  { id: "America/Sao_Paulo", label: "Amerikka/São Paulo" },
  { id: "America/Mexico_City", label: "Amerikka/México" },
  { id: "Asia/Tokyo", label: "Aasia/Tokio" },
  { id: "Asia/Shanghai", label: "Aasia/Shanghai" },
  { id: "Asia/Kolkata", label: "Aasia/Kolkata" },
  { id: "Asia/Dubai", label: "Aasia/Dubai" },
  { id: "Asia/Jerusalem", label: "Aasia/Jerusalem" },
  { id: "Australia/Sydney", label: "Australia/Sydney" },
  { id: "Pacific/Auckland", label: "Tyynimeri/Auckland" },
  { id: "Pacific/Honolulu", label: "Tyynimeri/Honolulu" },
  { id: "Africa/Cairo", label: "Afrikka/Kairo" },
  { id: "Africa/Johannesburg", label: "Afrikka/Johannesburg" },
];
