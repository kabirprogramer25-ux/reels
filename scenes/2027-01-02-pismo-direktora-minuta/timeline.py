# Хронометраж: реплики по кадрам комикса с паузами -> timeline.json (читают main.js и audio.py). Запуск после say.py
import json
E=json.load(open('voice/env.json'));d={k:len(v)/30 for k,v in E.items()}
P=[[('f1',.12)],[('n1',.3),('s1',.6)],[('s2',.3),('f2',.25)],[('s3',.3),('f3',.25),('s9',.3),('f6',.2),('s4',.3)],[('s5',.3),('f4',1.0),('s0',.25)],[('d1',1.0),('s6',.2)],[('d2',.3),('s7',.2),('d3',.75)],[('n2',.35),('n3',.35),('n4',.25)],[('n5',.35),('n6',.25),('f5',.75),('s8',.3)]]
tail=[.3,.3,.45,.3,.35,.95,.35,.5,.45]
Q={};S=[];t=0
for c,e in zip(P,tail):
  S.append(round(t,2))
  for k,g in c:t+=g;Q[k]=round(t,2);t+=d[k]
  t+=e
ZO=round(t,2);T=dict(Q=Q,S=S,ZO=ZO,DUR=round(ZO+2.0,1));json.dump(T,open('timeline.json','w'));print(T)
