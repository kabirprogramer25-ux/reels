const d = new Date('2027-01-05')
console.log(
  d.toLocaleDateString('ru-RU', {
    timeZone: 'UTC'
  })
)
