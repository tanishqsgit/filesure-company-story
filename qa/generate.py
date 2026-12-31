from pathlib import Path
import json
from decimal import Decimal as D, ROUND_HALF_UP
from datetime import date
root=Path(__file__).parent
original=json.loads((root/'baseline/filings.json').read_text())
cases=[]
def acc(y=2022,r=100000,p=10000,**kw):
 return dict(dict(id='A'+str(y),form='Accounts',filed=f'{y+1}-10-15',financial_year=f'{y}-{str(y+1)[2:]}',unit='rupees',revenue=r,profit=p),**kw)
def add(name,records,expect,values=None,company='QA Packaging',**opts):
 n=len(cases)+1
 path='fixtures/'+f'{n:02}-{name}.json'
 data={'company':company,'filings':records} if isinstance(records,list) or records is None else records
 (root/path).write_text(data if isinstance(data,str) else json.dumps(data,ensure_ascii=False,separators=(',',':')),encoding='utf8')
 cases.append(dict(path=path,expect=expect,values=values,**opts))
(root/'fixtures').mkdir(exist_ok=True)
add('empty-filings',[],'Empty state',[])
for k,v in [('empty-object',{}),('invalid-json','{"filings":['),('null-filings',None),('wrong-root-type',True),('missing-company',{'filings':[]})]:add(k,v,'Reject and preserve last valid view',reject=True)
bad=[None,'broken',{}]
add('invalid-records',bad,'Exclude invalid rows',[],warn='Incomplete')
add('mixed-valid-invalid',bad+[acc()],'Retain valid account',[[100000,10000]],warn='Incomplete')
def single(name,obj,rev,p,why,**opts):add(name,[obj],why,[[rev,p]],**opts)
single('zero-revenue',acc(r=0),0,10000,'No margin on zero')
single('negative-profit',acc(p=-15000),100000,-15000,'Show loss')
single('negative-revenue',acc(r=-100000),-100000,10000,'Preserve negative revenue with review',warn='negative revenue')
for field in ['profit','revenue']:
 a=acc();del a[field]
 single('missing-'+field,a,a.get('revenue'),a.get('profit'),'Missing value blank',warn='Unknown '+field)
single('numeric-strings',acc(r='203.45',p='-8.50'),203.45,-8.5,'Parse decimal strings')
single('invalid-numbers',acc(r='many',p='unknown'),None,None,'Reject text',warn='Unknown')
single('extremely-large-values',acc(r=10**18),None,10000,'Withhold unsafe number',warn='Unknown')
single('decimal-precision',acc(r=1.005,p=-1.005),1.01,-1.01,'Round half paise away from zero')
add('mixed-units',[acc(2020,10000000,100000),acc(2021,100,1,unit='lakhs'),acc(2022,1,.01,unit='crores')],'Equivalent units, zero growth',[[10000000,100000]]*3,avoid='rose 0.00%')
single('unknown-unit',acc(unit='boxes'),None,None,'Unsupported unit blank',warn='Unknown')
for name,p,q in [('profit-to-loss',500000,-1000000),('loss-to-profit',-1000000,500000)]:
 add(name,[acc(2021,2000000,p),acc(2022,2000000,q)],'Describe ₹15 lakh change',[[2000000,p],[2000000,q]],need='₹15 L')
single('zero-profit',acc(p=0),100000,0,'Break-even',need='break')
add('identical-financial-years',[acc(2021),acc()],'Unchanged revenue',[[100000,10000]]*2,avoid='rose 0.00%')
for name,a in [('exact-duplicate',acc()),('duplicate-different-date-format',acc(filed='15/10/2023'))]:
 add(name,[acc(),a],'Count once',[[100000,10000]],warn='Duplicate',count=1)
add('conflicting-filing-id',[acc(),acc(r=900)],'Exclude conflicting IDs',[],warn='Conflicting ID')
rev=acc(id='B',filed='2023-11-01',note='Revised',r=200000)
add('revised-accounts',[acc(),rev],'Use explicit revision',[[200000,10000]],warn='Revised')
add('multiple-revisions',[rev,acc(),dict(rev,id='C',filed='2023-12-01',revenue=300000)],'Select newest revision',[[300000,10000]])
add('conflicting-accounts',[acc(),acc(id='B',r=20)],'Withhold ambiguous amounts',[[None,None]],warn='Conflicting')
add('different-id-same-content',[acc(),acc(id='B')],'Preserve both IDs and flag ambiguity',[[None,None]],warn='Conflicting')
add('reversed-record-order',original['filings'][::-1],'Same financial values as supplied file',count=18)
add('invalid-calendar-date',[acc(filed='2024-02-30')],'Exclude impossible date',[],warn='Invalid date')
add('leap-year',[acc(filed='2024-02-29'),acc(2021,filed='2023-02-29')],'Keep valid leap day',[[100000,10000]],warn='Invalid date')
add('missing-financial-year',[acc(2020),acc()],'Gap with no growth',[[100000,10000],[None,None],[100000,10000]],warn='Missing accounts')
add('incorrect-financial-year',[acc(financial_year='2022-29')],'Exclude invalid FY',[],warn='Invalid reporting')
add('future-filings',[acc(filed='2099-10-10')],'Flag future date',warn='future')
add('loan-before-registration',[original['filings'][14],original['filings'][8]],'Warn, do not infer balance',warn='Repayment precedes')
add('director-conflicts',[dict(id=str(i),form='Director '+s,name=n,filed=f'2023-06-0{i+1}') for i,(s,n) in enumerate([('joined','A'),('joined','A'),('left','B'),('left','B')])],'Review duplicate board changes',warn='director conflict')
add('filing-year-mismatch',[acc(filed='2026-06-01')],'Use original FY and flag long reporting interval',[[100000,10000]],warn='interval')
for name,co in [('long-company-name','Tarangini'*65),('multilingual-company','पैकेजिंग · తెలుగు · India'),('special-characters','<b>Sample</b> & "Co"'),('single-year','Single')]:
 add(name,[acc()],'Render name literally and fit screen',[[100000,10000]],company=co,companyText=co)
for name,n in [('large-dataset',5000),('extreme-dataset',25000)]:
 rows=[dict(id=f'R{i}',form='Share allotment',filed=f'{2010+i%15}-{1+i%12:02}-15',shares=100+i,raised_inr=10000+i*100) for i in range(n-1)]
 add(name,rows+[acc(2024)],'Preserve and paginate all records',count=n)
assert len(cases)==45
(root/'expected.json').write_text(json.dumps(cases,indent=2,ensure_ascii=False),encoding='utf8')
# Manual source decisions separate from the application.
src={r['id']:r for r in original['filings']}
audit=[]
for i,key in enumerate(['S1014','S1042','S1081','S1129',None,'S1171','S1204','S1239','S1266']):
 a=src.get(key,{})
 factor={'rupees':1,'lakhs':100000,'crores':10000000,None:0}[a.get('unit')]
 r,p=[int(D(str(a[k]))*factor) if key else None for k in ['revenue','profit']]
 prev=audit[-1]['expected'][0] if i else None
 def rate(x,y):return float((D(x)*100/y).quantize(D('.01'),rounding=ROUND_HALF_UP))
 audit.append(dict(year=2016+i,id=key,unit=a.get('unit'),raw=[a.get('revenue'),a.get('profit')],expected=[r,p,rate(p,r) if r else None,rate(r-prev,prev) if prev and r else None]))
(root/'audit.json').write_text(json.dumps(audit,indent=2))

