document.querySelector('.add-product').addEventListener('click', function() {
  const productsDiv = document.getElementById('products');
  const productDiv = document.createElement('div');
  productDiv.className = 'product';
  // 商品数からラベルを決定
  const label = String.fromCharCode(65 + productsDiv.children.length); // 65 = 'A'
    productDiv.innerHTML = `
      <div class="product-header-flex">
        <div>
          <span class="product-label">${label}</span>
        </div>
        <button type="button" class="remove">✕</button>
      </div>
      <div class="product-inputs">
        <input type="number" name="price" placeholder="価格 (円)" min="1" required="">
        <input type="number" name="weight" placeholder="内容量 (例: g, ml, 個)" min="1" required="">
      </div>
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
  let results = [];
  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    const price = parseFloat(p.querySelector('input[name="price"]').value);
    const weight = parseFloat(p.querySelector('input[name="weight"]').value);
    if (isNaN(price) || isNaN(weight) || weight === 0) {
      results.push(null);
      continue;
    }
    const unit = price / weight;
    results.push({ price, weight, unit });
  }
  // 最安値を計算
  const validUnits = results.filter(r => r !== null).map(r => r.unit);
  if (validUnits.length === 0) {
    document.getElementById('result').innerHTML = '<div>入力が不足しています。</div>';
    // 単価表示を消す
    products.forEach(p => {
      const old = p.querySelector('.unit-price-label');
      if (old) old.remove();
    });
    return;
  }
  const minUnit = Math.min(...validUnits);
  // 最安商品のインデックスを取得
  const cheapestIndexes = results
    .map((r, i) => (r && r.unit === minUnit ? i : -1))
    .filter(i => i !== -1);
  // 各カードに単価を表示（←最安！は付けない）
  products.forEach((p, i) => {
    // 既存の単価表示を消す
    const old = p.querySelector('.unit-price-label');
    if (old) old.remove();
    if (results[i] === null) return;
    const span = document.createElement('span');
    span.className = 'unit-price-label';
    span.textContent = ` 単価あたり${results[i].unit.toFixed(2)}円`;
    // product-labelの直後に挿入
    const label = p.querySelector('.product-label');
    if (label) label.after(span);
  });
  // 最安商品名をまとめて表示
  if (cheapestIndexes.length > 0) {
    const names = cheapestIndexes.map(i => String.fromCharCode(65 + i));
    const resultDiv = document.createElement('div');
    resultDiv.style.display = 'flex';
    resultDiv.style.justifyContent = 'space-between';
    resultDiv.style.alignItems = 'center';
    resultDiv.innerHTML = `<span>${names.join(',')}がお得！</span>`;
    // クリアボタン
    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.textContent = '×';
    clearBtn.title = '全てクリア';
    clearBtn.style.background = 'none';
    clearBtn.style.border = 'none';
    clearBtn.style.color = '#888';
    clearBtn.style.fontSize = '1.1em';
    clearBtn.style.cursor = 'pointer';
    clearBtn.style.marginLeft = '8px';
    clearBtn.addEventListener('click', function() {
      // 商品欄をA/Bのみに戻し、入力欄・結果をリセット
      const productsDiv = document.getElementById('products');
      productsDiv.innerHTML = '';
      for (let j = 0; j < 2; j++) {
        const productDiv = document.createElement('div');
        productDiv.className = 'product';
        productDiv.innerHTML = `
          <div class="product-header-flex">
            <div><span class="product-label">${String.fromCharCode(65 + j)}</span></div>
          </div>
          <div class="product-inputs">
            <input type="number" name="price" placeholder="価格 (円)" min="1" required="">
            <input type="number" name="weight" placeholder="内容量 (例: g, ml, 個)" min="1" required="">
          </div>
        `;
        productsDiv.appendChild(productDiv);
      }
      document.getElementById('result').innerHTML = '';
    });
    resultDiv.appendChild(clearBtn);
    const resultElem = document.getElementById('result');
    resultElem.innerHTML = '';
    resultElem.appendChild(resultDiv);
  } else {
    document.getElementById('result').innerHTML = '';
  }
});
