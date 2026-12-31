"""Groups the lines of script.md into recordings per speaker (plan.json): ids in order, text joined by an empty line."""
import json, re
V = dict(N='3Tp5mYhT9wrfnry9pzvV', juno='wSqOdjeNqDrHcoK0zorF', leo='ujcXHLWtGPYXnqBoMBgg', grandma='vFLqXa8bgbofGarf6fZh', grandpa='MKlLqCItoCkvdhrxgtLv', mum='4qGY1svUBZLI7l8Ei9WW', dad='VjgsT5aF5XmdS15rVG4F', champ='ljo9gAlSqKOvF6D8sOsX', driver='npn5fJ8Sac9GFMk0HIAF', math='fGIZlgPQ75MMlvQ6WxgY', prof='8JCUMl9Ev0c6NwL19LvI', yodel='0Dh7kNo8yRiNwU8UuOH0', music='NoOVOzCQFLOvtsMoNcdT', coach='mSOmKHC6GZcZbSTGlqHO', reporter='tnVKC6NjwhdRxoQIfKue', host='mKoqwDP2laxTdq1gEgU6', chess='OLapzOL4GdEnp4VnFKYr', principal='hV91VPmlF7L7aA3ZJn7y')
L = [l.rstrip('\n').split(' | ', 2) for f in ('script.md',) for l in open(f) if re.match(r'[a-l]\d\d \| ', l)]; P = []
for w in dict.fromkeys(q[1] for q in L):
    cur = None
    for i, who, t in L:
        if who != w: continue
        if cur is None or len(cur['prompt']) + len(t) > (1000 if w == 'N' else 800): cur = dict(who=w, voice=V[w], ids=[], prompt=''); P.append(cur)
        cur['ids'].append(i); cur['prompt'] += ('\n\n' if cur['prompt'] else '') + t
json.dump(P, open('plan.json', 'w'), ensure_ascii=False, indent=1)
if __name__ == '__main__':
    print(len(L), 'lines', len(P), 'recordings', sum(len(p['prompt']) for p in P), 'characters', sum(len(re.sub(r'\[.*?\]','',t).split()) for i,w,t in L if i[0]!='s'),'words long')
    for k, p in enumerate(P): print(f"#### {k} {p['who']} {p['voice']} {p['ids'][0]}-{p['ids'][-1]} {len(p['prompt'])}\n{p['prompt']}")
