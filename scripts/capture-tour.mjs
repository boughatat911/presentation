// Screenshots the running app (localhost:3000). Every API call is answered with sample
// data below, so the real backend and database are never touched.
// Usage: npm i -D playwright-core && node scripts/capture.mjs public/shots
import { chromium } from 'playwright-core';
const out = process.argv[2];
const products = [
 ['Argan Oil 100ml',45,95,34,8,'Cosmetics'],['Black Soap',18,40,52,10,'Cosmetics'],['Rose Water Spray',22,55,6,10,'Cosmetics'],
 ['Ghassoul Clay',15,35,41,10,'Cosmetics'],['Shea Body Butter',38,85,19,6,'Body care'],['Kessa Glove',6,20,3,12,'Accessories'],
 ['Amber Perfume Solid',25,60,27,5,'Fragrance'],['Aker Fassi Lip Tint',12,30,0,8,'Cosmetics']
].map((p,i)=>({id:i+1,inventory_id:1,category_id:1,name:p[0],description:'',purchase_price:p[1].toFixed(2),selling_price:p[2].toFixed(2),stock_quantity:p[3],minimum_stock:p[4],category:{id:1,name:p[5]},inventory:{id:1,name:'Main warehouse',city:'Casablanca'}}));
const user={id:1,FullName:'Salma Benali',email:'salma@example.test',role:'admin',organization_id:1};
const names=['Walk-in customer','Yasmine A.','Walk-in customer','Omar K.','Hajar M.'];
const orders=names.map((c,i)=>({id:`ORD-10${48-i}`,dbId:48-i,customer:c,date:new Date(Date.now()-i*5400e3).toISOString(),employee:{id:1,name:['Salma Benali','Anas R.'][i%2],initials:['SB','AR'][i%2],color:['indigo','emerald'][i%2]},payment:i%2?'Tpe':'Cash',total:[230,95,180,415,140][i],status:i===3?'refunded':'paid',currency:'MAD',itemsCount:2}));
const days=[...Array(7)].map((_,i)=>({date:new Date(Date.now()-(6-i)*864e5).toISOString().slice(0,10),revenue:[820,1140,960,1580,1320,2110,2450][i],profit:[390,560,450,790,640,1080,1260][i]}));
const purchases=[['Atlas Cosmetics','AC',12,3200,'Paid'],['Souss Argan Co-op','SA',40,5400,'Pending'],['Medina Packaging','MP',200,900,'Paid'],['Fès Fragrances','FF',18,2100,'Paid']].map((p,i)=>({id:`PO-20${i+1}`,dbId:i+1,supplier:p[0],initials:p[1],date:new Date(Date.now()-i*2*864e5).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}),items:p[2],total:p[3],status:p[4],currency:'MAD'}));
function api(path){
 if(path.includes('current-user'))return user;
 if(path.startsWith('/recent-activities'))return [{id:1,user:{id:1,FullName:'Salma Benali'},type:'demo',description:'Completed sale ORD-1048 · 230 MAD',created_at:new Date(Date.now()-120000).toISOString()},{id:2,user:{id:2,FullName:'Anas Raji'},type:'demo',description:'Opened the caisse with 500 MAD',created_at:new Date(Date.now()-1800000).toISOString()},{id:3,user:{id:1,FullName:'Salma Benali'},type:'demo',description:'Recorded a utilities expense · 350 MAD',created_at:new Date(Date.now()-3600000).toISOString()}];
 if(path.startsWith('/dashboard/recent-sales'))return orders.map(o=>({id:o.dbId,orderNumber:o.id,customerName:o.customer,date:o.date,total:o.total,status:o.status,paymentMethod:o.payment}));
 if(path.startsWith('/dashboard'))return {value:'week',salesTransactions:62,expensesOverview:{totalExpenses:1250,paidExpenses:1000,unpaidExpenses:250,expenseCount:5},expensesByCategory:[{categoryName:'Rent',amount:900,count:1},{categoryName:'Utilities',amount:350,count:4}],sales:{totalSales:'10380.00'},lowStock:{total:3,array:products.filter(p=>p.stock_quantity<p.minimum_stock)},totalProfit:{profit:'5170'},profitchart:days,totalProducts:8,bestSellingProducts:[[1,'Argan Oil 100ml',42],[2,'Black Soap',31],[4,'Ghassoul Clay',22],[5,'Shea Body Butter',14]].map(a=>({productId:a[0],productName:a[1],quantitySold:a[2],revenue:0}))};
 if(path.startsWith('/caisse/sessions/active'))return {id:12,opening_balance:'500.00',expected_balance:'1845.00',is_active:true,closing_balance:null,difference:null};
 if(/^\/product(\?|$)/.test(path)){const l=+(new URL('http://x'+path).searchParams.get('limit')||20);return {data:products.slice(0,l),meta:{page:1,limit:l,total:products.length,total_pages:Math.ceil(products.length/l)}}}
 if(path.startsWith('/inventory/current'))return {id:1,name:'Main warehouse',city:'Casablanca'};
 if(path.includes('/stats')&&path.startsWith('/inventory'))return {inventory_id:1,total_products:8,total_stock_value:4875,low_stock_products:2,out_of_stock_products:1,category_count:4};
 if(path.startsWith('/categories'))return [{id:1,name:'Cosmetics'},{id:2,name:'Body care'}];
 if(path.startsWith('/sales/stats'))return [{title:'Total Sales',value:'10,380',currency:'MAD',tone:'indigo',foot:'62 paid orders (96.9%)'},{title:'Refunded',value:'415',currency:'MAD',tone:'red',foot:'2 refunded orders'},{title:'Conversion',value:'96.9',tone:'green',foot:'Paid / Total orders'}];
 if(path.startsWith('/sales'))return {orders,totalOrders:5,totalPages:1,currentPage:1,pageSize:5};
 if(path.startsWith('/purchases/stats'))return [{title:'Total Purchases',value:11600,currency:'MAD',tone:'indigo',foot:'This month'},{title:'Pending Payments',value:5400,currency:'MAD',tone:'amber',foot:'1 order'},{title:'Paid This Month',value:6200,currency:'MAD',tone:'green',foot:'3 orders'},{title:'Active Suppliers',value:4,tone:'sky',foot:'Registered partners'}];
 if(path.startsWith('/purchases/chart'))return {months:['Jul','Aug','Sep','Oct','Nov','Dec'],sales:[21000,24500,23800,28900,31200,34800],purchases:[12000,13800,12600,15100,16800,17400]};
 if(path.startsWith('/purchases/top'))return [{name:'Souss Argan Co-op',value:'5,400 MAD',pct:100},{name:'Atlas Cosmetics',value:'3,200 MAD',pct:59},{name:'Fès Fragrances',value:'2,100 MAD',pct:39}];
 if(path.startsWith('/purchases/suppliers'))return [];
 if(path.startsWith('/purchases'))return {purchases,totalPurchases:4,totalPages:1,currentPage:1,pageSize:4};
 if(path.startsWith('/employee/heartbeat'))return {};
 if(path.startsWith('/employee'))return [['Salma Benali','ADMIN',true],['Anas Raji','Cachier',true],['Imane Tazi','Manager',false],['Mehdi Lahlou','Accountant',false]].map((e,i)=>({id:i+1,FullName:e[0],email:e[0].split(' ')[0].toLowerCase()+'@example.test',role:e[1],createdat:'2026-10-02T09:00:00Z',lastseen:new Date(Date.now()-36e5*i).toISOString(),isOnline:e[2]}));
 if(path.startsWith('/permissions'))return ['caisse','sales','Inventory','expenses','analytics'].map((s,i)=>({section:s,view:i<3,create:i<2,edit:false,delete:false}));
 return null;
}
const browser=await chromium.launch({channel:'chrome',headless:true});
const ctx=await browser.newContext({viewport:{width:1440,height:900},deviceScaleFactor:2});
// every backend call is answered here: nothing reaches the real API or database
await ctx.route(u=>['5000','5001'].includes(u.port)||u.pathname.startsWith('/api/'),async route=>{
 const req=route.request();const u=new URL(req.url());
 const path=u.pathname.replace(/^\/api/,'')+u.search;
 const h={'access-control-allow-origin':'http://localhost:3000','access-control-allow-credentials':'true','access-control-allow-headers':'content-type,authorization','access-control-allow-methods':'GET,POST,PATCH,PUT,DELETE'};
 if(req.method()==='OPTIONS')return route.fulfill({status:204,headers:h});
 const body=api(path);
 if(body===null){console.log('unmocked',req.method(),path);return route.fulfill({status:path.includes('current')?401:200,headers:h,contentType:'application/json',body:'[]'})}
 route.fulfill({status:200,headers:h,contentType:'application/json',body:JSON.stringify(body)});
});
const page=await ctx.newPage();
page.on('pageerror',e=>console.log('PAGE ERROR',e.message));
for(const name of (process.argv.includes('--dashboard-only') ? ['dashboard'] : ['dashboard','caisse','inventory','purchases'])){
 await page.goto('http://localhost:3000/'+name,{waitUntil:'networkidle'});await page.waitForTimeout(1800);
 if(name==='caisse'){for(const p of ['Argan Oil 100ml','Black Soap','Ghassoul Clay']){await page.getByRole('button',{name:new RegExp('^Add.*'+p)}).click()}await page.waitForTimeout(500)}

 await page.addStyleTag({content:'nextjs-portal { display: none !important; }'});
 await page.screenshot({path:`${out}/${name}.png`});
 if(name==='dashboard'){
  for(const [heading, file] of [['Low Stock','dashboard-stock'],['Recent Activity','dashboard-activity'],['Expenses Overview','dashboard-expenses']]){
   const panel=page.locator('section').filter({has:page.getByRole('heading',{name:heading,exact:true})});
   await panel.screenshot({path:`${out}/${file}.png`});
  }
 }
 console.log('shot',name);
}
await browser.close();
