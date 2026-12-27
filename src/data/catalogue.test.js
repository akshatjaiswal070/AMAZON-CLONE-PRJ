import test from 'node:test';
import assert from 'node:assert/strict';
import * as lib from './catalogue.js';

test('product text matching', () => {
  assert.equal(lib.matchesProduct({name:'Cotton socks',keywords:['sports']},' SPORTS '),true);
  assert.equal(lib.matchesProduct({name:'Socks'},'hat'),false);
});

