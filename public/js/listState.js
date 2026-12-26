// Mémoire des listes (le temps de la session) : position, recherche, filtre, et ordre affiché,
// pour reprendre où l'on était et passer au morceau suivant.
export const COMPARE = {
  title: (a, b) => a.title.localeCompare(b.title, 'fr'),
  artist: (a, b) => (a.artist || '~').localeCompare(b.artist || '~', 'fr') || a.title.localeCompare(b.title, 'fr'),
  recent: (a, b) => (b.lastPlayed || 0) - (a.lastPlayed || 0) || a.title.localeCompare(b.title, 'fr'),
  key: (a, b) => (a.key || '~').localeCompare(b.key || '~') || a.title.localeCompare(b.title, 'fr'),
};

export const listState = { q: '', filter: 'all', scroll: 0, order: [], setScroll: {} };

// Morceaux voisins : dans la setlist si elle contient le morceau, sinon dans la liste telle qu'affichée ;
// à défaut (morceau ouvert hors de la liste), dans tout le carnet trié comme la liste.
export function neighbours(id, { songs, setIds = null, order = [], sort = 'title' }) {
  const byId = new Map(songs.map((s) => [s.id, s]));
  const known = (ids) => ids.filter((x) => byId.has(x));
  let ids = known(setIds || []);
  const inSet = ids.includes(id);
  if (!inSet) {
    ids = known(order);
    if (!ids.includes(id)) ids = [...songs].sort(COMPARE[sort] || COMPARE.title).map((s) => s.id);
  }
  const pos = ids.indexOf(id);
  return { inSet, pos, total: ids.length, prevId: ids[pos - 1] || null, nextId: pos >= 0 ? ids[pos + 1] || null : null };
}
