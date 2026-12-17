export const STORE_COLORS = {
  'Store A': '#38bdf8', // Sky
  'Store B': '#2dd4bf', // Teal
  'Store C': '#fbbf24', // Amber
};

export function formatKpiValue(value, format) {
  if (format === 'percent') {
    return `${(value * 100).toFixed(1)}%`;
  }
  if (format === 'inr') {
    if (value >= 1e7) {
      return `₹${(value / 1e7).toFixed(2)} Cr`;
    }
    if (value >= 1e5) {
      return `₹${(value / 1e5).toFixed(1)} L`;
    }
    return `₹${value.toLocaleString('en-IN')}`;
  }
  return String(value);
}

export function formatInrExact(value) {
  return `₹${Number(value).toLocaleString('en-IN')}`;
}

export function formatChange(change, unit) {
  const prefix = change > 0 ? '+' : '';
  if (unit === 'percent') {
    return `${prefix}${change}%`;
  }
  return `${prefix}${change} ${unit || ''}`.trim();
}

export function getCoverStatus(weeks, shortLimit, longLimit) {
  if (weeks < shortLimit) return 'short';
  if (weeks >= longLimit) return 'long';
  return 'healthy';
}

export function exportTransfersToCsv(rows, filename = 'suggested_transfers.csv') {
  const headers = ['Design', 'Product group', 'From', 'To', 'Units', 'Cost value (INR)', 'Confidence', 'Why'];
  const escapeCsv = (val) => {
    const str = String(val ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const csvLines = [
    headers.map(escapeCsv).join(','),
    ...rows.map((r) =>
      [r.design, r.productGroup, r.from, r.to, r.units, r.costValueInr, r.confidence, r.why]
        .map(escapeCsv)
        .join(',')
    ),
  ];
  // UTF-8 BOM ensures Excel opens special characters and Indian numbers cleanly
  const blob = new Blob(['\uFEFF' + csvLines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
