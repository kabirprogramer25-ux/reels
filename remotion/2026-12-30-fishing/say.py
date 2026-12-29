import subprocess,json,wave,numpy as np
from rhvoice_wrapper import TTS
L=['Пришло такое сообщение? Не нажимай.','Раз. Торопят и пугают.','Два. Незнакомый отправитель.','Три. Странный адрес ссылки.','Четыре. Просят код из СМС.','Это фишинг. Закрой сообщение и сам открой приложение банка.']
t=TTS(threads=1);o=[]
TR="silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
for i,s in enumerate(L,1):
  t.to_file(filename=f'vo/r{i}.wav',text=s,voice='elena',format_='wav')
  subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'vo/r{i}.wav','-af',TR+',atempo=1.06,highpass=f=90,equalizer=f=3200:t=q:w=1:g=3,acompressor=threshold=-20dB:ratio=3,loudnorm=I=-15:TP=-2,aresample=48000','-ac','1',f'vo/v{i}.wav'],check=True)
  w=wave.open(f'vo/v{i}.wav');a=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;e=np.array([np.sqrt((a[k:k+1600]**2).mean()) for k in range(0,len(a),1600)]);e/=e.max()
  print(i,round(len(a)/48000,2),s,[round(k/30,2) for k in range(1,len(e)) if e[k]>.12>=e[k-1]])
t.join()
