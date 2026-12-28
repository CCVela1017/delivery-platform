const dateTimeFormatter = new Intl.DateTimeFormat('es', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

export function formatDateTime(isoDate: string): string {
  const date = new Date(isoDate);

  if (Number.isNaN(date.getTime())) {
    return 'Fecha no disponible';
  }

  return dateTimeFormatter.format(date);
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) {
    return '?';
  }

  const firstInitial = parts[0]?.[0] ?? '';
  const lastInitial = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? '') : '';

  return `${firstInitial}${lastInitial}`.toUpperCase();
}
