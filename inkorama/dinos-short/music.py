"""Score for the Short, cut from the project's own tunes. -> out/score.wav"""
import os;H=os.path.dirname(os.path.abspath(__file__));s=open(H+'/../dinos/music.py').read()
import re;s=re.sub(r'(?m)^plan=.*$',"plan=[('a1','curious'),('b1','tension'),('b10','muzak'),('g2','silly')]",s)
exec(compile(s,__file__,'exec'))
