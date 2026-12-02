const fmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** Formats an ISO date (YYYY-MM-DD) deterministically on server and client. */
export const formatDate = (iso: string) => fmt.format(new Date(`${iso}T00:00:00Z`));
