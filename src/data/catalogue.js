
export function matchesProduct(product, query = '') {
  const term = String(query).trim().toLowerCase();
  return [product.name, ...(product.keywords ?? [])].some(value => String(value ?? '').toLowerCase().includes(term));
}

