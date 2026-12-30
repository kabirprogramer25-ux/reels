```javascript
/**
 * Извлекает числовое значение цены из строки.
 *
 * Поддерживает:
 *  - символы валют и любой текст вокруг числа ("$", "€", "₽", "руб.", "от")
 *  - пробелы и неразрывные пробелы как разделители разрядов ("1 234,56")
 *  - запятую или точку как десятичный разделитель
 *  - группы разрядов через точку или запятую ("1.234.567", "1,234,567")
 *
 * @param {string|number} value
 * @returns {number|null} число или null, если цену извлечь не удалось
 */
function parsePrice(value) {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null;
  }
  if (typeof value !== 'string') {
    return null;
  }

  const negative = value.includes('-');

  // Оставляем только цифры и разделители; пробелы, символы валют и текст удаляем
  let s = value.replace(/[^\d.,]/g, '');

  const lastDot = s.lastIndexOf('.');
  const lastComma = s.lastIndexOf(',');

  if (lastDot !== -1 && lastComma !== -1) {
    // Есть оба разделителя: последний из них десятичный, остальные — разряды
    const decimalSep = lastDot > lastComma ? '.' : ',';
    const thousandSep = decimalSep === '.' ? ',' : '.';
    s = s.split(thousandSep).join('').replace(decimalSep, '.');
  } else if (lastDot !== -1 || lastComma !== -1) {
    // Только один вид разделителя
    const sep = lastDot !== -1 ? '.' : ',';
    const count = s.split(sep).length - 1;
    const digitsAfter = s.length - s.lastIndexOf(sep) - 1;

    if (count > 1 || digitsAfter === 3) {
      // Несколько разделителей или ровно 3 цифры после — это разряды тысяч
      s = s.split(sep).join('');
    } else {
      // Иначе — десятичный разделитель
      s = s.replace(sep, '.');
    }
  }

  if (s === '') {
    return null;
  }

  const num = Number(s);
  if (!Number.isFinite(num)) {
    return null;
  }

  return negative ? -num : num;
}

module.exports = parsePrice;
```

**Примеры:**

```javascript
parsePrice('1 234,56 ₽');      // 1234.56
parsePrice('$1,234.56');       // 1234.56
parsePrice('€ 12,5');          // 12.5
parsePrice('1.234.567 руб.');  // 1234567
parsePrice('от 500 р.');       // 500
parsePrice(' 99.90 USD ');     // 99.9
parsePrice(42);                // 42
parsePrice('Бесплатно');       // null
parsePrice('');                // null
```

**Замечание о неоднозначности:** строка вида `"1.234"` или `"1,234"` может означать и 1.234, и 1234. Функция трактует три цифры после одиночного разделителя как разряды тысяч (`1234`). Если в ваших данных цены всегда с копейками из двух знаков, можно изменить условие `digitsAfter === 3` на `digitsAfter > 2`, но тогда `"1,234"` станет 1.234.
