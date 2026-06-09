export const formatDate = (dateValue) => {
  if (!dateValue) {
    return '-';
  }

  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(new Date(dateValue));
};

export const formatRelativeTime = (dateValue) => {
  if (!dateValue) {
    return '-';
  }

  const date = new Date(dateValue);
  const diffInSeconds = Math.max(Math.floor((Date.now() - date.getTime()) / 1000), 0);

  if (Number.isNaN(date.getTime())) {
    return '-';
  }

  if (diffInSeconds < 60) {
    return 'baru saja';
  }

  const units = [
    ['tahun', 60 * 60 * 24 * 365],
    ['bulan', 60 * 60 * 24 * 30],
    ['minggu', 60 * 60 * 24 * 7],
    ['hari', 60 * 60 * 24],
    ['jam', 60 * 60],
    ['menit', 60]
  ];

  const [unit, secondsPerUnit] = units.find(([, secondsPerUnit]) => diffInSeconds >= secondsPerUnit);
  const value = Math.floor(diffInSeconds / secondsPerUnit);

  return `${value} ${unit} lalu`;
};

export const getProductKey = (product) => product?._id || product?.id || product?.productId;
