F=require('fs')
n=F.readdirSync('/input')[0]
a=(F.readFileSync('/input/'+n)+'').split('\n').slice(1)
o=a.map(s=>{let r='',c=0,p='';for(let x of s)x==p?c++:(p&&(r+=c+p),p=x,c=1);return p?r+c+p:''})
F.writeFileSync('/output/'+n.replace(/in$/,'out'),o.join('\n'))
