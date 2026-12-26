import { test } from 'node:test';
import assert from 'node:assert/strict';
import { neighbours } from '../public/js/listState.js';

const songs = [{ id: 'b', title: 'Bravo' }, { id: 'a', title: 'Alpha' }, { id: 'c', title: 'Charlie' }];

test('morceaux voisins : setlist, puis liste affichée, puis carnet trié', () => {
  const set = neighbours('a', { songs, setIds: ['c', 'a', 'disparu'], order: ['a', 'b'] });
  assert.deepEqual([set.inSet, set.prevId, set.nextId, set.total], [true, 'c', null, 2]);
  const list = neighbours('c', { songs, order: ['c', 'a'] });
  assert.deepEqual([list.inSet, list.prevId, list.nextId], [false, null, 'a']);
  const all = neighbours('b', { songs });
  assert.deepEqual([all.prevId, all.nextId, all.pos, all.total], ['a', 'c', 1, 3]);
});
