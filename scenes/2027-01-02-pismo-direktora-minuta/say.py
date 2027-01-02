# Голоса: RHVoice. Мужские роли: мужской голос (Aleksandr), стажёр и диктор: «Елена». Запуск из папки сцены: python3 say.py
import os,subprocess,wave,json,sys,numpy as np
import rhvoice_wrapper.rhvoice_bindings as b
_C=b.CDLL;b.CDLL=lambda n,*a,**k:_C(os.fsdecode(n) if isinstance(n,bytes) else n,*a,**k)
from rhvoice_wrapper import TTS
# роль: (голос, высота, темп, фильтры)
R={'f':('aleksandr',.90,1.10,'aecho=.8:.5:38:.22,'),            # мошенник: низкий, с эхом
   'd':('aleksandr',1.07,1.08,''),                              # директор
   's':('elena',1.16,1.06,'chorus=.7:.8:12:.25:.3:1.5,'),      # стажёр
   'n':('elena',1,1.08,'')}                                     # диктор
L={'f1':'Это директор! Срочно оплати счёт. Сорок тысяч сомони!',
 'n1':'Первое января, три часа ночи. В офисе только ИИ-стажёр.','s1':'Письмо от директора! Мне доверяют!',
 's2':'Стоп! Сначала проверю. Вы точно директор?','f2':'Ага. Точно.',
 's3':'А докажите!','f3':'Там же подпись: директор.','s9':'А почему так срочно?','f6':'Потому что срочно!','s4':'Логично! Не поспоришь.',
 's5':'Проверил! Перевожу!','f4':'Молодец! Премию дам. Завтра.',
 's0':'Ура! Я сотрудник года!',
 'd1':'Какой перевод? Я сплю!','s6':'А вы точно директор?',
 'd2':'Я же тебя на работу брал!','s7':'Все мошенники так говорят. До свидания!',
 'd3':'Алло? Алло!',
 'n2':'В чём ошибка? Он спросил у мошенника, мошенник ли он.','n3':'Запомни три правила. Первое: торопят? Остановись.','n4':'Второе: смотри на адрес, а не на имя.',
 'n5':'Третье: позвони сам, по номеру, который знаешь.','n6':'А ИИ-агенту не давай платить без твоего согласия.',
 'f5':'Это снова директор!','s8':'Сейчас перезвоню!'}
t=TTS(threads=1);E={}
TR="silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
for k,s in L.items():
  v,pi,te,fx=R[k[0]]
  t.to_file(filename='voice/r.wav',text=s.replace('ИИ-','И-И '),voice=v,format_='wav')
  subprocess.run(['ffmpeg','-y','-loglevel','error','-i','voice/r.wav','-af',f'{TR},aresample=48000,asetrate={int(48000*pi)},aresample=48000,atempo={te/pi:.3f},{fx}highpass=f=80,equalizer=f=3200:t=q:w=1:g=3,acompressor=threshold=-20dB:ratio=3,loudnorm=I=-15:TP=-2,aresample=48000','-ac','1',f'voice/{k}.wav'],check=True)
  w=wave.open(f'voice/{k}.wav');a=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
  e=np.array([np.sqrt((a[i:i+1600]**2).mean()) for i in range(0,len(a),1600)]);e/=e.max();E[k]=[round(float(x),2) for x in e]
  print(k,round(len(a)/48000,2),s,[round(i/30,2) for i in range(1,len(e)) if e[i]>.12>=e[i-1]])
json.dump(E,open('voice/env.json','w'));os.remove('voice/r.wav');t.join()
