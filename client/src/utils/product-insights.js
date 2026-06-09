export const SORT_LABELS = {
  latest: 'Produk terbaru',
  viral: 'Potensi laku tertinggi',
  adsScore: 'Paling cocok diiklankan'
};

export const getViralInsight = (score = 0) => {
  if (score >= 8) {
    return {
      label: 'Sangat berpotensi',
      tone: 'emerald',
      helper: 'Layak diprioritaskan untuk dibuat konten.'
    };
  }

  if (score >= 6) {
    return {
      label: 'Cukup menjanjikan',
      tone: 'amber',
      helper: 'Bisa dicoba setelah produk prioritas.'
    };
  }

  return {
    label: 'Perlu dicek lagi',
    tone: 'slate',
    helper: 'Butuh validasi tambahan sebelum dipilih.'
  };
};

export const getAdsInsight = (score = 0) => {
  if (score >= 80) {
    return {
      label: 'Cocok untuk iklan',
      tone: 'emerald',
      helper: 'Materi promosi terlihat cukup kuat.'
    };
  }

  if (score >= 60) {
    return {
      label: 'Bisa diuji kecil',
      tone: 'amber',
      helper: 'Mulai dari budget kecil dulu.'
    };
  }

  return {
    label: 'Lebih cocok organik',
    tone: 'slate',
    helper: 'Utamakan konten tanpa iklan dulu.'
  };
};

export const getCompetitionInsight = (competition = '') => {
  const normalizedCompetition = competition.toLowerCase();

  if (normalizedCompetition.includes('rendah')) {
    return {
      label: 'Cocok untuk pemula',
      tone: 'emerald',
      helper: 'Persaingan lebih ringan untuk mulai tes.'
    };
  }

  if (normalizedCompetition.includes('sedang')) {
    return {
      label: 'Masih masuk dicoba',
      tone: 'amber',
      helper: 'Perlu angle konten yang lebih jelas.'
    };
  }

  if (normalizedCompetition.includes('tinggi')) {
    return {
      label: 'Persaingan ketat',
      tone: 'rose',
      helper: 'Pilih hanya jika penawaran sangat kuat.'
    };
  }

  return {
    label: 'Belum dinilai',
    tone: 'slate',
    helper: 'Data persaingan belum lengkap.'
  };
};

export const getToneClasses = (tone = 'slate') => {
  const toneClasses = {
    emerald: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    amber: 'border-amber-200 bg-amber-50 text-amber-700',
    rose: 'border-rose-200 bg-rose-50 text-rose-700',
    sky: 'border-sky-200 bg-sky-50 text-sky-700',
    teal: 'border-teal-200 bg-teal-50 text-teal-700',
    slate: 'border-slate-200 bg-slate-100 text-slate-700'
  };

  return toneClasses[tone] || toneClasses.slate;
};
