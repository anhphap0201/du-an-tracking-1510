// Module san pham da duoc bo sung validation
const products = [
  { id: 1, name: "Ban phim", price: 50 },
  { id: 2, name: "Chuot quang", price: 20 }
];

function getProducts(filterPrice) {
  if (typeof filterPrice === 'number' && filterPrice >= 0) {
    return products.filter(p => p.price <= filterPrice);
  }
  return products;
}

module.exports = { getProducts };
