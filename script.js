// EDIT THIS FILE: replace placeholders with your real information.
const profile = {
  name: "Mercy White",
  email: "ywhitemrcy@gmail.com",
  github: "https://github.com/ywhitemercy-svg",
  linkedin: "https://www.linkedin.com/in/Mercy Y Aredo/",
  resume: "https://docs.google.com/document/d/YOUR_DOCUMENT_ID/edit?usp=sharing"
};
// Replace these illustrative project entries with work you actually completed.
const projects = [
  {category:"BUSINESS INTELLIGENCE",title:"Sales Performance Dashboard",description:"An interactive dashboard exploring revenue trends, product performance, and regional sales patterns to support business decisions.",impact:"Example outcome: surfaced trends and opportunities for further investigation.",tools:["Power BI","SQL","Excel"],repo:"https://github.com/YOUR_USERNAME/sales-dashboard"},
  {category:"EXPLORATORY ANALYSIS",title:"Customer Churn Analysis",description:"Explored customer behavior and retention patterns, cleaned source data, and examined factors associated with churn.",impact:"Example outcome: identified segments worth prioritizing for retention analysis.",tools:["Python","Pandas","Seaborn"],repo:"https://github.com/YOUR_USERNAME/customer-churn"},
  {category:"SQL ANALYTICS",title:"E-commerce SQL Insights",description:"Used SQL queries to investigate order patterns, customer cohorts, and product-level performance in transactional data.",impact:"Example outcome: created reusable queries for core business KPIs.",tools:["SQL","PostgreSQL"],repo:"https://github.com/YOUR_USERNAME/ecommerce-sql"},
  {category:"DATA STORYTELLING",title:"Public Data Exploration",description:"Cleaned and visualized a public dataset, developed an analytical narrative, and summarized key observations.",impact:"Example outcome: presented findings in a clear, accessible format.",tools:["Python","Tableau"],repo:"https://github.com/YOUR_USERNAME/public-data-analysis"}
];
const setLinks=(selector,value)=>document.querySelectorAll(selector).forEach(el=>{el.href=value;});
document.querySelectorAll('[data-name]').forEach(el=>el.textContent=profile.name);
setLinks('[data-resume]',profile.resume);setLinks('[data-linkedin]',profile.linkedin);setLinks('[data-github]',profile.github);setLinks('[data-email]',`mailto:${profile.email}`);
document.title=`${profile.name} | Data Analyst`;
document.getElementById('year').textContent=new Date().getFullYear();
const list=document.getElementById('project-list');
projects.forEach(p=>{const card=document.createElement('article');card.className='project';const tag=document.createElement('span');tag.className='tag';tag.textContent=p.category;const title=document.createElement('h3');title.textContent=p.title;const desc=document.createElement('p');desc.textContent=p.description;const impact=document.createElement('p');impact.className='impact';impact.textContent=p.impact;const tools=document.createElement('div');tools.className='tools';p.tools.forEach(t=>{const s=document.createElement('span');s.textContent=t;tools.append(s)});const link=document.createElement('a');link.href=p.repo;link.target='_blank';link.rel='noopener noreferrer';link.textContent='View GitHub repository ↗';link.setAttribute('aria-label',`View ${p.title} GitHub repository`);card.append(tag,title,desc,impact,tools,link);list.append(card)});
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu.addEventListener('click',()=>{const expanded=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!expanded));nav.classList.toggle('open',!expanded)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
