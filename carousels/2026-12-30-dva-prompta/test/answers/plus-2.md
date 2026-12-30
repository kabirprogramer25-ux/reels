```js
function parsePrice(str) {
  // Ищем первое число: цифры, пробелы (в т.ч. неразрывные), точки и запятые
  const match = String(str).match(/-?\d[\d\s\u00A0\u202F.,]*/);
  if (!match) return NaN;

  // Убираем пробелы-разделители тысяч
  let s = match[0].replace(/[\s\u00A0\u202F]/g, '');

  // Последний разделитель (точка или запятая) считаем десятичным
  const lastSep = Math.max(s.lastIndexOf(','), s.lastIndexOf('.'));
  if (lastSep !== -1) {
    const intPart = s.slice(0, lastSep).replace(/[.,]/g, '');
    const fracPart = s.slice(lastSep + 1);
    s = `${intPart}.${fracPart}`;
  }

  return parseFloat(s);
}

// Примеры
console.log(parsePrice("1 299,90 сом."));   // 1299.9
console.log(parsePrice("1 299 сом"));       // 1299
console.log(parsePrice("1.299,90 ₽"));      // 1299.9
console.log(parsePrice("1299.90 USD"));     // 1299.9
console.log(parsePrice("1\u00A0299,90 сом")); // 1299.9 (неразрывный пробел)
console.log(parsePrice("Нет цены"));        // NaN
```

Функция находит первое число в строке, удаляет пробелы-разделители тысяч (включая неразрывные), а последнюю точку или запятую считает разделителем дробной части.

Ограничение: строка вида `"1.299"` без дробной части будет распознана как `1.299`, а не как `1299`. Это неоднозначно, и для таких случаев лучше заранее знать формат входных данных.
