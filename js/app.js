
const LOGO="assets/images/logo.png";
/* ---------- icons (Lucide, MIT) ---------- */
const I={
home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
dashboard:'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
package:'<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
warehouse:'<path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z"/><path d="M6 18h12"/><path d="M6 14h12"/><rect x="6" y="10" width="12" height="12"/>',
cart:'<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
wallet:'<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>',
chart:'<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
hammer:'<path d="m15 12-8.5 8.5c-.83.83-2.17.83-3 0a2.12 2.12 0 0 1 0-3L12 9"/><path d="M17.64 15 22 10.64"/><path d="m20.91 11.7-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91"/>',
wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
rain:'<path d="M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/>',
trees:'<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/>',
pipe:'<path d="M3 7h10a4 4 0 0 1 4 4v10"/><path d="M3 11h8a2 2 0 0 1 2 2v8"/><path d="M3 5v8"/><path d="M11 21h8"/>',
sheet:'<path d="M2 18 12 6l10 12"/><path d="M5 14.4 12 6l7 8.4"/><path d="M4 18h16"/><path d="M8 18v-3h3v3"/>',
truck:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62L18.3 9.38a1 1 0 0 0-.78-.38H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
star:'<path d="M11.52 2.3a.53.53 0 0 1 .96 0l2.31 4.68a2.12 2.12 0 0 0 1.6 1.16l5.16.76a.53.53 0 0 1 .3.9l-3.74 3.64a2.12 2.12 0 0 0-.61 1.88l.88 5.14a.53.53 0 0 1-.77.56l-4.62-2.43a2.12 2.12 0 0 0-1.97 0L6.4 21.01a.53.53 0 0 1-.77-.56l.88-5.13a2.12 2.12 0 0 0-.61-1.88L2.16 9.8a.53.53 0 0 1 .3-.9l5.16-.76a2.12 2.12 0 0 0 1.6-1.16z"/>',
quote:'<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>',
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',
logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
printer:'<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
trend:'<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',check:'<path d="M20 6 9 17l-5-5"/>',
eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
file:'<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>',
award:'<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
layers:'<path d="m12 2 10 5-10 5L2 7l10-5z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
refresh:'<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',
bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
coins:'<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
down:'<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',up:'<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
help:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
sliders:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
building:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
percent:'<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
receipt:'<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h8"/>',
back:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
box:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>'
};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24">${I[n]||''}</svg>`;
function paintIcons(root=document){root.querySelectorAll('i[data-i]').forEach(e=>{e.outerHTML=ic(e.dataset.i)})}

/* ---------- reviews ---------- */
const REVIEWS=[
 ['Kwame Asante','Homeowner, Kumasi','We roofed our 4-bedroom house with the Gray Bond stone coated sheets. The finish is beautiful and the crew was neat and on time. Everyone who visits asks who did our roof.'],
 ['Abena Owusu','Homeowner, Ejisu','I bought the Tomato Red & Black shingles and gutters from them. Fair prices, a clear proforma invoice and delivery right to my site. Very happy with the result.'],
 ['Yaw Boateng','Contractor, Obuasi','I have bought roofing sheets here for three different projects. Quality is always consistent and they keep stock, so my jobs never wait. Highly recommended.'],
 ['Akosua Mensah','Homeowner, Accra','They delivered all the way to Accra and installed everything in a few days. The stone coated roof keeps the house cool and it has handled heavy rain with zero leaks.'],
 ['Kofi Adjei','Developer, Takoradi','Professional from quotation to finishing. The carpenters fixed the trusses properly and the sheets were laid straight and clean. I will use them again.'],
 ['Ama Darko','Homeowner, Tarkwa','I chose the Green & Black shingle and I love it. They helped me pick the right colour and accessories and explained every cost. Excellent service.']
];
document.getElementById('revs').innerHTML=REVIEWS.map((r,i)=>`<div class="rev">${ic('quote','q fill')}<div class="stars">${ic('star','fill').repeat(5)}</div><p>"${r[2]}"</p><div class="who"><span class="av" style="background:${['#0b1b33','#a8802a','#1e3a5f','#7a5c1e','#334155','#8b6b2e'][i]}">${r[0].split(' ').map(w=>w[0]).join('')}</span><div><b>${r[0]}</b><small>${r[1]}</small></div></div></div>`).join('');
document.querySelectorAll('.yr').forEach(e=>e.textContent=new Date().getFullYear());

/* ---------- storage ---------- */
const KEY='scrs_data_v1';
const today0=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const daysAgo=(n,h=10,m=0)=>{const d=today0();d.setDate(d.getDate()-n);d.setHours(h,m);return d.toISOString()};
const P=(id,name,variant,sku,cat,price,stock,min)=>({id,name,variant,sku,cat,price,cost:Math.round(price*.8),stock,min});
function seed(){
 const products=[
  P('p1','Stone Coated Sheet','Gray Bond · 11018','SC-11018-GB','Stone Coated',38,1500,200),
  P('p2','Stone Coated Shingle','Tomato Red & Black · 11034','SC-11034-RB','Stone Coated',38,900,200),
  P('p3','Stone Coated Shingle','Green & Black Light · 11031','SC-11031-GB','Stone Coated',38,620,200),
  P('p4','Stone Coated Shingle','Black · 11012','SC-11012-BK','Stone Coated',38,1200,200),
  P('p5','PVC Rain Gutter','Double Layer','PVC-GUT-DL','Gutters & PVC',160,120,30),
  P('p6','PVC Gutter Connection','Standard','PVC-CON','Gutters & PVC',40,80,20),
  P('p7','PVC Drop Outlet','Standard','PVC-DROP','Gutters & PVC',40,60,20),
  P('p8','PVC 90° Outside Corner','Standard','PVC-90-OUT','Gutters & PVC',40,45,15),
  P('p9','PVC 90° Inside Corner','Standard','PVC-90-IN','Gutters & PVC',40,12,15),
  P('p10','PVC Ridge Cap','Standard','PVC-RIDGE','Gutters & PVC',38,300,60),
  P('p11','PVC Hanger','Standard','PVC-HANG','Gutters & PVC',18,500,100),
  P('p12','Glue','Tin','GLUE-01','Gutters & PVC',100,40,10),
  P('p13','Parapet Molding','Standard','PAR-MOLD','Building Materials',400,60,15),
  P('p14','Wood 2×2','Treated timber','WD-2X2','Wood',28,1500,300),
  P('p15','Wood 2×4','Treated timber','WD-2X4','Wood',55,600,150),
  P('p16','Wood 2×6','Treated timber','WD-2X6','Wood',95,140,40),
  P('p17','Wood 1×5','Treated timber','WD-1X5','Wood',35,120,40),
  P('p18','Wood 1×12','Treated timber','WD-1X12','Wood',140,30,20),
  P('p19','Roofing Nails','Box','NL-ROOF','Nails & Fixings',1000,9,5),
  P('p20','Nails 4 Inches','Pack','NL-4IN','Nails & Fixings',65,40,15),
  P('p21','Nails 3 Inches','Pack','NL-3IN','Nails & Fixings',65,8,15),
  P('p22','Tropical Nails 4 Inch','Pack','NL-TR4','Nails & Fixings',140,25,8),
  P('p23','Tropical Nails 3 Inch','Pack','NL-TR3','Nails & Fixings',140,20,8),
  P('p24','Iron Rod 10mm','Length','ROD-10MM','Building Materials',39,150,40),
  P('p25','Iron Rod 3/8','Length','ROD-3-8','Building Materials',20,90,30),
  P('p26','Binding Wire','Roll','BND-WIRE','Building Materials',70,15,5),
  P('p27','Cement','Bag','CEM-BAG','Building Materials',70,120,40)
 ];
 const pr=id=>products.find(p=>p.id===id);
 const L=(id,qty,price,name)=>{const p=pr(id);return{pid:id,name:name||(p.name+(p.variant&&p.variant!=='Standard'?' – '+p.variant:'')),qty,price:price??p.price,cost:p.cost}};
 const evans=[L('p1',1100,38,'Stone Coated Sheets (Eurotiles)'),L('p5',26,160,'PVC Rain Gutter Double Layer'),L('p6',12),L('p7',12),L('p8',8),L('p9',4),L('p10',70),L('p11',104),L('p12',10),L('p19',3,1000,'Nails'),L('p13',26),L('p14',35,35),L('p17',26,35),L('p20',8),L('p21',12),L('p24',40),L('p25',15),L('p26',2),L('p27',40),L('p16',50),L('p15',270),L('p14',700,28),L('p18',25),L('p22',10),L('p23',8),L('p25',12,15,'3/8 Rod')];
 const sales=[
  {inv:'INV-1001',type:'Proforma',date:'2026-11-28T10:00:00.000Z',customer:'Mr. Evans',phone:'',location:'',product:'Eurotiles',items:evans,discount:0,installation:30000,transport:1000,fixers:0,payment:'Bank',status:'Quotation',by:'Administrator'},
  {inv:'INV-1002',type:'Invoice',date:daysAgo(6,9,20),customer:'Kwame Asante',phone:'024 412 7788',location:'Kumasi',items:[L('p1',420),L('p10',30),L('p11',60)],discount:0,installation:0,transport:300,fixers:0,payment:'MoMo',status:'Paid',by:'Administrator'},
  {inv:'INV-1003',type:'Invoice',date:daysAgo(4,11,5),customer:'Abena Owusu',phone:'055 221 0914',location:'Ejisu',items:[L('p2',260),L('p5',18),L('p7',6)],discount:200,installation:0,transport:250,fixers:0,payment:'Cash',status:'Paid',by:'Administrator'},
  {inv:'INV-1004',type:'Invoice',date:daysAgo(2,14,40),customer:'Yaw Boateng',phone:'020 778 4100',location:'Obuasi',items:[L('p15',120),L('p14',300),L('p20',10)],discount:0,installation:0,transport:400,fixers:0,payment:'Credit',status:'Unpaid',by:'Administrator'},
  {inv:'INV-1005',type:'Invoice',date:daysAgo(0,9,35),customer:'Kofi Adjei',phone:'024 884 0911',location:'Takoradi',items:[L('p4',350),L('p10',40)],discount:0,installation:0,transport:600,fixers:0,payment:'Bank',status:'Paid',by:'Administrator'}
 ];
 const movements=[
  {date:daysAgo(7,8),pid:'p1',type:'Stock In',qty:600,ref:'STK-0101',bal:1920},
  {date:daysAgo(6,9,20),pid:'p1',type:'Sale',qty:-420,ref:'INV-1002',bal:1500},
  {date:daysAgo(4,11,5),pid:'p2',type:'Sale',qty:-260,ref:'INV-1003',bal:900},
  {date:daysAgo(3,15),pid:'p9',type:'Damaged',qty:-3,ref:'DMG-0001',bal:12},
  {date:daysAgo(2,14,40),pid:'p15',type:'Sale',qty:-120,ref:'INV-1004',bal:600},
  {date:daysAgo(0,8,10),pid:'p4',type:'Stock In',qty:400,ref:'STK-0102',bal:1550},
  {date:daysAgo(0,9,35),pid:'p4',type:'Sale',qty:-350,ref:'INV-1005',bal:1200}
 ];
 const expenses=[
  {id:'e1',date:daysAgo(5),cat:'Transport',desc:'Delivery truck fuel – Ejisu',pay:'Cash',amt:450},
  {id:'e2',date:daysAgo(3),cat:'Loading',desc:'Loading labour',pay:'Cash',amt:280},
  {id:'e3',date:daysAgo(1),cat:'Utilities',desc:'Electricity and water',pay:'MoMo',amt:620},
  {id:'e4',date:daysAgo(0),cat:'Fuel',desc:'Company vehicle fuel',pay:'MoMo',amt:350}
 ];
 return {v:1,products,sales,movements,expenses,customers:[],
  settings:{name:'STONE COATED ROOFING SYSTEM',tagline:'Premium Quality · Durability · Elegance',phone:'0533 159 931 / 0546 044 718',email:'pnartey850@gmail.com',location:'Suame-Maakro, Abusuakuwa Junction, Kumasi',currency:'GH₵',tax:0,lowDefault:20,unit:'Units / Sheets',lowAlerts:true,noNegative:true,trackDamaged:true,prefix:'INV-',next:1006,footer:'Thank you for your business!',showContact:true,budget:18000,
   terms:"1. THIS QUOTATION IS NOT A CONTRACT, ANY ORDER PLACED AS A RESULT OF THIS QUOTATION IS SUBJECT TO OUR FURTHER ACCEPTANCE AND OUR STANDARD TERMS AND CONDITIONS OF SALE.\n2. THIS PROFORMA INVOICE IS VALID FOR (14) DAYS FROM THE DATE OF ISSUE.\n3. TERMS OF PAYMENT: 100% OF THE COST BEFORE PRODUCTION.\n4. PRICES ARE SUBJECT TO CHANGE WITHOUT PRIOR NOTICE TO FULL PAYMENT OF ORDER.\n5. GOODS SOLD OUT ARE NOT RETURNABLE.\n6. PAYMENT ORDERS: PAYMENT OF CHEQUE OR BANK DRAFT TO J.R ROOFING LTD ARE SUBJECT TO CLEARING AT BANK BEFORE ORDERS ARE CONFIRMED."},
  auth:{user:'admin',hash:null,display:'Administrator'}};
}
let D;
function load(){try{D=JSON.parse(localStorage.getItem(KEY))}catch(e){D=null}if(!D||!D.v){D=seed();save()}}
function save(){localStorage.setItem(KEY,JSON.stringify(D))}
load();

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>(D.settings.currency||'GH₵')+Number(n||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const num=n=>Number(n||0).toLocaleString('en-US');
const short=n=>{n=Number(n);return n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e3?(n/1e3).toFixed(n>=1e4?0:1)+'k':Math.round(n)+''};
const fdate=iso=>new Date(iso).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});
const ftime=iso=>new Date(iso).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
const rel=iso=>{const d=new Date(iso),t=today0();const diff=Math.round((t-new Date(d.getFullYear(),d.getMonth(),d.getDate()))/864e5);return diff===0?'Today, '+ftime(iso):diff===1?'Yesterday':fdate(iso)};
const isToday=iso=>new Date(iso)>=today0();
const prod=id=>D.products.find(p=>p.id===id);
const stockStatus=p=>p.stock<=0?['out','Out of stock']:p.stock<=p.min?['low','Low stock']:['ok','In stock'];
const subT=s=>s.items.reduce((a,i)=>a+i.qty*i.price,0);
const costT=s=>s.items.reduce((a,i)=>a+i.qty*(i.cost||0),0);
const total=s=>subT(s)-(+s.discount||0)+(+s.installation||0)+(+s.transport||0)+(+s.fixers||0);
const profit=s=>subT(s)-(+s.discount||0)-costT(s);
const realSales=()=>D.sales.filter(s=>s.type==='Invoice');
const uid=()=>Math.random().toString(36).slice(2,9);
function toast(m){const t=$('#toast');t.querySelector('span').textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),2400)}
async function sha(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const DEFAULT_PASS='admin123';

/* ---------- modal ---------- */
let mSubmit=null;
function openM(title,body,submitLabel,onSubmit,wide){$('#mT').textContent=title;$('#mB').innerHTML=body;$('#mFt').innerHTML=`<button type="button" class="btn btn-light" onclick="closeM()">Cancel</button>`+(submitLabel?`<button class="btn btn-gold">${submitLabel}</button>`:'');mSubmit=onSubmit;$('#mdl .box').style.maxWidth=wide?'720px':'540px';$('#mdl').classList.add('on');paintIcons($('#mdl'));const f=$('#mB input,#mB select');f&&f.focus()}
function closeM(){$('#mdl').classList.remove('on')}
$('#mF').onsubmit=e=>{e.preventDefault();const fd=Object.fromEntries(new FormData(e.target));if(mSubmit&&mSubmit(fd)!==false)closeM()};
$('#mdl').onclick=e=>{if(e.target.id==='mdl')closeM()};
const fld=(label,name,val='',type='text',extra='')=>`<div class="field"><label>${label}</label><input name="${name}" type="${type}" value="${esc(val)}" ${extra}></div>`;
const sel=(label,name,opts,val='')=>`<div class="field"><label>${label}</label><select name="${name}">${opts.map(o=>{const[v,t]=Array.isArray(o)?o:[o,o];return`<option value="${esc(v)}" ${v==val?'selected':''}>${esc(t)}</option>`}).join('')}</select></div>`;

/* ---------- auth ---------- */
const authed=()=>sessionStorage.getItem('scrs_auth')==='1';
$('#loginForm').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);const u=f.get('u').trim(),p=f.get('p');const h=await sha(p);const ok=u.toLowerCase()===D.auth.user.toLowerCase()&&(D.auth.hash?h===D.auth.hash:p===DEFAULT_PASS);if(ok){sessionStorage.setItem('scrs_auth','1');location.hash='#/app/dashboard'}else{$('#loginErr').style.display='block'}};
function logout(){sessionStorage.removeItem('scrs_auth');location.hash='#/login'}
function toggleSb(on){$('#sb').classList.toggle('on',on);$('#scrim').classList.toggle('on',on)}

/* ---------- charts ---------- */
function barChart(labels,series,colors,h=230){
 const W=640,H=h,pl=58,pb=28,pt=10,max=Math.max(1,...series.flat())*1.15;const n=labels.length,gw=(W-pl-10)/n,bw=Math.min(34,(gw*.62)/series.length);
 let g='';for(let i=0;i<=4;i++){const y=pt+(H-pt-pb)*(i/4);g+=`<line x1="${pl}" x2="${W}" y1="${y}" y2="${y}" stroke="#eef0f4"/><text x="${pl-10}" y="${y+4}" text-anchor="end" font-size="11" fill="#94a3b8">${(D.settings.currency||'')+short(max*(1-i/4))}</text>`}
 labels.forEach((l,i)=>{const cx=pl+gw*i+gw/2;series.forEach((s,k)=>{const v=s[i]||0,bh=(H-pt-pb)*v/max,x=cx-(bw*series.length)/2+k*bw+1;g+=`<rect x="${x}" y="${H-pb-bh}" width="${bw-2}" height="${Math.max(bh,1)}" rx="5" fill="${colors[k]}"><title>${l}: ${money(v)}</title></rect>`});g+=`<text x="${cx}" y="${H-8}" text-anchor="middle" font-size="12" fill="#64748b">${l}</text>`});
 return `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}</svg>`}
function donut(pct,label,color='#c9a24b',size=170){const r=62,c=2*Math.PI*r,v=Math.max(0,Math.min(100,pct));return `<svg width="${size}" height="${size}" viewBox="0 0 160 160"><circle cx="80" cy="80" r="${r}" fill="none" stroke="#f1f5f9" stroke-width="16"/><circle cx="80" cy="80" r="${r}" fill="none" stroke="${color}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${c*v/100} ${c}" transform="rotate(-90 80 80)"/><text x="80" y="80" text-anchor="middle" font-size="28" font-weight="800" fill="#0b1b33">${v.toFixed(v%1?1:0)}%</text><text x="80" y="102" text-anchor="middle" font-size="12" fill="#64748b">${label}</text></svg>`}
const kpi=(icon,cls,label,val,pill='',pc='')=>`<div class="kpi"><div class="top"><span class="ico ${cls}">${ic(icon)}</span>${pill?`<span class="pill ${pc}">${pill}</span>`:''}</div><small>${label}</small><b>${val}</b></div>`;

/* ---------- nav ---------- */
const NAV=[['Overview',[['dashboard','Dashboard','dashboard']]],['Management',[['products','Products','package'],['inventory','Inventory','warehouse'],['sales','Sales','cart'],['customers','Customers','users'],['expenses','Expenses','wallet']]],['Analytics',[['reports','Reports','chart'],['settings','Settings','settings']]]];
function drawNav(page){const low=D.products.filter(p=>p.stock<=p.min).length;$('#sbnav').innerHTML=NAV.map(([lab,items])=>`<div class="lab">${lab}</div>`+items.map(([k,t,icn])=>`<a class="it ${page===k?'on':''}" href="#/app/${k}" onclick="toggleSb(false)">${ic(icn)}${t}${k==='products'?`<span class="cnt">${D.products.length}</span>`:k==='inventory'&&low?`<span class="cnt">${low}</span>`:''}</a>`).join('')).join('');
 document.querySelectorAll('#bn a[data-p]').forEach(a=>a.classList.toggle('on',a.dataset.p===page));$('#bellDot').style.display=low?'block':'none';
 const n=D.auth.display||'Administrator';$('#meName').textContent=n;$('#meAv').textContent=n.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()}

/* ---------- pages ---------- */
const PAGES={};
PAGES.dashboard=()=>{
 const rs=realSales(),td=rs.filter(s=>isToday(s.date));const rev=td.reduce((a,s)=>a+total(s),0),gp=td.reduce((a,s)=>a+profit(s),0);
 const units=D.products.reduce((a,p)=>a+p.stock,0),sv=D.products.reduce((a,p)=>a+p.stock*p.cost,0),pp=D.products.reduce((a,p)=>a+p.stock*(p.price-p.cost),0);
 const low=D.products.filter(p=>p.stock<=p.min);const healthy=D.products.length?(D.products.length-low.length)/D.products.length*100:0;
 const days=[...Array(7)].map((_,i)=>{const d=today0();d.setDate(d.getDate()-6+i);return d});
 const wk=days.map(d=>rs.filter(s=>{const x=new Date(s.date);return x>=d&&x<new Date(+d+864e5)}).reduce((a,s)=>a+total(s),0));
 const sold=D.movements.filter(m=>m.type==='Sale').reduce((a,m)=>a-m.qty,0);const turn=units+sold?sold/(units+sold)*100:0;
 return `<div class="ph"><div><h1>Business Overview</h1><p>Welcome back. Here's how your roofing business is performing today.</p></div><div class="acts"><button class="btn btn-light" onclick="receiveStock()">${ic('plus')}Add Stock</button><a class="btn btn-gold" href="#/app/sales">${ic('plus')}New Sale</a></div></div>
 <div class="kpis">${kpi('coins','g',"Today's Revenue",money(rev),td.length+' sale'+(td.length==1?'':'s'),'up')}${kpi('trend','gr',"Today's Gross Profit",money(gp),rev?((gp/rev)*100).toFixed(1)+'%':'0%','up')}${kpi('box','b','Current Stock Value',money(sv),num(units)+' units')}${kpi('target','p','Potential Stock Profit',money(pp),sv?((pp/sv)*100).toFixed(1)+'%':'')}</div>
 <div class="g2"><div class="panel"><div class="hd"><div><h3>Sales Performance</h3><p>Revenue generated over the last 7 days</p></div><span class="pill">This Week</span></div>${barChart(days.map(d=>d.toLocaleDateString('en-US',{weekday:'short'})),[wk],['#c9a24b'])}</div>
 <div class="panel"><div class="hd"><div><h3>Stock Performance</h3><p>Overall inventory health</p></div></div><div class="donut">${donut(healthy,'Healthy Stock')}<div class="minis"><div><small>Total Units</small><b>${num(units)}</b></div><div><small>Low Stock</small><b style="color:var(--warn)">${low.length}</b></div><div><small>Product Types</small><b>${D.products.length}</b></div><div><small>Stock Turnover</small><b>${turn.toFixed(0)}%</b></div></div></div></div></div>
 <div class="g2"><div class="panel"><div class="hd"><div><h3>Recent Sales</h3><p>Latest transactions recorded</p></div><a class="btn btn-light btn-sm" href="#/app/sales">View All</a></div>${salesTable(D.sales.slice().sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,5),false)}</div>
 <div class="panel"><div class="hd"><div><h3>Low Stock Alert</h3><p>Products requiring attention</p></div><a class="btn btn-light btn-sm" href="#/app/inventory">View Stock</a></div>${low.length?low.slice(0,5).map(lowItem).join(''):'<div class="empty">All products are well stocked.</div>'}</div></div>`};
const lowItem=p=>`<div class="lowi"><span class="thumb">${ic('alert')}</span><div><b style="font-size:14px">${esc(p.name)}</b><br><small>${esc(p.variant)}</small></div><div class="r"><b>${num(p.stock)} left</b><small>Min ${p.min}</small></div></div>`;
function salesTable(list,full=true){if(!list.length)return '<div class="empty">No sales recorded yet.</div>';return `<div class="tw"><table class="t"><thead><tr><th>Invoice</th><th>Customer</th><th>Payment</th>${full?'<th>Status</th><th>Profit</th>':''}<th>Amount</th><th>Time</th><th></th></tr></thead><tbody>${list.map(s=>`<tr><td><span class="mono">${esc(s.inv)}</span>${s.type==='Proforma'?' <span class="st gold">Proforma</span>':''}</td><td><b>${esc(s.customer)}</b><br><small style="color:var(--muted)">${s.items.length} item${s.items.length==1?'':'s'}</small></td><td>${esc(s.payment)}</td>${full?`<td><span class="st ${s.status==='Paid'?'ok':s.status==='Unpaid'?'out':'info'}">${esc(s.status)}</span></td><td class="pos">+${money(profit(s))}</td>`:''}<td><b>${money(total(s))}</b></td><td>${rel(s.date)}</td><td><a class="btn btn-light btn-sm" href="#/app/invoice/${encodeURIComponent(s.inv)}">${ic('printer')}Print</a></td></tr>`).join('')}</tbody></table></div>`}

let pf={cat:'',st:'',q:''};
PAGES.products=()=>{
 const units=D.products.reduce((a,p)=>a+p.stock,0),cv=D.products.reduce((a,p)=>a+p.stock*p.cost,0),pp=D.products.reduce((a,p)=>a+p.stock*(p.price-p.cost),0),low=D.products.filter(p=>p.stock<=p.min).length;
 const cats=[...new Set(D.products.map(p=>p.cat))];
 const list=D.products.filter(p=>(!pf.cat||p.cat===pf.cat)&&(!pf.st||stockStatus(p)[0]===pf.st)&&(!pf.q||(p.name+p.variant+p.sku).toLowerCase().includes(pf.q.toLowerCase())));
 return `<div class="ph"><div><h1>Products & Inventory</h1><p>Manage roofing products, stock levels, pricing and potential profit.</p></div><div class="acts"><button class="btn btn-light" onclick="receiveStock()">${ic('down')}Receive Stock</button><button class="btn btn-gold" onclick="editProduct()">${ic('plus')}Add Product</button></div></div>
 <div class="kpis">${kpi('box','b','Units in Stock',num(units))}${kpi('coins','g','Inventory Cost Value',money(cv))}${kpi('trend','gr','Potential Gross Profit',money(pp))}${kpi('alert','r','Low Stock Products',low)}</div>
 <div class="panel"><div class="hd"><div><h3>Inventory List</h3><p>${list.length} of ${D.products.length} products shown</p></div><div class="filters"><input placeholder="Search…" value="${esc(pf.q)}" oninput="pf.q=this.value;rerenderKeep(this)"><select onchange="pf.cat=this.value;render()"><option value="">All categories</option>${cats.map(c=>`<option ${pf.cat===c?'selected':''}>${esc(c)}</option>`).join('')}</select><select onchange="pf.st=this.value;render()"><option value="">All stock</option><option value="ok" ${pf.st==='ok'?'selected':''}>In stock</option><option value="low" ${pf.st==='low'?'selected':''}>Low stock</option><option value="out" ${pf.st==='out'?'selected':''}>Out of stock</option></select></div></div>
 <div class="tw"><table class="t"><thead><tr><th>Product</th><th>SKU</th><th>Category</th><th>Cost Price</th><th>Selling Price</th><th>Profit / Unit</th><th>Stock</th><th>Status</th><th>Action</th></tr></thead><tbody>${list.map(p=>{const[c,t]=stockStatus(p);return`<tr><td><div class="pn"><span class="thumb">${ic('box')}</span><div><b>${esc(p.name)}</b><small>${esc(p.variant)}</small></div></div></td><td class="mono">${esc(p.sku)}</td><td>${esc(p.cat)}</td><td>${money(p.cost)}</td><td>${money(p.price)}</td><td class="pos">+${money(p.price-p.cost)}</td><td><b>${num(p.stock)}</b></td><td><span class="st ${c}">${t}</span></td><td><button class="btn btn-light btn-sm" onclick="receiveStock('${p.id}')">Add Stock</button> <button class="btn btn-light btn-sm" onclick="editProduct('${p.id}')">${ic('edit')}</button></td></tr>`}).join('')||'<tr><td colspan="9" class="empty">No products match.</td></tr>'}</tbody></table></div></div>`};
function rerenderKeep(el){const pos=el.selectionStart;render();const n=document.querySelector('.filters input');if(n){n.focus();n.setSelectionRange(pos,pos)}}
function editProduct(id){const p=id?prod(id):{name:'',variant:'',sku:'',cat:'Stone Coated',cost:'',price:'',stock:0,min:D.settings.lowDefault};
 openM(id?'Edit Product':'Add Product',`${fld('Product Name','name',p.name,'text','required')}<div class="fg2">${fld('Variant / Colour / Size','variant',p.variant)}${fld('SKU','sku',p.sku)}</div><div class="field"><label>Category</label><input name="cat" list="catl" value="${esc(p.cat)}" required><datalist id="catl">${[...new Set(D.products.map(x=>x.cat))].map(c=>`<option>${esc(c)}</option>`).join('')}</datalist></div><div class="fg2">${fld('Cost Price','cost',p.cost,'number','step="0.01" min="0" required')}${fld('Selling Price','price',p.price,'number','step="0.01" min="0" required')}${id?'':fld('Opening Stock','stock',p.stock,'number','min="0"')}${fld('Minimum Stock Level','min',p.min,'number','min="0"')}</div>${id?`<button type="button" class="btn btn-danger btn-sm" onclick="delProduct('${id}')">${ic('trash')}Delete product</button>`:''}`,id?'Save Changes':'Add Product',f=>{
  const o={name:f.name.trim(),variant:f.variant.trim(),sku:f.sku.trim()||f.name.slice(0,4).toUpperCase()+'-'+uid().slice(0,4).toUpperCase(),cat:f.cat.trim(),cost:+f.cost,price:+f.price,min:+f.min||0};
  if(id)Object.assign(p,o);else{const np={id:'p'+uid(),...o,stock:+f.stock||0};D.products.push(np);if(np.stock)D.movements.push({date:new Date().toISOString(),pid:np.id,type:'Stock In',qty:np.stock,ref:'OPENING',bal:np.stock})}
  save();render();toast(id?'Product updated':'Product added')})}
function delProduct(id){if(!confirm('Delete this product?'))return;D.products=D.products.filter(p=>p.id!==id);save();closeM();render();toast('Product deleted')}
const prodOpts=()=>D.products.map(p=>[p.id,`${p.name} – ${p.variant} (${num(p.stock)} in stock)`]);
let refN=()=>String(D.movements.length+101).padStart(4,'0');
function receiveStock(pid){openM('Receive Stock',`${sel('Product','pid',prodOpts(),pid)}<div class="fg2">${fld('Quantity Received','qty','','number','min="1" required')}${fld('Reference (optional)','ref','STK-'+refN())}</div>`,'Receive Stock',f=>{const p=prod(f.pid);p.stock+=+f.qty;D.movements.push({date:new Date().toISOString(),pid:p.id,type:'Stock In',qty:+f.qty,ref:f.ref,bal:p.stock});save();render();toast(`${num(f.qty)} units added to ${p.name}`)})}
function adjustStock(){openM('Stock Adjustment',`${sel('Product','pid',prodOpts())}${sel('Type','type',['Adjustment','Damaged'])}<div class="fg2">${fld('Quantity change (use minus to remove)','qty','','number','required')}${fld('Reference','ref','ADJ-'+refN())}</div>`,'Save Adjustment',f=>{const p=prod(f.pid);let q=+f.qty;if(f.type==='Damaged')q=-Math.abs(q);if(D.settings.noNegative&&p.stock+q<0){alert('Stock cannot go below zero.');return false}p.stock+=q;D.movements.push({date:new Date().toISOString(),pid:p.id,type:f.type,qty:q,ref:f.ref,bal:p.stock});save();render();toast('Stock adjusted')})}

let mvF='';
PAGES.inventory=()=>{const units=D.products.reduce((a,p)=>a+p.stock,0);const tm=D.movements.filter(m=>isToday(m.date));const inn=tm.filter(m=>m.qty>0).reduce((a,m)=>a+m.qty,0),out=tm.filter(m=>m.qty<0).reduce((a,m)=>a+m.qty,0);const low=D.products.filter(p=>p.stock<=p.min);
 const mv=D.movements.slice().reverse().filter(m=>!mvF||m.type===mvF);
 return `<div class="ph"><div><h1>Inventory Control</h1><p>Monitor stock levels, stock movement, receiving and inventory adjustments.</p></div><div class="acts"><button class="btn btn-light" onclick="adjustStock()">${ic('sliders')}Adjustment</button><button class="btn btn-gold" onclick="receiveStock()">${ic('down')}Receive Stock</button></div></div>
 <div class="kpis">${kpi('box','b','Current Units',num(units))}${kpi('down','gr','Stock Received Today','+'+num(inn))}${kpi('up','r','Stock Out Today',num(out))}${kpi('alert','g','Low Stock Items',low.length)}</div>
 <div class="g2"><div class="panel"><div class="hd"><div><h3>Stock Flow</h3><p>Today's movement through the warehouse</p></div></div><div class="flow"><div class="n"><b class="pos">+${num(inn)}</b><small>Stock Received</small></div><span class="ar">${ic('arrow')}</span><div class="n"><b style="color:var(--navy)">${num(units)}</b><small>Current Stock</small></div><span class="ar">${ic('arrow')}</span><div class="n"><b class="neg">${num(out)}</b><small>Stock Out</small></div></div></div>
 <div class="panel"><div class="hd"><div><h3>Low Stock Alerts</h3><p>Products that need restocking</p></div></div>${low.length?low.map(lowItem).join(''):'<div class="empty">No low stock items.</div>'}</div></div>
 <div class="panel"><div class="hd"><div><h3>Stock Movement History</h3><p>Every change made to inventory</p></div><div class="filters"><select onchange="mvF=this.value;render()"><option value="">All movements</option>${['Stock In','Sale','Adjustment','Damaged'].map(t=>`<option ${mvF===t?'selected':''}>${t}</option>`).join('')}</select></div></div>
 <div class="tw"><table class="t"><thead><tr><th>Date</th><th>Product</th><th>Movement</th><th>Quantity</th><th>Reference</th><th>Balance</th><th>Recorded By</th></tr></thead><tbody>${mv.map(m=>{const p=prod(m.pid)||{name:'(deleted)',variant:''};return`<tr><td>${fdate(m.date)}<br><small style="color:var(--muted)">${ftime(m.date)}</small></td><td><b>${esc(p.name)}</b><br><small style="color:var(--muted)">${esc(p.variant)}</small></td><td><span class="st ${m.type==='Stock In'?'ok':m.type==='Sale'?'info':m.type==='Damaged'?'out':'low'}">${m.type}</span></td><td class="${m.qty>0?'pos':'neg'}">${m.qty>0?'+':''}${num(m.qty)}</td><td class="mono">${esc(m.ref)}</td><td>${num(m.bal)}</td><td>${esc(D.auth.display)}</td></tr>`}).join('')||'<tr><td colspan="7" class="empty">No movements yet.</td></tr>'}</tbody></table></div></div>`};

/* sales */
let cart={items:[],customer:'',phone:'',location:'',product:'',date:new Date().toISOString().slice(0,10),type:'Invoice',discount:0,installation:0,transport:0,fixers:0,payment:'Cash'};
let pick='';
PAGES.sales=()=>{const p=prod(pick);const s={...cart};const sub=subT(s),prof=profit(s),tot=total(s);
 return `<div class="ph"><div><h1>Sales Management</h1><p>Record customer purchases, create proforma invoices and print them instantly.</p></div><div class="acts"><a class="btn btn-light" href="javascript:void(0)" onclick="document.getElementById('sales-history').scrollIntoView({behavior:'smooth'})">${ic('file')}View Sales History</a></div></div>
 <div class="g2"><div class="panel"><div class="hd"><div><h3>Create New Sale</h3><p>Enter customer details and add products to the order</p></div></div>
  <div class="fg2">${cf('Customer Name','customer','text','e.g. Mr. Evans')}${cf('Phone Number','phone','tel','')}${cf('Location','location','text','')}${cf('Product / Roof Type','product','text','e.g. Eurotiles')}${cf('Invoice Date','date','date','')}<div class="field"><label>Document Type</label><select onchange="cart.type=this.value;render()"><option ${cart.type==='Invoice'?'selected':''} value="Invoice">Invoice (sale – deducts stock)</option><option ${cart.type==='Proforma'?'selected':''} value="Proforma">Proforma Invoice (quotation)</option></select></div></div>
  <div style="border-top:1px solid var(--line);margin:8px 0 16px"></div>
  <h3 style="font-size:15px;color:var(--navy);margin-bottom:12px">Add Product <small style="color:var(--muted);font-weight:500">· Select an item and quantity</small></h3>
  <div class="fg3"><div class="field" style="margin:0"><label>Product</label><select id="pk" onchange="pick=this.value;render()"><option value="">Choose a product…</option>${D.products.map(x=>`<option value="${x.id}" ${pick===x.id?'selected':''}>${esc(x.name)} – ${esc(x.variant)}</option>`).join('')}<option value="__custom" ${pick==='__custom'?'selected':''}>+ Custom item (not in stock list)</option></select></div><div class="field" style="margin:0"><label>Quantity</label><input id="pq" type="number" min="1" value="1"></div><button class="btn btn-navy" onclick="addLine()">${ic('plus')}Add</button></div>
  ${pick==='__custom'?`<div class="fg2" style="margin-top:12px">${'<div class="field"><label>Item name</label><input id="cn"></div><div class="field"><label>Unit price</label><input id="cp" type="number" step="0.01" min="0"></div>'}</div>`:''}
  <div class="infos"><div><small>SELLING PRICE</small><b>${money(p?p.price:0)}</b></div><div><small>COST PRICE</small><b>${money(p?p.cost:0)}</b></div><div><small>PROFIT / UNIT</small><b class="pos">${money(p?p.price-p.cost:0)}</b></div><div><small>AVAILABLE STOCK</small><b>${p?num(p.stock):0}</b></div></div>
 </div>
 <div class="panel"><div class="hd"><div><h3>Order Summary</h3><p>Current customer ${cart.type==='Proforma'?'quotation':'sale'}</p></div></div>
  <div style="max-height:300px;overflow:auto">${cart.items.length?cart.items.map((i,k)=>`<div class="oi"><div style="flex:1;min-width:0"><b style="font-size:13.5px">${esc(i.name)}</b><br><small style="color:var(--muted)">@ ${money(i.price)}</small></div><input class="q" type="number" min="1" value="${i.qty}" onchange="cart.items[${k}].qty=Math.max(1,+this.value);render()"><b style="min-width:92px;text-align:right">${money(i.qty*i.price)}</b><button class="x" onclick="cart.items.splice(${k},1);render()">${ic('x')}</button></div>`).join(''):'<div class="empty">No products added to this sale yet.</div>'}</div>
  <div style="margin-top:12px"><div class="sumrow"><span>Subtotal</span><b>${money(sub)}</b></div>
  <div class="fg2" style="margin-top:8px">${nf('Discount','discount')}${nf('Installation','installation')}${nf('Transportation','transport')}${nf('Fixers','fixers')}</div>
  <div class="sumrow"><span>Estimated Profit</span><b class="pos">${money(prof)}</b></div><div class="sumrow tot"><span>${cart.type==='Proforma'?'Grand Total':'Total Due'}</span><span>${money(tot)}</span></div>
  <div class="field" style="margin-top:12px"><label>Payment Method</label><select onchange="cart.payment=this.value">${['Cash','MoMo','Bank','Cheque','Credit'].map(m=>`<option ${cart.payment===m?'selected':''}>${m}</option>`).join('')}</select></div>
  <button class="btn btn-gold" style="width:100%;justify-content:center" onclick="completeSale()">${ic('printer')}${cart.type==='Proforma'?'Save & Print Proforma':'Complete Sale & Print Invoice'}</button></div>
 </div></div>
 <div class="panel" id="sales-history"><div class="hd"><div><h3>Sales History</h3><p>All invoices and proforma invoices · click Print to reprint or save as PDF</p></div><div class="filters"><input placeholder="Search invoice or customer…" value="${esc(sq)}" oninput="sq=this.value;rerenderKeep2(this)"></div></div>${salesTable(D.sales.slice().reverse().filter(s=>!sq||(s.inv+s.customer).toLowerCase().includes(sq.toLowerCase())))}</div>`};
let sq='';
function rerenderKeep2(el){const pos=el.selectionStart;render();const n=document.querySelector('#sales-history .filters input');if(n){n.focus();n.setSelectionRange(pos,pos)}}
const cf=(l,k,t,ph)=>`<div class="field"><label>${l}</label><input type="${t}" value="${esc(cart[k])}" placeholder="${ph}" oninput="cart.${k}=this.value"></div>`;
const nf=(l,k)=>`<div class="field" style="margin-bottom:8px"><label>${l}</label><input type="number" min="0" step="0.01" value="${cart[k]||''}" placeholder="0.00" onchange="cart.${k}=+this.value||0;render()"></div>`;
function addLine(){const q=Math.max(1,+$('#pq').value||1);if(pick==='__custom'){const n=$('#cn').value.trim(),pr=+$('#cp').value;if(!n||!pr){alert('Enter the item name and unit price.');return}cart.items.push({pid:null,name:n,qty:q,price:pr,cost:0})}else{const p=prod(pick);if(!p){alert('Choose a product first.');return}const ex=cart.items.find(i=>i.pid===p.id);if(ex)ex.qty+=q;else cart.items.push({pid:p.id,name:p.name+(p.variant?' – '+p.variant:''),qty:q,price:p.price,cost:p.cost})}render()}
function completeSale(){if(!cart.customer.trim()){alert('Please enter the customer name.');return}if(!cart.items.length){alert('Add at least one product.');return}
 if(cart.type==='Invoice'&&D.settings.noNegative){for(const i of cart.items){const p=i.pid&&prod(i.pid);if(p&&p.stock<i.qty){alert(`Not enough stock for ${p.name} (${p.stock} left).`);return}}}
 const inv=(D.settings.prefix||'INV-')+D.settings.next++;const d=new Date(cart.date+'T'+new Date().toTimeString().slice(0,8));
 const s={inv,type:cart.type,date:isNaN(d)?new Date().toISOString():d.toISOString(),customer:cart.customer.trim(),phone:cart.phone,location:cart.location,product:cart.product,items:cart.items,discount:+cart.discount||0,installation:+cart.installation||0,transport:+cart.transport||0,fixers:+cart.fixers||0,payment:cart.payment,status:cart.type==='Proforma'?'Quotation':cart.payment==='Credit'?'Unpaid':'Paid',by:D.auth.display};
 if(s.type==='Invoice')s.items.forEach(i=>{const p=i.pid&&prod(i.pid);if(p){p.stock-=i.qty;D.movements.push({date:s.date,pid:p.id,type:'Sale',qty:-i.qty,ref:inv,bal:p.stock})}});
 D.sales.push(s);save();cart={items:[],customer:'',phone:'',location:'',product:'',date:new Date().toISOString().slice(0,10),type:'Invoice',discount:0,installation:0,transport:0,fixers:0,payment:'Cash'};pick='';toast(inv+' saved');location.hash='#/app/invoice/'+encodeURIComponent(inv)}

/* invoice */
PAGES.invoice=(arg)=>{const s=D.sales.find(x=>x.inv===decodeURIComponent(arg||''));if(!s)return '<div class="panel empty">Invoice not found.</div>';const S=D.settings;const pro=s.type==='Proforma';
 const rows=s.items.map((i,k)=>`<tr><td>${k+1}</td><td>${esc(i.name).toUpperCase()}</td><td class="r">${num(i.qty)}</td><td class="r">${Number(i.price).toLocaleString('en-US',{minimumFractionDigits:2})}</td><td class="r">${(i.qty*i.price).toLocaleString('en-US',{minimumFractionDigits:2})}</td></tr>`).join('');
 const L=(l,v,c='')=>v?`<div class="${c}"><span>${l}</span><b>${money(v)}</b></div>`:'';
 return `<div class="invwrap"><div class="invbar"><button class="btn btn-light" onclick="history.back()">${ic('back')}Back</button><button class="btn btn-gold" onclick="window.print()">${ic('printer')}Print Invoice</button><button class="btn btn-navy" onclick="savePdf('${esc(s.inv)}')">${ic('download')}Save as PDF</button>${s.status==='Unpaid'?`<button class="btn btn-light" onclick="markPaid('${esc(s.inv)}')">${ic('check')}Mark as Paid</button>`:''}<button class="btn btn-danger" onclick="delSale('${esc(s.inv)}')">${ic('trash')}Delete</button></div>
 <div class="sheet" id="sheet"><div class="wm"><img src="${LOGO}" alt=""></div>
  <div class="ihd"><img src="${LOGO}" alt=""><div><h2>${esc(S.name)}</h2><div class="sub">${esc(S.tagline).toUpperCase()}</div></div>${S.showContact?`<div class="ct"><b>LOC:</b> ${esc(S.location).toUpperCase()}<br><b>TEL:</b> ${esc(S.phone)}<br><b>EMAIL:</b> ${esc(S.email)}</div>`:''}</div>
  <div class="ttl"><h1>${pro?'PROFORMA INVOICE':'INVOICE'}</h1><div style="text-align:right"><div class="mono" style="font-size:14px">${esc(s.inv)}</div><div>DATE: ${new Date(s.date).toLocaleDateString('en-GB')}</div></div></div>
  <div class="meta"><div><span>CUSTOMER</span>${esc(s.customer).toUpperCase()}</div><div><span>TEL</span>${esc(s.phone)}</div><div><span>LOCATION</span>${esc(s.location).toUpperCase()}</div><div><span>PRODUCT</span>${esc(s.product||'').toUpperCase()}</div>${!pro?`<div><span>PAYMENT</span>${esc(s.payment).toUpperCase()}</div><div><span>STATUS</span>${esc(s.status).toUpperCase()}</div>`:''}</div>
  <table><thead><tr><th style="width:34px">#</th><th>PRODUCT</th><th class="r">QUANTITY</th><th class="r">UNIT PRICE</th><th class="r">PRICE (GH₵)</th></tr></thead><tbody>${rows}</tbody></table>
  <div class="tots"><div><span>TOTAL</span><b>${money(subT(s))}</b></div>${L('DISCOUNT',-s.discount)}${L('INSTALLATION',s.installation)}${L('TRANSPORTATION',s.transport)}${L('FIXERS',s.fixers)}<div class="gt"><span>GRAND-TOTAL</span><span>${money(total(s))}</span></div></div>
  ${pro?`<div class="terms"><b>TERMS & CONDITIONS</b>${esc(S.terms).replace(/\n/g,'<br>')}</div>`:''}
  <div class="sign"><div>CUSTOMER SIGNATURE</div><div>APPROVED BY</div></div>
  <div class="foot">${esc(S.footer)} · ${esc(S.name)} · ${esc(S.phone)}</div>
 </div><p style="color:var(--muted);font-size:13px;text-align:center;max-width:520px">To save a PDF: click <b>Save as PDF</b>, then choose <b>"Save as PDF"</b> as the printer/destination in the print window.</p></div>`};
function savePdf(inv){const t=document.title;document.title=inv+' – '+D.settings.name;window.print();setTimeout(()=>document.title=t,1000)}
function markPaid(inv){const s=D.sales.find(x=>x.inv===inv);s.status='Paid';save();render();toast('Marked as paid')}
function delSale(inv){if(!confirm('Delete '+inv+'? Stock taken by this sale will be returned.'))return;const s=D.sales.find(x=>x.inv===inv);if(s.type==='Invoice')s.items.forEach(i=>{const p=i.pid&&prod(i.pid);if(p){p.stock+=i.qty;D.movements.push({date:new Date().toISOString(),pid:p.id,type:'Adjustment',qty:i.qty,ref:'VOID '+inv,bal:p.stock})}});D.sales=D.sales.filter(x=>x!==s);save();toast(inv+' deleted');location.hash='#/app/sales'}

/* customers */
let cF='';
function customerList(){const m={};D.customers.forEach(c=>m[c.name.toLowerCase()]={...c,orders:0,spent:0,out:0,last:null});D.sales.forEach(s=>{const k=s.customer.toLowerCase();const c=m[k]||(m[k]={name:s.customer,phone:s.phone,location:s.location,orders:0,spent:0,out:0,last:null});if(!c.phone&&s.phone)c.phone=s.phone;if(!c.location&&s.location)c.location=s.location;if(s.type==='Invoice'){c.orders++;c.spent+=total(s);if(s.status==='Unpaid')c.out+=total(s)}if(!c.last||new Date(s.date)>new Date(c.last))c.last=s.date});return Object.values(m).sort((a,b)=>new Date(b.last||0)-new Date(a.last||0))}
PAGES.customers=()=>{const cs=customerList();const list=cs.filter(c=>!cF||(cF==='credit'?c.out>0:c.out===0));const spent=cs.reduce((a,c)=>a+c.spent,0),out=cs.reduce((a,c)=>a+c.out,0);
 return `<div class="ph"><div><h1>Customers</h1><p>View customer activity, purchase history and outstanding balances.</p></div><div class="acts"><button class="btn btn-light" onclick="exportCustomers()">${ic('download')}Export</button><button class="btn btn-gold" onclick="addCustomer()">${ic('plus')}Add Customer</button></div></div>
 <div class="kpis">${kpi('users','b','Total Customers',cs.length)}${kpi('coins','g','Customer Sales Value',money(spent))}${kpi('alert','r','Outstanding Balance',money(out))}${kpi('target','p','Credit Customers',cs.filter(c=>c.out>0).length)}</div>
 <div class="panel"><div class="hd"><div><h3>Customer Directory</h3><p>Manage customer accounts and purchase activity</p></div><div class="filters"><select onchange="cF=this.value;render()"><option value="">All customers</option><option value="active" ${cF==='active'?'selected':''}>Active</option><option value="credit" ${cF==='credit'?'selected':''}>Credit</option></select></div></div>
 <div class="tw"><table class="t"><thead><tr><th>Customer</th><th>Location</th><th>Orders</th><th>Total Spent</th><th>Outstanding</th><th>Last Activity</th><th>Status</th><th>Action</th></tr></thead><tbody>${list.map(c=>`<tr><td><div class="pn"><span class="av" style="width:38px;height:38px;font-size:14px">${esc(c.name[0]||'?').toUpperCase()}</span><div><b>${esc(c.name)}</b><small>${esc(c.phone||'—')}</small></div></div></td><td>${esc(c.location||'—')}</td><td>${c.orders}</td><td><b>${money(c.spent)}</b></td><td class="${c.out?'neg':''}">${money(c.out)}</td><td>${c.last?rel(c.last):'—'}</td><td><span class="st ${c.out?'low':'ok'}">${c.out?'Credit':'Active'}</span></td><td><button class="btn btn-light btn-sm" onclick="newSaleFor('${esc(c.name).replace(/'/g,"\\'")}','${esc(c.phone||'')}','${esc(c.location||'')}')">New Sale</button></td></tr>`).join('')||'<tr><td colspan="8" class="empty">No customers yet.</td></tr>'}</tbody></table></div></div>`};
function newSaleFor(n,p,l){cart.customer=n;cart.phone=p;cart.location=l;location.hash='#/app/sales'}
function addCustomer(){openM('Add Customer',`${fld('Customer Name','name','','text','required')}<div class="fg2">${fld('Phone','phone')}${fld('Location','location')}</div>`,'Add Customer',f=>{D.customers.push({name:f.name.trim(),phone:f.phone,location:f.location});save();render();toast('Customer added')})}
function csv(name,rows){const c=rows.map(r=>r.map(v=>`"${String(v??'').replace(/"/g,'""')}"`).join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([c],{type:'text/csv'}));a.download=name;a.click()}
function exportCustomers(){csv('customers.csv',[['Customer','Phone','Location','Orders','Total Spent','Outstanding'],...customerList().map(c=>[c.name,c.phone,c.location,c.orders,c.spent,c.out])])}

/* expenses */
const ECATS=['Transport','Loading','Fuel','Warehouse','Utilities','Salaries','Rent','Other'];
PAGES.expenses=()=>{const now=new Date(),m0=new Date(now.getFullYear(),now.getMonth(),1);const mon=D.expenses.filter(e=>new Date(e.date)>=m0);const tm=mon.reduce((a,e)=>a+e.amt,0),td=D.expenses.filter(e=>isToday(e.date)).reduce((a,e)=>a+e.amt,0);const B=+D.settings.budget||0;const used=B?tm/B*100:0;
 const byc=ECATS.map(c=>[c,mon.filter(e=>e.cat===c).reduce((a,e)=>a+e.amt,0)]).filter(x=>x[1]>0);const mx=Math.max(1,...byc.map(x=>x[1]));
 return `<div class="ph"><div><h1>Expenses</h1><p>Track business operating costs and understand your true net profit.</p></div><div class="acts"><button class="btn btn-light" onclick="csv('expenses.csv',[['Date','Category','Description','Payment','Amount'],...D.expenses.map(e=>[fdate(e.date),e.cat,e.desc,e.pay,e.amt])])">${ic('download')}Export</button><button class="btn btn-gold" onclick="addExpense()">${ic('plus')}Record Expense</button></div></div>
 <div class="kpis">${kpi('coins','g','Expenses This Month',money(tm))}${kpi('down','r',"Today's Expenses",money(td))}${kpi('target','b','Monthly Budget',money(B))}${kpi('percent','p','Budget Used',used.toFixed(1)+'%','',used>90?'dn':'')}</div>
 <div class="g2"><div class="panel"><div class="hd"><div><h3>Expense Breakdown</h3><p>Spending by category this month</p></div></div><div class="bars">${byc.length?byc.map(([c,v])=>`<div class="row"><div class="l"><span>${c}</span><span>${money(v)}</span></div><div class="track"><div class="fillb" style="width:${v/mx*100}%"></div></div></div>`).join(''):'<div class="empty">No expenses this month.</div>'}</div></div>
 <div class="panel"><div class="hd"><div><h3>Budget Usage</h3><p>Monthly expense allowance</p></div></div><div class="donut">${donut(used,'Budget Used',used>90?'#dc2626':'#c9a24b')}<div class="minis"><div><small>Spent</small><b>${money(tm)}</b></div><div><small>Remaining</small><b>${money(Math.max(0,B-tm))}</b></div></div></div></div></div>
 <div class="panel"><div class="hd"><div><h3>Expense History</h3><p>Recent operating expenses recorded</p></div></div><div class="tw"><table class="t"><thead><tr><th>Date</th><th>Category</th><th>Description</th><th>Payment</th><th>Recorded By</th><th>Amount</th><th></th></tr></thead><tbody>${D.expenses.slice().sort((a,b)=>new Date(b.date)-new Date(a.date)).map(e=>`<tr><td>${fdate(e.date)}</td><td><span class="st gold">${esc(e.cat)}</span></td><td>${esc(e.desc)}</td><td>${esc(e.pay)}</td><td>${esc(D.auth.display)}</td><td class="neg">-${money(e.amt)}</td><td><button class="btn btn-light btn-sm" onclick="delExpense('${e.id}')">${ic('trash')}</button></td></tr>`).join('')||'<tr><td colspan="7" class="empty">No expenses yet.</td></tr>'}</tbody></table></div></div>`};
function addExpense(){openM('Record Expense',`<div class="fg2">${fld('Date','date',new Date().toISOString().slice(0,10),'date','required')}${sel('Category','cat',ECATS)}</div>${fld('Description','desc','','text','required')}<div class="fg2">${sel('Payment','pay',['Cash','MoMo','Bank'])}${fld('Amount','amt','','number','step="0.01" min="0" required')}</div>`,'Save Expense',f=>{D.expenses.push({id:uid(),date:new Date(f.date+'T12:00').toISOString(),cat:f.cat,desc:f.desc,pay:f.pay,amt:+f.amt});save();render();toast('Expense recorded')})}
function delExpense(id){if(!confirm('Delete this expense?'))return;D.expenses=D.expenses.filter(e=>e.id!==id);save();render()}

/* reports */
let rp='month';
function range(k){const n=new Date();let a,b=new Date(+n+1);if(k==='7')a=new Date(+today0()-6*864e5);else if(k==='month')a=new Date(n.getFullYear(),n.getMonth(),1);else if(k==='last'){a=new Date(n.getFullYear(),n.getMonth()-1,1);b=new Date(n.getFullYear(),n.getMonth(),1)}else a=new Date(n.getFullYear(),0,1);return[a,b]}
PAGES.reports=()=>{const[a,b]=range(rp);const inR=d=>{d=new Date(d);return d>=a&&d<b};const ss=realSales().filter(s=>inR(s.date));const rev=ss.reduce((x,s)=>x+total(s),0),gp=ss.reduce((x,s)=>x+profit(s),0),ex=D.expenses.filter(e=>inR(e.date)).reduce((x,e)=>x+e.amt,0),np=gp-ex;const units=ss.reduce((x,s)=>x+s.items.reduce((y,i)=>y+i.qty,0),0);
 const n=new Date();const months=[...Array(6)].map((_,i)=>new Date(n.getFullYear(),n.getMonth()-5+i,1));const mr=months.map(m=>{const e=new Date(m.getFullYear(),m.getMonth()+1,1);const l=realSales().filter(s=>{const d=new Date(s.date);return d>=m&&d<e});return[l.reduce((x,s)=>x+total(s),0),l.reduce((x,s)=>x+profit(s),0)]});
 const tp={};ss.forEach(s=>s.items.forEach(i=>{const k=i.name;tp[k]=tp[k]||{rev:0,q:0};tp[k].rev+=i.qty*i.price;tp[k].q+=i.qty}));const top=Object.entries(tp).sort((x,y)=>y[1].rev-x[1].rev).slice(0,5);
 const pm={};ss.forEach(s=>pm[s.payment]=(pm[s.payment]||0)+1);
 const days=[...Array(7)].map((_,i)=>new Date(+today0()-(6-i)*864e5));const dv=days.map(d=>realSales().filter(s=>{const x=new Date(s.date);return x>=d&&x<new Date(+d+864e5)}).reduce((y,s)=>y+total(s),0));
 return `<div class="ph"><div><h1>Reports & Analytics</h1><p>Monitor business performance, revenue, profit and product sales.</p></div><div class="acts"><div class="filters"><select onchange="rp=this.value;render()">${[['7','Last 7 Days'],['month','This Month'],['last','Last Month'],['year','This Year']].map(([v,t])=>`<option value="${v}" ${rp===v?'selected':''}>${t}</option>`).join('')}</select></div><button class="btn btn-gold" onclick="exportReport()">${ic('download')}Export Report</button></div></div>
 <div class="kpis">${kpi('coins','g','Total Revenue',money(rev))}${kpi('trend','gr','Gross Profit',money(gp))}${kpi('down','r','Business Expenses',money(ex))}${kpi('target','p','Net Profit',money(np),rev?(np/rev*100).toFixed(1)+'%':'',np>=0?'up':'dn')}</div>
 <div class="g2"><div class="panel"><div class="hd"><div><h3>Revenue & Profit Trend</h3><p>Six-month business performance</p></div><div style="display:flex;gap:14px;font-size:12.5px;font-weight:600"><span style="display:flex;gap:6px;align-items:center"><i style="width:10px;height:10px;border-radius:3px;background:#0b1b33"></i>Revenue</span><span style="display:flex;gap:6px;align-items:center"><i style="width:10px;height:10px;border-radius:3px;background:#c9a24b"></i>Gross Profit</span></div></div>${barChart(months.map(m=>m.toLocaleDateString('en-US',{month:'short'})),[mr.map(x=>x[0]),mr.map(x=>x[1])],['#0b1b33','#c9a24b'])}</div>
 <div class="panel"><div class="hd"><div><h3>Profit Performance</h3><p>Current profit margins</p></div></div><div class="donut">${donut(rev?gp/rev*100:0,'Gross Margin')}<div class="minis"><div><small>Net Margin</small><b>${rev?(np/rev*100).toFixed(1):0}%</b></div><div><small>Sales Transactions</small><b>${ss.length}</b></div><div><small>Units Sold</small><b>${num(units)}</b></div><div><small>Avg. Sale Value</small><b>${money(ss.length?rev/ss.length:0)}</b></div></div></div></div></div>
 <div class="g2e"><div class="panel"><div class="hd"><div><h3>Top Selling Products</h3><p>Products generating the most revenue</p></div><a class="btn btn-light btn-sm" href="#/app/products">View Inventory</a></div>${top.length?top.map(([k,v],i)=>`<div class="lowi"><span class="thumb" style="background:#fbf5e6;color:#a8802a;font-weight:800">${i+1}</span><div><b style="font-size:14px">${esc(k)}</b><br><small>${num(v.q)} units sold</small></div><div class="r"><b style="color:var(--navy)">${money(v.rev)}</b></div></div>`).join(''):'<div class="empty">No sales in this period.</div>'}</div>
 <div class="panel"><div class="hd"><div><h3>Payment Methods</h3><p>Sales payment distribution · ${ss.length} transactions</p></div></div><div class="bars">${Object.keys(pm).length?Object.entries(pm).map(([k,v])=>`<div class="row"><div class="l"><span>${k}</span><span>${Math.round(v/ss.length*100)}%</span></div><div class="track"><div class="fillb" style="width:${v/ss.length*100}%"></div></div></div>`).join(''):'<div class="empty">No sales in this period.</div>'}</div></div></div>
 <div class="panel"><div class="hd"><div><h3>Daily Sales Activity</h3><p>Revenue generated during the last 7 days</p></div></div>${barChart(days.map(d=>d.toLocaleDateString('en-US',{weekday:'short'})),[dv],['#1e3a5f'],200)}</div>`};
function exportReport(){csv('sales-report.csv',[['Invoice','Type','Date','Customer','Phone','Location','Payment','Status','Subtotal','Discount','Installation','Transport','Fixers','Total','Profit'],...D.sales.map(s=>[s.inv,s.type,fdate(s.date),s.customer,s.phone,s.location,s.payment,s.status,subT(s),s.discount,s.installation,s.transport,s.fixers,total(s),profit(s)])])}

/* settings */
let stab='business';
PAGES.settings=()=>{const S=D.settings;const T=(k,l,icn)=>`<button class="${stab===k?'on':''}" onclick="stab='${k}';render()">${ic(icn)}${l}</button>`;const sf=(l,k,t='text')=>`<div class="field"><label>${l}</label><input data-k="${k}" type="${t}" value="${esc(S[k])}"></div>`;const tg=(k,b,s)=>`<div class="tog"><div><b>${b}</b><small>${s}</small></div><label class="sw"><input type="checkbox" data-k="${k}" ${S[k]?'checked':''}><span></span></label></div>`;
 let body='';
 if(stab==='business')body=`<div class="panel"><div class="hd"><div><h3>Business Profile</h3><p>Company information shown on invoices and throughout the system</p></div></div><div class="fg2">${sf('Business Name','name')}${sf('Tagline','tagline')}${sf('Phone Number','phone')}${sf('Email Address','email')}</div>${sf('Business Location','location')}</div><div class="panel" style="margin-top:18px"><div class="hd"><div><h3>Financial Preferences</h3><p>Currency and budgeting</p></div></div><div class="fg2"><div class="field"><label>Currency Symbol</label><select data-k="currency"><option ${S.currency==='GH₵'?'selected':''}>GH₵</option><option ${S.currency==='$'?'selected':''}>$</option></select></div>${sf('Monthly Expense Budget','budget','number')}</div></div>`;
 if(stab==='inventory')body=`<div class="panel"><div class="hd"><div><h3>Inventory Settings</h3><p>Control stock alerts and inventory behaviour</p></div></div><div class="fg2">${sf('Default Low Stock Level','lowDefault','number')}<div class="field"><label>Default Stock Unit</label><select data-k="unit">${['Units / Sheets','Boxes','Bundles'].map(u=>`<option ${S.unit===u?'selected':''}>${u}</option>`).join('')}</select></div></div>${tg('lowAlerts','Low Stock Alerts','Show alerts when inventory reaches its minimum level.')}${tg('noNegative','Prevent Negative Stock','Do not allow sales to reduce a product below zero stock.')}${tg('trackDamaged','Track Damaged Stock','Record damaged products separately from sales.')}</div>`;
 if(stab==='invoices')body=`<div class="panel"><div class="hd"><div><h3>Invoice & Receipt Settings</h3><p>Configure customer sales documents</p></div></div><div class="fg2">${sf('Invoice Prefix','prefix')}${sf('Next Invoice Number','next','number')}</div>${sf('Invoice Footer Message','footer')}<div class="field"><label>Proforma Terms & Conditions</label><textarea data-k="terms" rows="8">${esc(S.terms)}</textarea></div>${tg('showContact','Print Business Contact Details','Show phone number, email and location on invoices.')}</div>`;
 if(stab==='account')body=`<div class="panel"><div class="hd"><div><h3>Login Account</h3><p>This system has one user. Change the login details here.</p></div></div><form onsubmit="saveAccount(event)"><div class="fg2"><div class="field"><label>Display Name</label><input name="display" value="${esc(D.auth.display)}" required></div><div class="field"><label>Username</label><input name="user" value="${esc(D.auth.user)}" required></div><div class="field"><label>Current Password</label><input name="cur" type="password" required></div><div class="field"><label>New Password</label><input name="np" type="password" minlength="6" placeholder="Leave empty to keep"></div></div><button class="btn btn-navy">${ic('save')}Update Account</button></form></div>`;
 if(stab==='system')body=`<div class="panel"><div class="hd"><div><h3>Backup & Data</h3><p>All records are stored in this browser on this device.</p></div></div><div class="tog"><div><b>Download Backup</b><small>Save all products, sales, invoices and expenses to a file.</small></div><button class="btn btn-light btn-sm" onclick="backup()">${ic('download')}Backup</button></div><div class="tog"><div><b>Restore Backup</b><small>Load a backup file (replaces current data).</small></div><label class="btn btn-light btn-sm">${ic('upload')}Restore<input type="file" accept=".json" hidden onchange="restore(this)"></label></div><div class="tog"><div><b>Clear Sample Records</b><small>Remove the sample sales, expenses and stock history. Keeps products and settings.</small></div><button class="btn btn-danger btn-sm" onclick="clearSample()">Clear</button></div><div class="tog"><div><b>Factory Reset</b><small>Erase everything and start again with the default data.</small></div><button class="btn btn-danger btn-sm" onclick="factory()">Reset</button></div></div>`;
 return `<div class="ph"><div><h1>Settings</h1><p>Configure how your roofing business system operates.</p></div><div class="acts">${['account','system'].includes(stab)?'':`<button class="btn btn-gold" onclick="saveSettings()">${ic('save')}Save Changes</button>`}</div></div><div class="tabs">${T('business','Business','building')}${T('inventory','Inventory','box')}${T('invoices','Invoices','receipt')}${T('account','Account','user')}${T('system','System','settings')}</div>${body}`};
function saveSettings(){document.querySelectorAll('[data-k]').forEach(e=>{const k=e.dataset.k;D.settings[k]=e.type==='checkbox'?e.checked:e.type==='number'?+e.value:e.value});save();render();toast('Settings saved')}
async function saveAccount(e){e.preventDefault();const f=Object.fromEntries(new FormData(e.target));const h=await sha(f.cur);if(D.auth.hash?h!==D.auth.hash:f.cur!==DEFAULT_PASS){alert('Current password is wrong.');return}D.auth.display=f.display.trim();D.auth.user=f.user.trim();if(f.np)D.auth.hash=await sha(f.np);else if(!D.auth.hash)D.auth.hash=h;save();render();toast('Account updated')}
function backup(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(D,null,1)],{type:'application/json'}));a.download='roofing-backup-'+new Date().toISOString().slice(0,10)+'.json';a.click()}
function restore(inp){const r=new FileReader();r.onload=()=>{try{const x=JSON.parse(r.result);if(!x.products||!x.sales)throw 0;D=x;save();render();toast('Backup restored')}catch(e){alert('That file is not a valid backup.')}};r.readAsText(inp.files[0])}
function clearSample(){if(!confirm('Remove sample sales, expenses, customers and stock history?'))return;D.sales=[];D.expenses=[];D.movements=[];D.customers=[];save();render();toast('Sample records cleared')}
function factory(){if(!confirm('Erase ALL data on this device?'))return;const a=D.auth;D=seed();D.auth=a;save();render();toast('Data reset')}

/* global search */
$('#gsearch').addEventListener('keydown',e=>{if(e.key!=='Enter')return;const q=e.target.value.trim().toLowerCase();if(!q)return;const s=D.sales.find(x=>x.inv.toLowerCase()===q||x.inv.toLowerCase().endsWith(q));if(s){location.hash='#/app/invoice/'+encodeURIComponent(s.inv);return}if(D.sales.some(x=>x.customer.toLowerCase().includes(q))){sq=q;location.hash='#/app/sales';setTimeout(()=>document.getElementById('sales-history')?.scrollIntoView(),50);return}pf.q=q;location.hash='#/app/products';render()});

/* ---------- router ---------- */
function render(){const h=location.hash||'#/';
 if(h.startsWith('#/app')){if(!authed()){location.hash='#/login';return}const[,, page='dashboard',arg]=h.slice(1).split('/');show('app');drawNav(page==='invoice'?'sales':page);$('#view').innerHTML=(PAGES[page]||PAGES.dashboard)(arg);paintIcons($('#view'));return}
 if(h==='#/login'){if(authed()){location.hash='#/app/dashboard';return}show('login');$('#loginHint').textContent=D.auth.hash?'':'First time? Username: admin · Password: admin123 (change it in Settings → Account)';return}
 show('site');if(h.length>2&&!h.startsWith('#/')){const t=document.getElementById(h.slice(1));t&&t.scrollIntoView()}}
let cur='';function show(w){if(cur!==w){['site','login','app'].forEach(x=>document.getElementById(x).style.display=x===w?(x==='site'?'block':x==='login'?'grid':'flex'):'none');cur=w;window.scrollTo(0,0)}}
document.querySelectorAll('a[data-s]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();$('#navlinks').classList.remove('on');const id=a.getAttribute('href').slice(1);if(cur!=='site'){location.hash='#/';setTimeout(()=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'}),60)}else document.getElementById(id)?.scrollIntoView({behavior:'smooth'})}));
window.addEventListener('hashchange',()=>{const h=location.hash;if(h.startsWith('#/')||h===''||h==='#')render();else if(h.startsWith('#')&&cur==='app'){}});
paintIcons();render();
