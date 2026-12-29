"""Groups the lines of script.md into recordings per speaker (plan.json): ids in order, text joined by an empty line."""
import json, re
V = dict(N='3Tp5mYhT9wrfnry9pzvV', juno='wSqOdjeNqDrHcoK0zorF', kid='loY1uopAz31XyhAEhNSa', leo='ujcXHLWtGPYXnqBoMBgg', leokid='XjGYkUkzth8BPs29fmcV', mum='4qGY1svUBZLI7l8Ei9WW', dad='VjgsT5aF5XmdS15rVG4F', grandma='vFLqXa8bgbofGarf6fZh', champ='ljo9gAlSqKOvF6D8sOsX', smith='MKlLqCItoCkvdhrxgtLv', oldman='fGIZlgPQ75MMlvQ6WxgY', cashier='NoOVOzCQFLOvtsMoNcdT', lady='RU8huomG1ebFQW6nNko3', guard='mSOmKHC6GZcZbSTGlqHO', host='mKoqwDP2laxTdq1gEgU6', crowd='eadgjmk4R4uojdsheG9t')
L = [l.rstrip('\n').split(' | ', 2) for l in open('script.md') if re.match(r'[a-p]\d\d \| ', l)]; P = []
for w in dict.fromkeys(q[1] for q in L):
    cur = None
    for i, who, t in L:
        if who != w: continue
        if cur is None or len(cur['prompt']) + len(t) > (1000 if w == 'N' else 760): cur = dict(who=w, voice=V[w], ids=[], prompt=''); P.append(cur)
        cur['ids'].append(i); cur['prompt'] += ('\n\n' if cur['prompt'] else '') + t
json.dump(P, open('plan.json', 'w'), ensure_ascii=False, indent=1)
if __name__ == '__main__':
    print(len(L), 'lines', len(P), 'recordings')
    for k, p in enumerate(P): print(f"#### {k} {p['who']} {p['voice']} {p['ids'][0]}-{p['ids'][-1]} {len(p['prompt'])}\n{p['prompt']}")
