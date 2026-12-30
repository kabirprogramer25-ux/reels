```javascript
function parsePrice(text) {
  if (typeof text !== 'string') return null;

  // Берём первую числовую часть: цифры, разделённые пробелами, точками или запятыми
  const match = text.match(/\d[\d\s.,\u00A0\u202F]*\d|\d/);
  if (!match) return null;

  // Убираем все виды пробелов (включая неразрывные)
  const s = match[0].replace(/[\s\u00A0\u202F]/g, '');

  // Дробная часть: точка или запятая перед последними двумя цифрами в конце строки
  let intPart = s;
  let fracPart = '';
  const dec = s.match(/^(.*\d)[.,](\d{2})$/);
  if (dec) {
    intPart = dec[1];
    fracPart = dec[2];
  }

  // Все оставшиеся точки и запятые — разделители тысяч
  intPart = intPart.replace(/[.,]/g, '');

  const num = Number(fracPart ? `${intPart}.${fracPart}` : intPart);
  return Number.isFinite(num) ? num : null;
}

// Примеры
console.log(parsePrice("1 299,90 сом."));  // 1299.9
console.log(parsePrice("12.500"));          // 12500
console.log(parsePrice("по запросу"));      // null
console.log(parsePrice("12,50"));           // 12.5
console.log(parsePrice("1.299.900"));       // 1299900
console.log(parsePrice("12,500.00"));       // 12500
```

Функция возвращает `null`, если в строке нет цифр или вход не строка, и никогда не возвращает `NaN`.

Одно замечание по правилу: я следовал ему буквально, то есть дробной считается только часть из ровно двух цифр. Значит, `"1,5"` даст `15`, а не `1.5`. Если у поставщиков встречаются цены с одним знаком после запятой, стоит разрешить для дробной части одну или две цифры (`[.,](\d{1,2})$`). Тогда `"12.500"` всё равно останется `12500`, но `"12.5"` станет `12.5`. Скажите, если нужно поменять.
