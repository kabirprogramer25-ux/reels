```javascript
/**
 * Парсит цену из строки и возвращает число или null.
 *
 * Поддерживает:
 *  - валютные символы и буквы: "$1,299.99", "99 ₽", "от 99 €", "120 руб."
 *  - пробелы-разделители тысяч (включая неразрывные): "1 234,50"
 *  - разделители тысяч "." или ",": "1.299.000", "1,299,000"
 *  - десятичный разделитель "." или ",": "12,5" и "12.5"
 *  - отрицательные значения: "-100"
 *
 * @param {string|number} input
 * @returns {number|null}
 */
function parsePrice(input) {
  if (typeof input === 'number') {
    return Number.isFinite(input) ? input : null;
  }
  if (typeof input !== 'string') {
    return null;
  }

  // Убираем все виды пробелов (включая NBSP и узкий неразрывный пробел)
  const noSpaces = input.replace(/[\s\u00A0\u202F]/g, '');

  // Оставляем только цифры, точку, запятую и минус
  const cleaned = noSpaces.replace(/[^\d.,-]/g, '');

  // Ищем первое число (с необязательным минусом)
  const match = cleaned.match(/-?\d[\d.,]*/);
  if (!match) {
    return null;
  }

  let numStr = match[0];
  const isNegative = numStr.startsWith('-');
  if (isNegative) {
    numStr = numStr.slice(1);
  }

  // Последний разделитель (точка или запятая) — кандидат на десятичный
  const lastSep = Math.max(numStr.lastIndexOf('.'), numStr.lastIndexOf(','));

  let normalized;
  if (lastSep === -1) {
    normalized = numStr;
  } else {
    const intPart = numStr.slice(0, lastSep).replace(/[.,]/g, '');
    const fracPart = numStr.slice(lastSep + 1);

    // Дробная часть из 0–2 цифр — это копейки/центы.
    // Ровно 3 цифры после разделителя считаем разделителем тысяч: "1.000" → 1000.
    normalized = fracPart.length <= 2
      ? `${intPart}.${fracPart}`
      : numStr.replace(/[.,]/g, '');
  }

  const value = parseFloat(normalized);
  if (Number.isNaN(value)) {
    return null;
  }

  return isNegative ? -value : value;
}

// Примеры
console.log(parsePrice('1 234,50 ₽'));      // 1234.5
console.log(parsePrice('$1,299.99'));       // 1299.99
console.log(parsePrice('1.299.000 руб.'));  // 1299000
console.log(parsePrice('от 99 €'));         // 99
console.log(parsePrice('12,5'));            // 12.5
console.log(parsePrice('1.000'));           // 1000
console.log(parsePrice('-100 ₽'));          // -100
console.log(parsePrice('Бесплатно'));       // null

module.exports = parsePrice;
```

**Как работает:**
1. Удаляются пробелы, включая неразрывные, которые часто встречаются в ценах.
2. Оставляются только цифры и разделители, поэтому валюта и текст отбрасываются.
3. Последний разделитель (`.` или `,`) считается десятичным, если после него 0–2 цифры. Иначе все разделители считаются разделителями тысяч.

**Ограничение:** формат `1.000` или `1,000` неоднозначен (это 1000 или 1.0?). Функция всегда трактует три цифры после разделителя как тысячи. Если в ваших данных цены всегда имеют дробную часть из трёх знаков, логику нужно будет поправить.
