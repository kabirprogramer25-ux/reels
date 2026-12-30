```javascript
/**
 * Парсит цену из строки и возвращает число.
 *
 * Поддерживает:
 *  - символы валют и любой текст вокруг цены ("$1,234.56", "1 234,50 ₽", "от 99 руб.")
 *  - разделители тысяч: пробелы (в том числе неразрывные), точки и запятые
 *  - десятичный разделитель "." или ","
 *  - знак минус
 *
 * Возвращает число или null, если цену распознать не удалось.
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

  // Оставляем только цифры, точки, запятые и минусы (валюта и пробелы отбрасываются)
  let s = input.replace(/[^\d.,-]/g, '');
  if (!/\d/.test(s)) {
    return null;
  }

  const negative = s.includes('-');
  s = s.replace(/-/g, '');

  // Дробная часть — это последний разделитель, за которым идут 1–2 цифры до конца строки
  const match = s.match(/^(.*?)[.,](\d{1,2})$/);
  const intRaw = match ? match[1] : s;
  const fracPart = match ? match[2] : '';

  // Всё, что осталось в целой части, — разделители тысяч
  const intPart = intRaw.replace(/[.,]/g, '') || '0';

  const value = Number(fracPart ? `${intPart}.${fracPart}` : intPart);
  if (!Number.isFinite(value)) {
    return null;
  }

  return negative ? -value : value;
}

// Примеры
console.log(parsePrice('$1,234.56'));    // 1234.56
console.log(parsePrice('1 234,50 ₽'));   // 1234.5
console.log(parsePrice('1.234.567,89')); // 1234567.89
console.log(parsePrice('от 99 руб.'));   // 99
console.log(parsePrice('€ 12,5'));       // 12.5
console.log(parsePrice('-42.00 USD'));   // -42
console.log(parsePrice('1\u00A0500'));   // 1500 (неразрывный пробел)
console.log(parsePrice('.5'));           // 0.5
console.log(parsePrice('Бесплатно'));    // null
console.log(parsePrice(''));             // null
```

Ограничение: строка вида `"12,000"` (или `"1.000"`) трактуется как целое число 12000 или 1000, потому что после разделителя ровно три цифры. Если в вашем источнике запятая всегда означает десятичную дробь, логику нужно поменять под этот формат.
