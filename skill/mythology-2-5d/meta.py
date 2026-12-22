import json,glob
M={}
for f in sorted(glob.glob('web/parts/_*.json')): M.update(json.load(open(f)))
json.dump(M,open('web/parts/meta.json','w')); print(len(M),'parts')
