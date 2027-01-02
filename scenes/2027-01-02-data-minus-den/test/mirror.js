// Обратная ловушка: местная полночь 5 января и toISOString()
const d = new Date(2027, 0, 5)
console.log(d.toISOString().slice(0, 10))
