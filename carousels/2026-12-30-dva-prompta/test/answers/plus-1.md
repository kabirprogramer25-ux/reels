```javascript
/**
 * Парсит цену из строки вида "1 299,90 сом." и возвращает число.
 * Пробелы (включая неразрывные) считаются разделителями тысяч,
 * запятая или точка — десятичным разделителем.
 *
 * @param {string} input
 * @returns {number} число или NaN, если цену не удалось распознать
 */
function parsePrice(input) {
  if (typeof input !== 'string') return NaN;

  // Убираем все виды пробелов: обычный, неразрывный (\u00A0), узкий неразрывный (\u202F)
  const s = input.replace(/[\s\u00A0\u202F]/g, '');

  // Ищем первое число (с необязательным минусом); валюта и прочий текст отбрасываются
  const match = s.match(/-?\d[\d.,]*/);
  if (!match) return NaN;

  const num = match[0];
  const lastIdx = Math.max(num.lastIndexOf('.'), num.lastIndexOf(','));

  // Разделителей нет — целое число
  if (lastIdx === -1) return Number(num);

  const sep = num[lastIdx];
  const sepCount = num.split(sep).length - 1;

  // Если разделитель повторяется (1.299.000), это разделитель тысяч
  if (sepCount > 1) return Number(num.replaceAll(sep, ''));

  // Иначе последний разделитель — десятичный
  const intPart = num.slice(0, lastIdx).replace(/[.,]/g, '');
  const fracPart = num.slice(lastIdx + 1);
  return Number(`${intPart}.${fracPart}`);
}

// Примеры
console.log(parsePrice('1 299,90 сом.'));          // 1299.9
console.log(parsePrice('1 299 сом.'));             // 1299
console.log(parsePrice('1\u00A0299,90 сом.'));     // 1299.9
console.log(parsePrice('-150,5 сом.'));            // -150.5
console.log(parsePrice('1.299.000,50 сом.'));      // 1299000.5
console.log(parsePrice('бесплатно'));              // NaN
```

Функция убирает пробелы, находит число, а последний разделитель (запятую или точку) считает десятичным. Если разделитель встречается несколько раз, например `1.299.000`, он трактуется как разделитель тысяч.

Есть одна неоднозначность: строка `"1,299"` будет распознана как `1.299`, а не `1299`. Если в вашем формате запятая никогда не используется как разделитель тысяч, всё в порядке. В противном случае стоит привязать формат к конкретному источнику данных.
