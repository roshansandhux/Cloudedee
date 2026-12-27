import sys,json,subprocess,os
M=dict(zip("wQN9GHHyVNvw4nkClXMQ 5pFvrjIAMD2nVOpne2LI 1jteu3FEcfKgRzlyN9Nd cuC4cBYEUCNuI2Fbq747 PZwIPuMTaLWfkYcGkGGg sUiux2dcPSa44cx0ZDws sAiRVuzOfgtUccpHCTgv YajXUDBvkCAx6ciuR0gI 0ZAHGf1TnqjES1zRtj3n fgs4qAyeSqaY7NaB4MSt B9H3IrRemzc8Vr92jeYS 1gwN0c7rjsZp60tTVLAj ASP4KRCj0pYo6JsrNma8 mpvvhYnoW3fvGnaAKX1B UD1D0hRQifa72l3o7rZx 5RxjzktdCY2SmXEgpljb".split(),"na nb nc nd ne nf ng nh ni nj nk y1 y2 glo pym fos".split()))
os.chdir(os.path.dirname(os.path.abspath(__file__)))
d=json.load(open(sys.argv[1]));print(d.get('all_completed'),d.get('status_counts'))
for l in d['generation_links']:
    for s,n in M.items():
        if s in l['download_url']: subprocess.run(['curl','-sSf','-o',n+'.mp3',l['download_url']],check=True);print(n,end=' ')
