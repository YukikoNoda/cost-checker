document.getElementById('add-product').addEventListener('click', function() {
  const productsDiv = document.getElementById('products');
  const productDiv = document.createElement('div');
  productDiv.className = 'product';
  productDiv.innerHTML = `
    <input type="text" name="name" placeholder="商品名" required>
    <input type="number" name="price" placeholder="価格(円)" min="1" required>
    <input type="number" name="weight" placeholder="内容量(g)" min="1" required>
    <button type="button" class="remove">✕</button>
  `;
  productsDiv.appendChild(productDiv);
  productDiv.querySelector('.remove').addEventListener('click', function() {
    productDiv.remove();
  });
});

document.getElementById('product-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const products = Array.from(document.querySelectorAll('#products .product'));
  const results = [];
  for (const p of products) {
    const name = p.querySelector('input[name="name"]').value.trim() || '商品';
    const price = parseFloat(p.querySelector('input[name="price"]').value);
    const weight = parseFloat(p.querySelector('input[name="weight"]').value);
    if (isNaN(price) || isNaN(weight) || weight === 0) continue;
    const unit = price / weight;
    results.push({ name, price, weight, unit });
  }
  if (results.length === 0) {
    document.getElementById('result').innerHTML = '<div>入力が不足しています。</div>';
    return;
  }
  const minUnit = Math.min(...results.map(r => r.unit));
  let html = '';
  for (const r of results) {
    html += `<div class="result-item${r.unit === minUnit ? ' cheapest' : ''}">
      ${r.name}: 1gあたり <strong>${r.unit.toFixed(2)}</strong> 円
      （${r.price}円 / ${r.weight}g）
      ${r.unit === minUnit ? '←最安！' : ''}
    </div>`;
  }
  document.getElementById('result').innerHTML = html;
});
