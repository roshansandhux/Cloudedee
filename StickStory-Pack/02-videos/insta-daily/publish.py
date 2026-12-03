# Publish one day's Instagram queue with Composio.  Usage: python3 publish.py YYYY-MM-DD [--dry-run]
# Queue: /home/user/Cloudedee/deliverables/insta/queue/<date>/manifest.json =
#   {"items": [{"id": "r002", "kind": "reel"|"post", "file": "<abs path>", "caption": "...", "thumb_offset_ms": 9000}, ...]}
# Order: posts are published in manifest order. Safe retries: creating a CONTAINER may be retried (nothing is public yet);
# PUBLISH is called once per container – if it reports success the item is done; a failed publish is retried only with a
# NEW container after checking the item is not already on the profile (caption match).
import json, os, subprocess, sys, time
# Brands: finnomics (default) and nestcare (--brand nestcare). Each has its own Composio account, queue folder and ledger.
BRANDS = {
 'finnomics': {'account': 'instagram_sonly-vare', 'ig': '29016645754674059', 'username': 'finnomics_yt', 'base': '/home/user/Cloudedee/deliverables/insta/queue', 'ledger': 'ledger.json'},
 'nestcare': {'account': 'mynestcare', 'ig': None, 'username': None, 'base': '/home/user/Cloudedee/deliverables/nestcare/queue', 'ledger': 'ledger-nestcare.json'},
}
BRAND = sys.argv[sys.argv.index('--brand') + 1] if '--brand' in sys.argv else 'finnomics'
CFG = BRANDS[BRAND]; BASE = CFG['base']
LEDGER = os.path.join(os.path.dirname(os.path.abspath(__file__)), CFG['ledger'])
IG = CFG['ig']
ENVP = dict(os.environ, PATH=os.path.expanduser('~/.local/bin') + ':' + os.environ.get('PATH', ''))

def cx(slug, args):
    r = subprocess.run(['composio', 'execute', slug, '--account', CFG['account'], '-d', json.dumps(args)], capture_output=True, text=True, env=ENVP, timeout=900)
    out = r.stdout.strip()
    try: return json.loads(out[out.index('{'):])
    except Exception: return {'successful': False, 'error': (out + r.stderr)[-800:]}

def recent_captions(n=10):
    d = cx('INSTAGRAM_GET_USER_MEDIA', {'limit': n}); items = (d.get('data') or {}).get('data', []) if d.get('successful') else []
    return {(m.get('caption') or '')[:80]: m for m in items}

def publish_item(it):
    already = recent_captions()
    if it['caption'][:80] in already:
        m = already[it['caption'][:80]]; return {'ok': True, 'media_id': m['id'], 'permalink': m.get('permalink'), 'note': 'already live'}
    for attempt in range(3):
        a = {'ig_user_id': IG, 'caption': it['caption']}
        if it['kind'] == 'reel': a.update(video_file=it['file'], media_type='REELS', share_to_feed=True, thumb_offset=int(it.get('thumb_offset_ms', 3000)))
        else: a.update(image_file=it['file'])
        c = cx('INSTAGRAM_POST_IG_USER_MEDIA', a)
        if not c.get('successful'): print('  container failed:', str(c.get('error'))[:200]); time.sleep(20 * (attempt + 1)); continue
        cid = c['data']['id']
        p = cx('INSTAGRAM_POST_IG_USER_MEDIA_PUBLISH', {'ig_user_id': IG, 'creation_id': cid, 'max_wait_seconds': 300, 'poll_interval_seconds': 5})
        if p.get('successful'):
            mid = p['data']['id']; time.sleep(3); live = recent_captions(5); m = live.get(it['caption'][:80], {})
            return {'ok': True, 'media_id': mid, 'permalink': m.get('permalink')}
        print('  publish failed:', str(p.get('error'))[:300]); time.sleep(30)
        if it['caption'][:80] in recent_captions(): m = recent_captions()[it['caption'][:80]]; return {'ok': True, 'media_id': m['id'], 'permalink': m.get('permalink')}
    return {'ok': False}

def resolve_account():
    global IG
    d = cx('INSTAGRAM_GET_USER_INFO', {})
    if not d.get('successful'): print('ACCOUNT NOT CONNECTED for', BRAND, str(d.get('error'))[:200]); sys.exit(2)
    u = d['data'].get('username'); print('account:', u, d['data'].get('id'))
    if CFG['username'] and u != CFG['username']: print('WRONG ACCOUNT – expected', CFG['username']); sys.exit(2)
    IG = IG or d['data']['id']

def main():
    day = sys.argv[1]
    resolve_account(); dry = '--dry-run' in sys.argv
    man_p = f'{BASE}/{day}/manifest.json'; man = json.load(open(man_p))
    led = json.load(open(LEDGER)); res = man.setdefault('results', {})
    for it in man['items']:
        if res.get(it['id'], {}).get('ok'): print(it['id'], 'already done'); continue
        assert os.path.exists(it['file']), it['file']
        print('publishing', it['id'], it['kind'], '...', flush=True)
        if dry: print('  (dry run)', it['caption'][:60]); continue
        r = publish_item(it); res[it['id']] = r; print(' ', r, flush=True)
        json.dump(man, open(man_p, 'w'), indent=1, ensure_ascii=False)
        if r['ok']:
            for e in led['items']:
                if e['id'] == it['id']: e.update(status='published', published=day, permalink=r.get('permalink'), media_id=r['media_id'])
            json.dump(led, open(LEDGER, 'w'), indent=1, ensure_ascii=False)
    bad = [i['id'] for i in man['items'] if not res.get(i['id'], {}).get('ok')]
    print('DONE', day, 'failed:' if bad else 'all published', bad if bad else ''); sys.exit(1 if bad and not dry else 0)

if __name__ == '__main__': main()
