#!/bin/sh
# sh run.sh > out.txt
node -v
for f in date fix mirror; do for z in Asia/Dushanbe Europe/Moscow Europe/London America/New_York America/Los_Angeles; do printf '%s %s: ' $f $z; TZ=$z node $f.js; done; done
for z in Asia/Dushanbe America/New_York; do printf 'момент %s: ' $z; TZ=$z node -e "console.log(new Date('2027-01-05').toLocaleString('ru-RU'))"; done
