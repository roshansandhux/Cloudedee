"""Downloads the Sketchfab models used here (models/ is not in git). Credits: credits.md"""
import os,subprocess
H=os.path.dirname(os.path.abspath(__file__));os.makedirs(H+'/models',exist_ok=True)
IDS={'rex':'3f39bdd3b5ee4e9494700c6addf51c23','ptero':'cfc9ae11a807447dbcaece3753ded59f','raptor':'8f1744af7b0847a2aabe3df90be802f0','cars':'20f9af9b8a404d5cb022ac6fe87f21f5','trees':'51cae4a194344e8bbfbd0a4cff205f76','town':'edd1c604e1e045a0a2a552ddd9a293e6'}
out=[]
for n,i in IDS.items():
    if not os.path.exists(f'{H}/models/{n}.glb'):
        subprocess.run(['node',H+'/../../scripts/sketchfab.mjs','download',i,H+'/models'],check=True);os.rename(f'{H}/models/{i}.glb',f'{H}/models/{n}.glb')
