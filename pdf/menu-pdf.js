// Menú semanal en PDF: menú, lista de la compra y recetas, con enlaces entre ellos.
// d = {dias:[{n, comidas:[{hora, n, platos:[{t, r?}]}]}], recetas:[{id, n, sub, ing:[[nombre, cantidad]], pasos:[texto]}], compra:[[sección,[[nombre, cantidad]]]], total}
window.crearMenuPDF=d=>{
  const doc=new jspdf.jsPDF({unit:'pt',format:'a4',compress:true}),X=45.4,R=549.9,W=R-X,FIN=765,TOP=58;
  for(const s of['normal','bold']){doc.addFileToVFS(`P-${s}.ttf`,POPPINS[s]);doc.addFont(`P-${s}.ttf`,'P',s)}
  const TINTA=[29,42,35],GRIS=[94,109,100],VERDE=[43,102,73],SUAVE=[238,242,236],LINEA=[211,219,212];
  const f=(t,b,c)=>{doc.setFont('P',b?'bold':'normal');doc.setFontSize(t);doc.setTextColor(...c)},ancho=t=>doc.getTextWidth(t);
  const raya=(x0,y,x1)=>{doc.setDrawColor(...LINEA);doc.setLineWidth(.5);doc.line(x0,y,x1,y)};
  const enlaces=[],destino={},pag=()=>doc.getCurrentPageInfo().pageNumber,marca=(id,y)=>destino[id]={p:pag(),y:Math.max(0,y)};
  // Texto que puede ser enlace; devuelve su ancho
  const pon=(t,x,y,a)=>{doc.text(t,x,y);const w=ancho(t),h=doc.getFontSize();if(a)enlaces.push({p:pag(),x,y:y-h,w,h:h*1.35,a});return w};
  doc.setProperties({title:'Plan de comidas de Pol'});

  /* Portada y menú semanal */
  let y=84;f(30,1,TINTA);doc.text('Plan de comidas de Pol',X,y);y=101;
  f(10,0,GRIS);y+=0;const intro=[['Semana tipo con tus productos de Mercadona. Las cantidades son en crudo. Los platos en ',0],['verde',1],[' tienen receta; pulsa en ellos para saltar.',0]];
  {let x=X;for(const[t,b]of intro)for(const w of t.split(/(?<= )/)){f(10,b,b?VERDE:GRIS);const a=ancho(w);if(x+ancho(w.trimEnd())>R){x=X;y+=15}doc.text(w,x,y);x+=a}}
  y+=20;f(10,0,GRIS);let x=X+pon('Índice: ',X,y);
  [['Menú semanal','menu'],['Lista de la compra','compra'],['Recetas','recetas']].forEach(([t,a],i)=>{if(i){f(10,0,GRIS);x+=pon(' · ',x,y)}f(10,1,VERDE);x+=pon(t,x,y,a)});
  y+=37;f(20,1,TINTA);marca('menu',y-24);doc.text('Menú semanal',X,y);y+=26;
  const lineas=c=>{const L=[];for(const p of c.platos){f(9.5,!!p.r,TINTA);doc.splitTextToSize(p.t,R-137.4-8).forEach(t=>L.push({t,r:p.r}))}return L};
  d.dias.forEach((dia,n)=>{const F=dia.comidas.map(c=>{const L=lineas(c);return{c,L,h:Math.max(2,L.length)*13.5+11}}),alto=F.reduce((a,b)=>a+b.h,0);
    if(y+8+alto>FIN){doc.addPage();y=TOP+9}
    f(15,1,VERDE);marca('dia'+n,y-20);doc.text(dia.n,X,y);y+=8;
    doc.setFillColor(...SUAVE);doc.rect(X,y,85,alto,'F');const y0=y;
    F.forEach(({c,L,h},i)=>{if(i)raya(X,y,R);f(9.5,1,TINTA);doc.text(c.hora,52.4,y+14);f(8.5,0,GRIS);doc.text(c.n,52.4,y+27);
      L.forEach((l,j)=>{f(9.5,!!l.r,l.r?VERDE:TINTA);pon(l.t,137.4,y+14+j*13.5,l.r)});y+=h});
    doc.setDrawColor(...LINEA);doc.setLineWidth(.5);doc.rect(X,y0,W,alto);y+=29});

  /* Lista de la compra, a dos columnas */
  doc.addPage();marca('compra',30);f(20,1,TINTA);doc.text('Lista de la compra',X,70);
  {const CW=241,C=[X,R-CW];let col=0,yy=88;f(8.5,0,GRIS);doc.splitTextToSize('Semana completa, de lunes a domingo, ordenada por pasillos. Pesos en crudo, sumando todos los platos en los que aparece cada ingrediente.',CW).forEach(t=>{doc.text(t,C[0],yy);yy+=12});yy+=14;
    const sig=()=>{if(col===0){col=1;yy=62}else{doc.addPage();col=0;yy=62}};
    d.compra.forEach(([s,L])=>{if(yy+45>FIN)sig();f(10.5,1,TINTA);doc.text(s,C[col],yy);yy+=19;
      L.forEach(([a,b],i)=>{f(9,1,TINTA);const wb=ancho(b);f(9,0,TINTA);const T=doc.splitTextToSize(a,CW-19-wb-14);if(yy+(T.length-1)*12>FIN)sig();
        doc.setDrawColor(...TINTA);doc.setLineWidth(.6);doc.rect(C[col]+2,yy-7.5,9,9);T.forEach((t,j)=>doc.text(t,C[col]+19,yy+j*12));f(9,1,TINTA);doc.text(b,C[col]+CW-2,yy,{align:'right'});
        yy+=(T.length-1)*12;if(i<L.length-1)raya(C[col],yy+5.6,C[col]+CW);yy+=17.8});yy+=8});
    if(yy+10>FIN)sig();f(10.5,1,TINTA);doc.text('Total',C[col],yy);doc.text(d.total,C[col]+CW-2,yy,{align:'right'})}

  /* Recetas */
  doc.addPage();marca('recetas',30);f(20,1,TINTA);doc.text('Recetas',X,70);f(8.5,0,GRIS);doc.text('Cada receta es para una ración, con las cantidades de tu menú.',X,87);y=120;
  const XI=51.4,IW=226.7,XP=286,PW=R-XP;
  d.recetas.forEach(r=>{f(9,0,TINTA);const P=r.pasos.map((t,i)=>{f(9,1,TINTA);const w=ancho(i+1+'. ');f(9,0,TINTA);const L=[];let l='',m=PW-w;for(const q of t.split(' ')){const u=l?l+' '+q:q;if(ancho(u)>m&&l){L.push(l);l=q;m=PW}else l=u}L.push(l);return{w,L}});
    const hi=r.ing.length*16+8,hp=P.reduce((a,p)=>a+p.L.length*12+4,0),alto=Math.max(hi,hp);
    if(y+20+alto>FIN){doc.addPage();y=TOP+8}
    marca('r'+r.id,y-22);f(12.5,1,TINTA);doc.text(r.n,X,y);f(8.5,0,GRIS);pon(r.sub,X,y+13,'dia'+r.dia);y+=24;
    doc.setFillColor(...SUAVE);doc.rect(X,y,IW,hi,'F');r.ing.forEach(([a,b],i)=>{f(9,0,TINTA);doc.text(a,XI,y+15+i*16);f(9,1,TINTA);doc.text(b,X+IW-6,y+15+i*16,{align:'right'})});
    let q=y+9;P.forEach((p,i)=>{f(9,1,TINTA);doc.text(i+1+'.',XP,q);f(9,0,TINTA);p.L.forEach((t,j)=>{doc.text(t,j?XP:XP+p.w,q);q+=12});q+=4});
    y+=alto+12;raya(X,y,R);y+=24});

  /* Enlaces y pie */
  for(const e of enlaces){const t=destino[e.a];if(!t)continue;doc.setPage(e.p);doc.link(e.x,e.y,e.w,e.h,{pageNumber:t.p,magFactor:'XYZ',left:0,top:t.y,zoom:0})}
  const N=doc.getNumberOfPages();for(let i=1;i<=N;i++){doc.setPage(i);f(8,0,GRIS);doc.text('Plan de comidas de Pol',X,815);doc.text(String(i),R,815,{align:'right'})}
  return doc.output('blob')};
