Вот функция, которая извлекает число из строки с ценой. Она убирает валютные знаки и пробелы, понимает разделители тысяч и дробной части в обоих форматах (`1 234,56` и `1,234.56`) и возвращает `null`, если число не найдено.

```javascript
/**
 * Парсит цену из строки и возвращает число.
 *
 * Примеры:
 *   parsePrice("1 234,56 ₽")   -> 1234.56
 *   parsePrice("$1,234.56")    -> 1234.56
 *   parsePrice("1.234.567 руб") -> 1234567
 *   parsePrice("1,000")        -> 1000
 *   parsePrice("99.90 EUR")    -> 99.9
 *   parsePrice("-50 руб.")     -> -50
 *   parsePrice("бесплатно")    -> null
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

  // Минус считается отрицательным знаком, если стоит перед первой цифрой
  const negative = /^\D*-/.test(input);

  // Оставляем только цифры и разделители (убирает пробелы, NBSP, валюту, буквы)
  const s = input.replace(/[^\d.,]/g, '');
  if (!/\d/.test(s)) {
    return null;
  }

  const lastDot = s.lastIndexOf('.');
  const lastComma = s.lastIndexOf(',');
  const lastIdx = Math.max(lastDot, lastComma);

  let intPart = s;
  let fracPart = '';

  if (lastIdx !== -1) {
    const sep = s[lastIdx];
    const sepCount = s.split(sep).length - 1;
    const otherSepPresent = sep === '.' ? lastComma !== -1 : lastDot !== -1;
    const tail = s.slice(lastIdx + 1);

    // Разделитель считается дробным, если:
    //  - встречаются оба разделителя ("1.234,56"), или
    //  - он встречается один раз и после него не ровно 3 цифры ("12.5", "99,90")
    // Иначе (например, "1,000" или "1.234.567") это разделитель тысяч.
    const isDecimal = otherSepPresent || (sepCount === 1 && tail.length !== 3);

    if (isDecimal) {
      intPart = s.slice(0, lastIdx);
      fracPart = tail;
    }
  }

  // Удаляем разделители тысяч из целой части
  intPart = intPart.replace(/[.,]/g, '');

  const normalized = fracPart ? `${intPart}.${fracPart}` : intPart;
  const value = Number(normalized);

  if (!Number.isFinite(value)) {
    return null;
  }

  return negative ? -value : value;
}
```

Несколько замечаний:

- **Неоднозначность формата.** Строка вида `1,000` или `1.500` может означать и 1000 (тысяча), и 1.0 (дробное число). Функция считает разделитель тысячами, если после него ровно три цифры. Если в вашем проекте цены всегда в одном формате, например с копейками через точку, упростите логику под него.
- **Нет проверки валюты.** Функция не сверяет валюту, она только извлекает число.
- **Больше примеров.** Если нужны другие особые случаи, например диапазоны `100–200 ₽` или текст вида `от 500 руб.`, скажите, и я добавлю их обработку.
