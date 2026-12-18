import json, collections, itertools, re, html

ROOT = '/home/claude/editorial_dept/draft/'
d = json.load(open('/home/claude/shots/data.json'))
T6 = ['영어팀', '수학팀', '음악팀', '체육팀', '한문보건팀', '정보실업팀']
TF = ['TF1', 'TF2', 'TF3', 'TF4', 'TF5', 'TF6']
TFN = {'TF1': '교사·만족도', 'TF2': 'AX·CMS', 'TF3': '예비교원', 'TF4': '프로세스', 'TF5': '품질·심사', 'TF6': '신규 사업'}
pool = d['pool']
subs = {s['세부과제 번호']: s for s in d['subs']}
tasks = {t['과제 번호']: t for t in d['tasks']}
K = {'s': ('제안', '제안 묶음', 'Claude 제안'), 'g': ('GPT 제안', 'GPT 제안 묶음', 'GPT 제안')}
STG = ['기획', '개발·제작', '적용·오픈', '검증·운영·정착']

def tshort(tid):
    t = tasks.get(tid, {})
    return t.get('짧은 이름') or t.get('전략 과제') or tid

out = {'k': {}, 'subs': {}, 'strat': {}}
for tid in sorted(tasks):
    out['strat'][tid] = tshort(tid)
used_subs = sorted({x['세부 추진 과제 번호'] for x in pool})
for sid in used_subs:
    s = subs.get(sid, {})
    out['subs'][sid] = {'n': s.get('짧은 이름') or s.get('세부과제') or sid, 'dp': s.get('주관 부서', ''),
                        'items': [[x['항목 번호'], x['과목·TFT'], x['할 일']] for x in pool if x['세부 추진 과제 번호'] == sid]}

for k, (kind, col, label) in K.items():
    G = [g for g in d['groups'] if g['구분'] == kind]
    gid = {g['묶음 번호']: g for g in G}
    bars = collections.defaultdict(list)
    for b in d['gbars']:
        if b['묶음 번호'] in gid:
            bars[b['묶음 번호']].append(b)
    items_of = collections.defaultdict(list)
    for x in pool:
        items_of[x[col]].append(x['항목 번호'])
    groups = []
    for g in G:
        bs = sorted(bars[g['묶음 번호']], key=lambda b: (int(b['시작 월(1~36)'] or 0), int(b['순서'] or 0)))
        groups.append({'id': g['묶음 번호'], 'sid': g['세부 추진 과제 번호'], 'n': g['묶음 이름'], 'o': g['맡을 곳'],
                       'm': g['측정 방식'], 'goal': g.get('목표값', ''), 'unit': g.get('단위', ''), 'out': g.get('산출물', ''),
                       'b': [[b['단계'], int(b['시작 월(1~36)']), int(b['끝 월(1~36)']), b.get('이름', '')] for b in bs],
                       'it': items_of[g['묶음 번호']]})
    own_t = collections.Counter(g['맡을 곳'] for g in G)
    own_i = collections.Counter()
    for g in groups:
        own_i[g['o']] += len(g['it'])
    team_t = collections.Counter()
    for g in groups:
        if g['o'] == '과목팀':
            for t in {x['과목·TFT'] for x in pool if x['항목 번호'] in set(g['it'])}:
                team_t[t] += 1
    nit = [len(g['it']) for g in groups]
    m = {
        'tasks': len(G), 'bars': sum(len(g['b']) for g in groups),
        'avg_items': round(sum(nit) / len(G), 1), 'single': sum(1 for n in nit if n <= 1), 'big': sum(1 for n in nit if n >= 8), 'max': max(nit),
        'quant': sum(1 for g in G if g['측정 방식'] == '정량'),
        'avg_bars': round(sum(len(g['b']) for g in groups) / len(G), 1),
        'four': sum(1 for g in groups if len({b[0] for b in g['b']}) == 4),
        'subj': own_t['과목팀'], 'tf': sum(own_t[t] for t in TF),
    }
    strat = collections.Counter(g['sid'][:2] for g in groups)
    gown = {g['id']: g['o'] for g in groups}
    flow = collections.defaultdict(collections.Counter)
    for x in pool:
        flow[x['과목·TFT']][gown.get(x[col], '?')] += 1
    out['k'][k] = {'label': label, 'm': m, 'own_t': dict(own_t), 'own_i': dict(own_i), 'team_t': dict(team_t),
                   'strat': dict(strat), 'groups': groups, 'flow': {t: dict(c) for t, c in flow.items()}}

# 두 안이 가장 다르게 묶은 세부: 같은 실행 과제로 묶인 쌍의 겹침(자카드)
diff = []
for sid in used_subs:
    xs = [x for x in pool if x['세부 추진 과제 번호'] == sid]
    ps = {(a['항목 번호'], b['항목 번호']) for a, b in itertools.combinations(xs, 2) if a['제안 묶음'] == b['제안 묶음']}
    pg = {(a['항목 번호'], b['항목 번호']) for a, b in itertools.combinations(xs, 2) if a['GPT 제안 묶음'] == b['GPT 제안 묶음']}
    u = ps | pg
    j = round(len(ps & pg) / len(u) * 100) if u else 100
    ns = len({x['제안 묶음'] for x in xs}); ng = len({x['GPT 제안 묶음'] for x in xs})
    diff.append([sid, j, len(xs), ns, ng])
allp_s = allp_g = 0
inter = union = 0
for sid in used_subs:
    xs = [x for x in pool if x['세부 추진 과제 번호'] == sid]
    ps = {(a['항목 번호'], b['항목 번호']) for a, b in itertools.combinations(xs, 2) if a['제안 묶음'] == b['제안 묶음']}
    pg = {(a['항목 번호'], b['항목 번호']) for a, b in itertools.combinations(xs, 2) if a['GPT 제안 묶음'] == b['GPT 제안 묶음']}
    inter += len(ps & pg); union += len(ps | pg)
out['agree'] = round(inter / union * 100)
out['diff'] = sorted(diff, key=lambda r: (r[1], -r[2]))
out['nsubs'] = len(used_subs)
out['nitems'] = len(pool)

# 통합안(2026-12-18 Claude·GPT 토론 합의) — merged.json
MG = json.load(open(__import__('os').path.join(__import__('os').path.dirname(__file__),'merged.json')))
srcg = {g['id']: g for kk in ('s', 'g') for g in out['k'][kk]['groups']}
mgroups = []
for x in MG:
    sg = srcg[x['src'].split()[1]]
    mgroups.append({'id': x['mid'], 'sid': x['sid'], 'n': x['en'], 'o': x['o'], 'm': sg['m'], 'goal': sg['goal'], 'unit': sg['unit'], 'out': sg['out'], 'b': sg['b'], 'it': x['it'], 'flag': x.get('flag', False)})
own_t = collections.Counter(g['o'] for g in mgroups); own_i = collections.Counter()
for g in mgroups: own_i[g['o']] += len(g['it'])
team_t = collections.Counter(); itteam = {x['항목 번호']: x['과목·TFT'] for x in pool}
for g in mgroups:
    if g['o'] == '과목팀':
        for t in {itteam[i] for i in g['it']}: team_t[t] += 1
gown = {i: g['o'] for g in mgroups for i in g['it']}
flow = collections.defaultdict(collections.Counter)
for x in pool: flow[x['과목·TFT']][gown.get(x['항목 번호'], '?')] += 1
nit = [len(g['it']) for g in mgroups]
out['k']['m'] = {'label': '통합안', 'm': {'tasks': len(mgroups), 'bars': sum(len(g['b']) for g in mgroups), 'avg_items': round(sum(nit) / len(mgroups), 1), 'single': sum(1 for n in nit if n <= 1), 'big': sum(1 for n in nit if n >= 8), 'max': max(nit), 'subj': own_t['과목팀'], 'quant': sum(1 for g in mgroups if g['m'] == '정량'), 'avg_bars': round(sum(len(g['b']) for g in mgroups) / len(mgroups), 1), 'four': sum(1 for g in mgroups if len({b[0] for b in g['b']}) == 4), 'tf': sum(own_t[t] for t in TF)},
                 'own_t': dict(own_t), 'own_i': dict(own_i), 'team_t': dict(team_t), 'strat': dict(collections.Counter(g['sid'][:2] for g in mgroups)), 'groups': mgroups, 'flow': {t: dict(c) for t, c in flow.items()}}
out['pm'] = {o['이름']: o['PM·팀장'] for o in d['org']}
json.dump(out, open('/home/claude/shots/meeting.json', 'w'), ensure_ascii=False)
print('agree', out['agree'], 'top diff', out['diff'][:6])
for k in 'sg':
    print(k, out['k'][k]['m'])
