export function formatCurrency(
  amount: number,
  currency: string = "IDR"
): string {
  const formatter = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  return formatter.format(amount);
}

export function formatDate(date: Date): string {
  const formatter = new Intl.DateTimeFormat("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return formatter.format(date);
}

export function formatDateShort(date: Date): string {
  const formatter = new Intl.DateTimeFormat("id-ID", {
    month: "short",
    day: "numeric",
  });

  return formatter.format(date);
}

export function getMonthName(monthIndex: number): string {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Mei",
    "Jun",
    "Jul",
    "Agu",
    "Sep",
    "Okt",
    "Nov",
    "Des",
  ];
  return months[monthIndex] || "";
}
