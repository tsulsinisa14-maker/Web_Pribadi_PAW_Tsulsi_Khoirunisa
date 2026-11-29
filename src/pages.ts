// ===== Navigasi antar "halaman" tanpa reload =====
// Union type dari id section yang boleh tampil.
const PAGE_IDS = ['profil', 'tugas', 'matakuliah', 'penjelasan'] as const;
type PageId = (typeof PAGE_IDS)[number];

function isPageId(value: string): value is PageId {
  return (PAGE_IDS as readonly string[]).includes(value);
}

function currentHash(): string {
  return window.location.hash.replace('#', '');
}

function currentPage(): PageId {
  const hash: string = currentHash();
  if (isPageId(hash)) return hash;

  // Alamat seperti #penjelasan-p6 tetap membuka halaman "penjelasan"
  const base: string = hash.split('-')[0];
  return isPageId(base) ? base : 'profil';
}

function showPage(): void {
  const active: PageId = currentPage();

  PAGE_IDS.forEach((id) => {
    const section = document.getElementById(id);
    if (section) section.hidden = id !== active;
  });

  document.querySelectorAll<HTMLAnchorElement>('nav a[data-page]').forEach((link) => {
    const isActive: boolean = link.dataset.page === active;
    link.classList.toggle('is-active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  // Kalau alamatnya menunjuk bagian tertentu (misalnya #penjelasan-p7), gulir ke sana
  const hash: string = currentHash();
  const target: HTMLElement | null = hash && hash !== active ? document.getElementById(hash) : null;
  if (target) {
    target.scrollIntoView({ block: 'start' });
  } else {
    window.scrollTo({ top: 0 });
  }
}

export function initPages(): void {
  window.addEventListener('hashchange', showPage);
  showPage();
}