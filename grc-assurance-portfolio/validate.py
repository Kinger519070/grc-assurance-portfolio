import csv,pathlib,json
p=pathlib.Path(__file__).parent
d={n:list(csv.DictReader((p/'data'/f'{n}.csv').open())) for n in ['risks','controls','tests','findings']}
for n,rows in d.items(): assert len({r['id'] for r in rows})==len(rows),n
r={x['id']:x for x in d['risks']};c={x['id']:x for x in d['controls']}
for x in r.values():
 assert c[x['control_id']]['risk_id']==x['id']
 for k in ['inherent','residual','target']:
  assert all(1<=int(x[k+'_'+v])<=5 for v in ['likelihood','impact'])
for x in d['tests']: assert x['control_id'] in c and x['result'] in ['Pass','Fail']
for x in d['findings']: assert c[x['control_id']]['risk_id']==x['risk_id'] and any(t['control_id']==x['control_id'] and t['result']=='Fail' for t in d['tests'])
assert sum(int(x['residual_likelihood'])*int(x['residual_impact'])>12 for x in r.values())==3
assert len(d['tests'])==65 and sum(x['result']=='Fail' for x in d['tests'])==11
assert sum(x['status']!='Closed' and x['due']<'2026-12-14' for x in d['findings'])==1
j=json.loads((p/'data.js').read_text().removeprefix('const DATA = ').strip().removesuffix(';'))
for k,rows in j.items(): assert [{a:str(b) for a,b in row.items()} for row in rows]==d[k]
print('PASS: IDs, relationships, score ranges, sample totals, overdue calculation and CSV/JS parity')
