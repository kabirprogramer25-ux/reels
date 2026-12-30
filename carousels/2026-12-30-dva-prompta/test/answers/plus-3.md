```javascript
/**
 * Парсит цену из строки и возвращает число.
 *
 * Поддерживает:
 *  - пробелы-разделители тысяч (обычные, неразрывные, узкие)
 *  - запятую или точку как десятичный разделитель
 *  - валютные обозначения и текст вокруг числа
 *  - отрицательные значения
 *
 * @param {string} input
 * @returns {number} Число или NaN, если цену распознать не удалось.
 */
function parsePrice(input) {
  if (typeof input !== 'string') return NaN;

  // Убираем все виды пробелов, включая неразрывные (U+00A0) и узкие (U+202F)
  const compact = input.replace(/[\s\u00A0\u202F]/g, '');

  // Берём первое число: необязательный минус, цифра, затем цифры и разделители
  const match = compact.match(/-?\d[\d.,]*/);
  if (!match) return NaN;

  // Убираем разделители в конце (например, точку из "сом.")
  const num = match[0].replace(/[.,]+$/, '');

  const lastComma = num.lastIndexOf(',');
  const lastDot = num.lastIndexOf('.');
  const decIdx = Math.max(lastComma, lastDot);

  let normalized;
  if (decIdx === -1) {
    normalized = num;
  } else {
    const sep = num[decIdx];
    const sepCount = num.split(sep).length - 1;
    const otherSep = sep === ',' ? '.' : ',';

    if (sepCount > 1 && !num.includes(otherSep)) {
      // Только разделители тысяч, например "1.299.000" или "1,299,000"
      normalized = num.replace(/[.,]/g, '');
    } else {
      // Последний разделитель — десятичный, остальные — тысячные
      const intPart = num.slice(0, decIdx).replace(/[.,]/g, '');
      const fracPart = num.slice(decIdx + 1).replace(/[.,]/g, '');
      normalized = `${intPart}.${fracPart}`;
    }
  }

  return parseFloat(normalized);
}

// Примеры
console.log(parsePrice('1 299,90 сом.')); // 1299.9
console.log(parsePrice('1\u00A0299,90 сом.')); // 1299.9 (неразрывный пробел)
console.log(parsePrice('1,234.56 $'));    // 1234.56
console.log(parsePrice('1.299.000 сум')); // 1299000
console.log(parsePrice('-500 сом'));      // -500
console.log(parsePrice('100'));           // 100
console.log(parsePrice('Бесплатно'));     // NaN
```

Функция считает последний встреченный разделитель (`,` или `.`) десятичным, а остальные разделители считает тысячными. Если разделитель встречается несколько раз и других нет (например, `1.299.000`), он трактуется как разделитель тысяч. Единственная неоднозначность: строка вида `1.299` (одна точка и три цифры после неё) будет прочитана как 1.299, а не как 1299. Если в ваших данных такие случаи встречаются, их нужно обрабатывать отдельно, зная локаль источника.
