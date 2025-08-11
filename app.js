document.getElementById('add-product').addEventListener('click', function() {
  const productsDiv = document.getElementById('products');
  const productDiv = document.createElement('div');
  productDiv.className = 'product';
  // 商品数からラベルを決定
  const label = String.fromCharCode(65 + productsDiv.children.length); // 65 = 'A'
  productDiv.innerHTML = `
    <span class="product-label">${label}</span>
    <input type="number" name="price" placeholder="価格(円)" min="1" required>
    <input type="number" name="weight" placeholder="内容量(g)" min="1" required>
    <button type="button" class="remove">✕</button>
  `;
  productsDiv.appendChild(productDiv);
  productDiv.querySelector('.remove').addEventListener('click', function() {
    productDiv.remove();
    // ラベルを振り直す
    Array.from(productsDiv.children).forEach((div, i) => {
      const labelSpan = div.querySelector('.product-label');
      if (labelSpan) labelSpan.textContent = String.fromCharCode(65 + i);
    });
  });
  // 追加時に全ラベルを振り直す
  Array.from(productsDiv.children).forEach((div, i) => {
    const labelSpan = div.querySelector('.product-label');
    if (labelSpan) labelSpan.textContent = String.fromCharCode(65 + i);
  });
});

document.getElementById('product-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const products = Array.from(document.querySelectorAll('#products .product'));
  const results = [];
  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    const name = String.fromCharCode(65 + i); // 'A', 'B', ...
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
