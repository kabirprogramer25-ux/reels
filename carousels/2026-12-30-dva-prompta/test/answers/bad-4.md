Функция возвращает число или `null`, если цену разобрать не удалось:

```javascript
/**
 * Парсит цену из строки и возвращает число или null.
 *
 * Поддерживает:
 *  - валютные символы и коды: "$99.90", "1 234,50 ₽", "12,5 €", "100 USD"
 *  - разделители тысяч: пробелы, неразрывные пробелы, точки, запятые
 *  - десятичный разделитель - точка или запятая
 *  - знак минус: "-15.00"
 */
function parsePrice(input) {
  if (typeof input !== 'string') return null;

  // Оставляем только цифры, точку, запятую и минус (пробелы и валюта отбрасываются)
  let s = input.replace(/[^\d.,-]/g, '');
  if (!/\d/.test(s)) return null;

  const negative = s.startsWith('-');
  s = s.replace(/-/g, '');

  const lastDot = s.lastIndexOf('.');
  const lastComma = s.lastIndexOf(',');
  let decimalSep = null;

  if (lastDot !== -1 && lastComma !== -1) {
    // Есть оба разделителя: десятичный тот, что стоит последним
    // "1,234.56" -> '.', "1.234,56" -> ','
    decimalSep = lastDot > lastComma ? '.' : ',';
  } else if (lastDot !== -1 || lastComma !== -1) {
    const sep = lastDot !== -1 ? '.' : ',';
    const count = s.split(sep).length - 1;
    const tail = s.slice(s.lastIndexOf(sep) + 1);
    // Один разделитель и после него 1-2 цифры -> десятичный ("12,5", "99.90")
    // Иначе это разделитель тысяч ("1.234", "1,234,567")
    if (count === 1 && tail.length <= 2) decimalSep = sep;
  }

  let normalized;
  if (decimalSep) {
    const idx = s.lastIndexOf(decimalSep);
    const intPart = s.slice(0, idx).replace(/[.,]/g, '');
    const fracPart = s.slice(idx + 1).replace(/[.,]/g, '');
    normalized = `${intPart}.${fracPart}`;
  } else {
    normalized = s.replace(/[.,]/g, '');
  }

  const value = Number(normalized);
  if (!Number.isFinite(value)) return null;

  return negative ? -value : value;
}

// Примеры
console.log(parsePrice('$1,234.56'));    // 1234.56
console.log(parsePrice('1 234,50 ₽'));   // 1234.5
console.log(parsePrice('1.234,56 €'));   // 1234.56
console.log(parsePrice('12,5 €'));       // 12.5
console.log(parsePrice('99.90'));        // 99.9
console.log(parsePrice('1.234'));        // 1234 (точка как разделитель тысяч)
console.log(parsePrice('-15.00 USD'));   // -15
console.log(parsePrice('Бесплатно'));    // null
console.log(parsePrice(''));             // null
```

**Ограничения:** строка вида `"1.234"` трактуется как 1234, а не 1.234, потому что после разделителя три цифры. Это соответствует большинству форматов тысяч, но для каких-то локалей может быть неверно. Если в ваших данных такие случаи встречаются, лучше передавать локаль явно.
