import os,subprocess,wave,numpy as np
import rhvoice_wrapper.rhvoice_bindings as b
_C=b.CDLL;b.CDLL=lambda n,*a,**k:_C(os.fsdecode(n) if isinstance(n,bytes) else n,*a,**k)
from rhvoice_wrapper import TTS
L=['У тебя пятое января. А у клиента четвёртое!','Код один и тот же. Меняем только часовой пояс.','Дату без времени Джава скрипт читает как полночь по Гринвичу.','А в Нью-Йорке в этот момент ещё вчера!','Лечится одной настройкой: показывай дату тоже по Гринвичу.','Проверь свой код: запусти его с поясом Нью-Йорка.']
t=TTS(threads=1)
TR="silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
for i,s in enumerate(L,1):
  t.to_file(filename=f'voice/r{i}.wav',text=s,voice='elena',format_='wav')
  subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'voice/r{i}.wav','-af',TR+',atempo=1.08,highpass=f=90,equalizer=f=3200:t=q:w=1:g=3,acompressor=threshold=-20dB:ratio=3,loudnorm=I=-15:TP=-2,aresample=48000','-ac','1',f'voice/v{i}.wav'],check=True)
  w=wave.open(f'voice/v{i}.wav');print(i,round(w.getnframes()/48000,2),s)
t.join()
