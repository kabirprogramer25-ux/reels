# Голоса: RHVoice «Елена» (GPL v3), высота и тембр меняются обработкой. Запуск из папки сцены: python3 say.py
import os,subprocess,wave,json,numpy as np
import rhvoice_wrapper.rhvoice_bindings as b
_C=b.CDLL;b.CDLL=lambda n,*a,**k:_C(os.fsdecode(n) if isinstance(n,bytes) else n,*a,**k)
from rhvoice_wrapper import TTS
# имя: (текст, высота, темп, доп. фильтры)
ROB='chorus=.6:.8:14|21:.35|.3:.3|.4:2|1.3,'
L={'f1':('Это директор! Срочно оплати счёт. Сорок тысяч сомони!',.70,1.16,'acrusher=bits=9:mix=.25,'),
 's1':('Стоп! Сначала проверю.',1.28,1.06,ROB),
 'f2':('Ага. Точно.',.70,1.0,'acrusher=bits=9:mix=.25,'),
 's2':('Проверил! Перевожу.',1.28,1.06,ROB),
 'd1':('Какой перевод? Я сплю!',.80,1.0,'highpass=f=250,lowpass=f=3600,'),
 's3':('А вы точно директор?',1.28,1.0,ROB),
 'n1':('Не проверяй в том же письме. Позвони сам, по номеру, который знаешь.',1,1.10,'')}
t=TTS(threads=1);E={}
TR="silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
for k,(s,pi,te,fx) in L.items():
  t.to_file(filename=f'voice/r.wav',text=s,voice='elena',format_='wav')
  subprocess.run(['ffmpeg','-y','-loglevel','error','-i','voice/r.wav','-af',f'{TR},aresample=48000,asetrate={int(48000*pi)},aresample=48000,atempo={te/pi:.3f},{fx}highpass=f=85,equalizer=f=3200:t=q:w=1:g=3,acompressor=threshold=-20dB:ratio=3,loudnorm=I=-15:TP=-2,aresample=48000','-ac','1',f'voice/{k}.wav'],check=True)
  w=wave.open(f'voice/{k}.wav');a=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
  e=np.array([np.sqrt((a[i:i+1600]**2).mean()) for i in range(0,len(a),1600)]);e/=e.max();E[k]=[round(float(v),2) for v in e]
  print(k,round(len(a)/48000,2),s,[round(i/30,2) for i in range(1,len(e)) if e[i]>.12>=e[i-1]])
json.dump(E,open('voice/env.json','w'));os.remove('voice/r.wav');t.join()
