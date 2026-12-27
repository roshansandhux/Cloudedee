"""python3 fetch.py status.json : save finished clips under their short names (session id -> name)."""
import sys,json,subprocess
M={'4qyq3xdh1URnrpYWI4p0':'nb','fqB4cTU5MXpvYAfwgVNu':'nc','Yz3yqXMYGPYo2tScz9CL':'nd','MtqLbGn7Jrv46M3nTqAF':'ne','7DULieTW5VBXIpnDRJV1':'nf','4h87o8edlq9UoeNOmz8u':'ng','iEVTo9FF4oWDZYALvl2L':'ni','ozsO3Oxbbbib51BubLSx':'y1','6QiGPxZzHQvEzf5Gx1d9':'y2','Msr3XSFWWpcR6x5K9uDc':'y3','p2c28wMtOD5ws5q5FN8n':'glo','rMvMChXI1dCZ3oCFjpzA':'law','eBsX4XxWVXZRVOpY3vnR':'max'}
for a in sys.argv[2:]: s,n=a.split('=');M[s]=n
d=json.load(open(sys.argv[1]));print(d.get('all_completed'),d.get('status_counts'))
for l in d['generation_links']:
    u=l['download_url']
    for s,n in M.items():
        if s in u: subprocess.run(['curl','-sSf','-o',n+'.mp3',u],check=True);print(n)
