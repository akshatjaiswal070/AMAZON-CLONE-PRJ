import test from 'node:test';
import assert from 'node:assert/strict';
import * as lib from './catalogue.js';

test('product text matching', () => {
  assert.equal(lib.matchesProduct({name:'Cotton socks',keywords:['sports']},' SPORTS '),true);
  assert.equal(lib.matchesProduct({name:'Socks'},'hat'),false);
});

test('product search', () => {
  assert.deepEqual(lib.searchProducts([{name:'Hat'},{name:'Shoes'}],'hat'),[{name:'Hat'}]);
});

test('product price filters', () => {
  assert.deepEqual(lib.filterByPrice([{priceCents:100},{priceCents:200}],100,150),[{priceCents:100}]);
});

test('product rating filters', () => {
  assert.equal(lib.filterByRating([{rating:{stars:4}},{rating:{stars:2}}],4).length,1);
});

test('product price sorting', () => {
  const items = [{priceCents:3},{priceCents:1}];
  assert.equal(lib.sortByPrice(items)[0].priceCents,1);
  assert.equal(items[0].priceCents,3);
});

test('product rating sorting', () => {
  assert.equal(lib.sortByRating([{rating:{stars:2}},{rating:{stars:5}}])[0].rating.stars,5);
});

test('product keyword listing', () => {
  assert.deepEqual(lib.listKeywords([{keywords:['b','a']},{keywords:['a']}]),['a','b']);
});

test('product keyword filtering', () => {
  assert.equal(lib.filterByKeyword([{keywords:['Sports']},{keywords:[]}],'sports').length,1);
});

test('product price ranges', () => {
  assert.equal(lib.getPriceRange([]),null);
  assert.deepEqual(lib.getPriceRange([{priceCents:5},{priceCents:10}]),{min:5,max:10});
});

test('catalogue browsing options', () => {
  const products = [{name:'Hat A',priceCents:20},{name:'Hat B',priceCents:10},{name:'Shoes',priceCents:1}];
  assert.deepEqual(lib.browseProducts(products,'hat','price-low').map(p=>p.name),['Hat B','Hat A']);
});

