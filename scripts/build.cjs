const fs=require('node:fs');const path=require('node:path');
const root=path.resolve(__dirname,'..');const shared=JSON.parse(fs.readFileSync(path.join(root,'content/shared.json'),'utf8'));
const pages=['index.html','courses.html','student-information.html','contact.html','courses/mental-health.html','courses/counselling.html','courses/quality-auditing.html'];
for(const p of pages){let html=fs.readFileSync(path.join(root,p),'utf8');for(const [key,value] of Object.entries(shared)){const re=new RegExp('<!-- shared:'+key+' -->[\\s\\S]*?<!-- /shared:'+key+' -->','g');html=html.replace(re,'<!-- shared:'+key+' -->'+value+'<!-- /shared:'+key+' -->');}fs.writeFileSync(path.join(root,p),html);}
console.log('Rendered shared registration, acknowledgement and technology components across '+pages.length+' pages.');
