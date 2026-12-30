import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const data = name => JSON.parse(readFileSync(new URL(`../src/data/${name}.json`,import.meta.url),'utf8'));
const publicPath = path => new URL(`../public${path}`,import.meta.url);
test('credential catalogue has unique records and real local previews',()=>{
 const certs=data('certifications');
 assert.equal(new Set(certs.map(c=>c.id)).size,certs.length);
 assert.equal(new Set(certs.map(c=>c.title)).size,certs.length);
 for(const c of certs){
  assert.ok(existsSync(publicPath(c.image)),`${c.title}: missing preview`);
  assert.ok(['Course completion','Recognition','Participation','Assessment','Registration'].includes(c.kind));
  assert.notEqual(c.verificationUrl,'#');
 }
});
test('public profile reflects confirmed career transitions',()=>{
 const experience=data('experience');
 assert.equal(experience.find(e=>e.company==='Scalius Labs').period,'June 2026 – Present');
 assert.equal(experience.find(e=>e.title==='Former President').period,'February 2025 – June 2026');
 assert.equal(experience.find(e=>e.title==='Alumni Affairs Advisor').period,'June 2026 – Present');
 assert.equal(experience.find(e=>e.company==='Aachol Foundation').period,'July 2025 – June 2026');
 assert.equal(experience.find(e=>e.company==='RUET Computing Society').period,'November 2025 – June 2026');
 assert.equal(experience.find(e=>e.company==='The Earth').period,'April 2026 – Present');
 for(const name of ['hero','impact_stats']) assert.doesNotMatch(JSON.stringify(data(name)),/CGPA/,`${name}: CGPA belongs on the CV page only`);
 assert.match(data('education')[0].period,/Degree conferred 11 August 2026 · 2024 examination/);
 for(const name of ['hero','education','activities','timeline','faq','ai_profile','impact_stats']){
  assert.doesNotMatch(JSON.stringify(data(name)),/[Gg]raduat(ed|ion year) 2024|graduated in .* 2024/,`${name}: outdated graduation wording`);
 }
});
test('project links have no placeholders or known mismatched repository',()=>{
 for(const p of data('projects')){
  assert.notEqual(p.github_url,'#'); assert.notEqual(p.demo_url,'#');
  assert.ok(!p.github_url?.includes('plant-disease-detection-project'));
  if(p.image_url)assert.ok(existsSync(publicPath(p.image_url)),`${p.title}: missing preview`);
 }
});
test('private legacy previews stay outside public assets',()=>{
 assert.ok(!existsSync(publicPath('/certs/ict_olympiad_participant.png')));
 assert.ok(!existsSync(publicPath('/certs/cisco_basic_networking.png')));
});
test('professional certification is distinguished from preparatory courses',()=>{
 const certs=data('certifications');
 assert.match(certs.find(c=>c.id===13).description,/not the PMI CAPM/);
 assert.match(certs.find(c=>c.id===35).description,/not a Cisco CCNA/);
 assert.equal(certs.find(c=>c.id===8).date,'2025-09-21');
 assert.equal(certs.find(c=>c.id===17).kind,'Registration');
});
test('research profiles, author lists and lab membership are linked',()=>{
 const types=data('hero').socials.map(s=>s.type);
 for(const t of ['scholar','orcid','researchgate','ieee']) assert.ok(types.includes(t),`hero socials missing ${t}`);
 assert.ok(data('hero').socials.find(s=>s.type==='orcid').href.endsWith('0009-0005-5708-6452'));
 const pubs=data('publications');
 for(const p of pubs){
  assert.ok(Array.isArray(p.authors)&&p.authors.some(a=>/Abu Sufyan/.test(a)),`${p.title}: author list must include him`);
  assert.ok(p.paperUrl||p.scholarUrl,`${p.title}: needs a paper or Scholar link`);
 }
 assert.equal(pubs.find(p=>p.conference==='EFAST 2026').type,'Accepted Abstract');
 assert.match(data('ra_profile').labUrl,/^https:\/\/azmainsrizon\.com\//);
 assert.match(data('education')[0].description,/supervised by Md\. Azmain Yakin Srizon/);
});
test('menu links point at pages that exist',()=>{
 const routes=['/','/research','/projects','/cv','/activities'];
 const items=data('navigation').items;
 assert.ok(items.length>=5);
 for(const item of items){
  const [path]=item.href.split('#');
  assert.ok(routes.includes(path||'/'),`${item.name}: unknown page ${item.href}`);
 }
 const sitemap=readFileSync(new URL('../public/sitemap.xml',import.meta.url),'utf8');
 for(const r of routes) assert.ok(sitemap.includes(`https://abusufyan.online${r}</loc>`),`sitemap.xml missing ${r}`);
});
test('activities feed has valid dates, tags and real photos',()=>{
 const feed=data('activities');
 assert.ok(feed.items.length>=15);
 const keys=new Set();
 for(const item of feed.items){
  assert.match(item.date,/^\d{4}(-\d{2}(-\d{2})?)?$/,`${item.title}: date must be YYYY, YYYY-MM or YYYY-MM-DD`);
  assert.ok(item.tags.length>0,`${item.title}: needs a topic tag`);
  for(const photo of item.images){
   assert.ok(existsSync(publicPath(photo.image)),`${item.title}: missing photo ${photo.image}`);
   assert.ok(photo.caption,`${item.title}: photo needs a caption`);
  }
  const key=item.date+item.title; assert.ok(!keys.has(key),`duplicate entry ${item.title}`); keys.add(key);
 }
 // Confirmed on 2 December 2026: the society was founded in August 2025, so its events are dated 2025, not early 2025.
 for(const item of feed.items.filter(i=>/RUET Computing Society/.test(i.title))) assert.ok(item.date>='2025',item.title);
 assert.ok(!feed.items.some(i=>/Hackathon|IoT Project Exhibition|ML Fundamentals/i.test(i.title)),'photo-less events stay out');
});
