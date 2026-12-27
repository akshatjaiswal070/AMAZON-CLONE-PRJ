
export function matchesProduct(product, query = '') {
  const term = String(query).trim().toLowerCase();
  return [product.name, ...(product.keywords ?? [])].some(value => String(value ?? '').toLowerCase().includes(term));
}


export function searchProducts(products, query = '') {
  return products.filter(product => matchesProduct(product, query));
}


export function filterByPrice(products, min = 0, max = Infinity) {
  return products.filter(product => product.priceCents >= min && product.priceCents <= max);
}


export function filterByRating(products, minimum = 0) {
  return products.filter(product => (product.rating?.stars ?? 0) >= minimum);
}


export function sortByPrice(products, descending = false) {
  return [...products].sort((a,b) => descending ? b.priceCents-a.priceCents : a.priceCents-b.priceCents);
}


export function sortByRating(products) {
  return [...products].sort((a,b) => (b.rating?.stars ?? 0)-(a.rating?.stars ?? 0));
}


export function listKeywords(products) {
  return [...new Set(products.flatMap(product => product.keywords ?? []))].sort();
}


export function filterByKeyword(products, keyword) {
  const term = String(keyword ?? '').trim().toLowerCase();
  return term ? products.filter(p => (p.keywords ?? []).some(k => k.toLowerCase() === term)) : [...products];
}


export function getPriceRange(products) {
  if (!products.length) return null;
  const prices = products.map(product => product.priceCents);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}


export function browseProducts(products, query = '', sort = 'default') {
  const result = searchProducts(products, query);
  if (sort === 'price-low') return sortByPrice(result);
  if (sort === 'price-high') return sortByPrice(result, true);
  if (sort === 'rating') return sortByRating(result);
  return result;
}

