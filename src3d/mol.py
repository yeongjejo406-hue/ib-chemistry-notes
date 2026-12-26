import json
from rdkit import Chem
from rdkit.Chem import AllChem
import numpy as np
L={'2-bromobutane':'CC[C@H](C)Br','propan-1-ol':'CCCO','methoxyethane':'COCC','propanal':'CCC=O','pentan-2-one':'CCCC(C)=O','propanoic acid':'CCC(=O)O','methyl propanoate':'CCC(=O)OC','propan-1-amine':'CCCN','propanamide':'CCC(N)=O','methylbenzene':'Cc1ccccc1',
'pentane':'CCCCC','2-methylbutane':'CCC(C)C','2,2-dimethylpropane':'CC(C)(C)C',
'cis-but-2-ene':'C/C=C\\C','trans-but-2-ene':'C/C=C/C','cis-1,2-dichloroethene':'Cl/C=C\\Cl','trans-1,2-dichloroethene':'Cl/C=C/Cl','cis-1,2-dimethylcyclobutane':'C[C@H]1CC[C@H]1C','trans-1,2-dimethylcyclobutane':'C[C@H]1CC[C@@H]1C',
'ethanol':'CCO','ethanoic acid':'CC(=O)O','ethene':'C=C','ethyne':'C#C','benzene':'c1ccccc1'}
H={'2-bromobutane':'[CX4][Br]','propan-1-ol':'[OX2H]','methoxyethane':'[OX2]([#6])[#6]','propanal':'[CX3H1]=O','pentan-2-one':'[CX3](=O)','propanoic acid':'C(=O)[OH]','methyl propanoate':'C(=O)O','propan-1-amine':'[NX3;H2]','propanamide':'C(=O)N','methylbenzene':'c1ccccc1'}
out={}
for n,s in L.items():
    m=Chem.AddHs(Chem.MolFromSmiles(s)); ids=AllChem.EmbedMultipleConfs(m,40,randomSeed=7)
    e=[x[1] for x in AllChem.MMFFOptimizeMoleculeConfs(m,maxIters=2000)]; c=m.GetConformer(int(ids[int(np.argmin(e))])); p=c.GetPositions(); p=p-p.mean(0)
    u,_,vt=np.linalg.svd(p); 
    if np.linalg.det(vt)<0: vt[2]*=-1
    p=p@vt.T
    k=Chem.Mol(m); Chem.Kekulize(k,clearAromaticFlags=True)
    hl=[]
    if n in H:
        hit=list(m.GetSubstructMatches(Chem.MolFromSmarts(H[n]))[0])
        if n=='methoxyethane': hit=[hit[0]]
        if n=='2-bromobutane': hit=[i for i in hit if m.GetAtomWithIdx(i).GetSymbol()=='Br']
        hl=set(hit)
        for i in hit:
            for a in m.GetAtomWithIdx(i).GetNeighbors():
                if a.GetSymbol()=='H': hl.add(a.GetIdx())
        hl=sorted(hl)
    out[n]={'a':[[a.GetSymbol(),*[round(float(x),3) for x in p[a.GetIdx()]]] for a in m.GetAtoms()],'b':[[b.GetBeginAtomIdx(),b.GetEndAtomIdx(),int(b.GetBondTypeAsDouble())] for b in k.GetBonds()],'h':hl}
open('src/mol.json','w').write(json.dumps(out,separators=(',',':')))
for n in ('cis-but-2-ene','trans-but-2-ene','cis-1,2-dimethylcyclobutane','trans-1,2-dimethylcyclobutane'): print(n,Chem.MolToSmiles(Chem.MolFromSmiles(L[n])))
def d(n,i,j): a=out[n]['a']; return np.linalg.norm(np.array(a[i][1:])-np.array(a[j][1:]))
print('C=C',d('ethene',0,1),'C#C',d('ethyne',0,1),'benz',d('benzene',0,1),'cis CC',d('cis-but-2-ene',0,3),'trans',d('trans-but-2-ene',0,3)); print({k:v['h'] for k,v in out.items() if v['h']}, len(open('src/mol.json').read()))
