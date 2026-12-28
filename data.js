// Alimentos por 100 g: id|nombre|kcal|proteína|hidratos|grasa|sección|ajuste|gramos por unidad|unidad
// Sección = orden de pasillos. Ajuste: P/C/F = se puede subir o bajar al adaptar una comida.
// Valores medios de tablas de composición, en crudo salvo que el nombre diga otra cosa.
const CAT=['','Frutas y verduras','Panadería','Huevos','Lácteos y quesos','Carne','Pescado y marisco','Charcutería','Congelados y preparados','Conservas y legumbres','Arroz, pasta y cereales','Aceite, salsas y condimentos','Frutos secos, dulces y otros','Bebidas','Comer fuera'];
const FOODS={};
`platano|Plátano|89|1.1|20|0.3|1||120|plátano
naranja|Naranja|46|0.9|9.2|0.1|1||180|naranja
melocoton|Melocotón|40|0.9|8|0.3|1||200|melocotón
manzana|Manzana|53|0.3|11.4|0.2|1||180|manzana
pera|Pera|57|0.4|12.1|0.1|1||170|pera
kiwi|Kiwi|61|1.1|11.7|0.5|1||75|kiwi
freson|Fresón|32|0.7|5.7|0.3|1
melon|Melón|35|0.8|7.3|0.2|1
sandia|Sandía|32|0.6|7.2|0.2|1
mandarina|Mandarina|50|0.8|10.4|0.2|1||80|mandarina
limon|Limón (zumo)|28|0.4|6|0.2|1
tomate|Tomate maduro|20|0.9|2.9|0.2|1||120|tomate
ajo|Ajo|149|6.4|31|0.5|1
cebolla|Cebolla blanca|39|1.1|7.6|0.1|1||120|cebolla
calabacin|Calabacín|18|1.2|2.1|0.3|1||300|calabacín
pim_rojo|Pimiento rojo|30|1|4.7|0.3|1||160|pimiento
pim_verde|Pimiento verde|20|0.9|2.9|0.2|1||80|pimiento
champinon|Champiñón|25|3|2|0.3|1
zanahoria|Zanahoria|38|0.9|6.8|0.2|1||80|zanahoria
lechuga|Lechuga|15|1.3|1.4|0.2|1
boniato|Boniato|84|1.6|17|0.1|1|C
patata|Patata|75|2|15.4|0.1|1|C|180|patata
albahaca|Albahaca fresca|25|3.2|1|0.6|1
perejil|Perejil fresco|38|3|3|0.8|1
esp_verde|Espárrago verde|23|2.3|2|0.2|1
pan_int|Pan integral|248|10|41|3.5|2|C
pan_bl|Pan blanco de barra|262|8.5|52|1.6|2|C
tortilla_t|Tortillas integrales de trigo|295|8.5|46|7|2||36|tortilla
pan_rall|Pan rallado|372|12|72|3|2
huevo|Huevos|140|12.6|0.7|9.5|3|P|58|huevo
yogur|Yogur natural entero|63|3.5|4.7|3.3|4|P|125|yogur
yogur_gr|Yogur griego|120|4.5|4|9.5|4|P|125|yogur
yogur_0|Yogur natural desnatado|40|4.3|5.5|0.1|4|P|125|yogur
qf0|Queso fresco 0%|66|12|4|0.2|4|P
burgos|Queso fresco tipo Burgos|177|12|3|13|4|P
q_tierno|Queso tierno|353|22|1|29|4
mozza|Mozzarella|250|18|1.5|19|4|F
pechuga|Pechuga de pollo|110|23.1|0|1.9|5|P
muslo_pollo|Muslo de pollo con piel|208|17|0|15.5|5|P
pavo|Pavo sin piel (filete)|106|23.5|0|1.3|5|P
muslo_pavo|Muslo de pavo sin piel|119|20|0|4.3|5|P
picada|Carne picada (vacuno, pollo o pavo)|175|19|0|11|5|P
salmon|Salmón|202|20|0|13.5|6|P
merluza|Merluza (lomo)|80|17|0|1.3|6|P
curado|Jamón curado sin grasa|194|31|0.5|7.5|7|P
cocido|Jamón cocido extra|105|19|1|2.8|7|P
t_trit|Tomate triturado|27|1.3|4.3|0.2|9
aceituna|Aceituna negra sin hueso|150|0.9|1.5|15|9
lentejas|Lentejas en conserva|98|7.5|13|0.5|9|P
pepinillo|Pepinillos en vinagre|12|0.6|1.5|0.2|9
atun|Atún al natural (escurrido)|103|24|0|0.8|9|P
esp_bl|Espárrago blanco en conserva|18|1.9|1.5|0.2|9
salmorejo_m|Salmorejo Mercadona|85|1.1|5.1|6.4|9
avena|Avena en copos|373|13.5|59|7|10|C
pasta_int|Pasta integral|346|13|63|2.5|10|C
pasta_veg|Pasta con vegetales|352|12.5|70|1.6|10|C
pasta|Pasta|354|12.5|71|1.5|10|C
arroz_int|Arroz integral|350|7.5|72|2.8|10|C
arroz_bl|Arroz blanco|347|7|77.5|0.7|10|C
aove|Aceite de oliva virgen extra|899|0|0|99.9|11|F
vinagre|Vinagre|18|0|0.9|0|11
soja|Salsa de soja|57|8|6|0.1|11
miel|Miel|320|0.4|80|0|11
vino_bl|Vino blanco|70|0.1|2.6|0|11
almendra|Almendra cruda sin cáscara|610|21|9|52|12|F
pistacho|Pistacho sin cáscara|580|20|17|46|12|F
pipas|Pipas de girasol sin sal|604|21|11|51|12
pasas|Pasas|308|3|71|0.5|12
cacahuete_c|Crema de cacahuete|605|25|13|49|12|F
whey|Whey chocolate|386|75|8|6|12|P|30|cacito
uva|Uva|70|0.6|16|0.2|1
pina|Piña|51|0.5|11.5|0.1|1
mango|Mango|63|0.7|13.5|0.4|1
arandanos|Arándanos|52|0.7|11|0.3|1
cereza|Cerezas|60|1|12.8|0.2|1
ciruela|Ciruela|47|0.7|10|0.3|1
aguacate|Aguacate|165|2|1.8|15.5|1
brocoli|Brócoli|32|2.8|3|0.4|1
coliflor|Coliflor|25|1.9|3|0.3|1
judia_v|Judías verdes|30|1.8|4|0.2|1
espinaca|Espinacas|22|2.9|1.4|0.4|1
pepino|Pepino|14|0.7|2.2|0.1|1
berenjena|Berenjena|24|1|3|0.2|1
calabaza|Calabaza|28|1|5.5|0.1|1
rucula|Rúcula|25|2.6|2|0.7|1
maiz|Maíz dulce en conserva|85|3|15.5|1.3|9
patata_co|Patata cocida|78|1.9|16.5|0.1|1
croissant|Cruasán|410|8|45|22|2||60|cruasán
bagel|Bagel|265|10|50|1.7|2||90|bagel
pan_molde|Pan de molde blanco|260|8.5|48|3.3|2||28|rebanada
wrap|Tortilla de trigo blanca|310|8.5|51|7.5|2||40|tortilla
tostada|Pan tostado|390|11|74|5|2||10|tostada
clara|Clara de huevo|47|10.9|0.7|0.2|3
tortilla_pat|Tortilla de patata|175|6|11.5|11.5|8
leche|Leche entera|63|3.2|4.7|3.5|4
leche_s|Leche semidesnatada|46|3.3|4.8|1.6|4
leche_d|Leche desnatada|35|3.4|4.9|0.1|4
skyr|Skyr natural|62|11|4|0.2|4
kefir|Kéfir|60|3.4|4.5|3.3|4
batido_prot|Batido proteico listo|60|10|4.5|0.4|4
q_curado|Queso curado|410|26|0.5|34|4
feta|Queso feta|270|15|1.5|22.5|4
parmesano|Parmesano|395|33|0|29|4
cottage|Requesón o cottage|98|11.5|3.4|4.3|4
mantequilla|Mantequilla|740|0.6|0.6|82|4
nata|Nata para cocinar|180|2.5|4|17.5|4
helado|Helado de vainilla|205|3.5|24|10.5|8
pechuga_co|Pechuga de pollo ya cocinada|160|31|0|3.7|5
ternera|Ternera (filete)|135|21.5|0|5.4|5
hamburguesa|Hamburguesa de vacuno|225|18|1|16.5|5||120|hamburguesa
lomo|Lomo de cerdo|140|21.5|0|6|5
conejo|Conejo|135|21|0|5.5|5
cordero|Cordero (pierna)|200|18.5|0|14|5
atun_f|Atún fresco|135|24|0|4.3|6
bacalao|Bacalao fresco|78|18|0|0.7|6
dorada|Dorada|115|19.5|0|4|6
lubina|Lubina|105|19|0|3.2|6
gambas|Gambas|90|20|0.5|0.9|6
mejillon|Mejillones|78|11.5|3.5|2|6
calamar|Calamar|85|16|2.5|1.3|6
sardina|Sardinas en aceite|205|24|0|12|9
caballa|Caballa en aceite|215|23|0|13.5|9
atun_ac|Atún en aceite (escurrido)|190|26|0|9.5|9
fiambre_pavo|Fiambre de pechuga de pavo|100|19|2|1.7|7
fuet|Fuet|450|27|2|37|7
chorizo|Chorizo|430|23|2|37|7
iberico|Jamón ibérico|320|32|0.5|21|7
garbanzos|Garbanzos en conserva|125|7|16|2.5|9
alubias|Alubias en conserva|95|6.8|12.5|0.5|9
guisantes|Guisantes|78|5.4|9.5|0.6|8
edamame|Edamame|125|11.5|6|5.5|8
tofu|Tofu|125|13|1.5|7.5|8
hummus|Hummus|270|7|12|20|8
gazpacho|Gazpacho|44|0.8|3.6|2.4|8
pan_quinoa|Quinoa|365|14|60|6|10
cuscus|Cuscús|360|12.5|71|1.5|10
arroz_co|Arroz blanco ya cocido|130|2.6|28.5|0.3|10
arroz_int_co|Arroz integral ya cocido|125|2.7|25.5|1|10
pasta_co|Pasta ya cocida|155|5.6|30.5|0.9|10
cereales|Cereales de desayuno|375|8|79|2|10
granola|Granola|455|10|60|18|10
torti_arroz|Tortitas de arroz|385|8|81|2.8|10||8|tortita
mayo|Mayonesa|690|1|1.5|75|11
ketchup|Kétchup|105|1.2|24|0.1|11
t_frito|Tomate frito|80|1.3|8.5|4|11
pesto|Pesto|460|5|6|46|11
azucar|Azúcar|400|0|100|0|11
mermelada|Mermelada|245|0.4|60|0.1|11
nuez|Nueces|680|15.5|6|64|12
anacardo|Anacardos|580|18.5|28|44|12
avellana|Avellanas|645|14.5|7|60|12
cacahuete|Cacahuetes|590|25.5|12|48|12
chia|Semillas de chía|445|17|5|31|12
datil|Dátiles|285|2.2|66|0.3|12
choc_negro|Chocolate negro 85 %|605|11|20|48|12
choc_leche|Chocolate con leche|540|7.5|57|31|12
galletas|Galletas tipo María|440|7|74|12.5|12||6|galleta
bizcocho|Bizcocho|370|6|50|16|12
barrita|Barrita de proteína|360|33|34|11|12||50|barrita
patatas_ch|Patatas fritas de bolsa|540|6|51|34|12
caseina|Caseína en polvo|365|78|6|2|12
creatina|Creatina|0|0|0|0|12
cafe_leche|Café con leche (semi)|28|2|3|0.9|13||200|taza
cerveza|Cerveza|43|0.4|3.5|0|13||330|lata
vino_t|Vino tinto|82|0.1|2.5|0|13||150|copa
refresco|Refresco con azúcar|42|0|10.5|0|13||330|lata
zumo|Zumo de naranja|45|0.7|10|0.1|13
isotonica|Bebida isotónica|25|0|6|0|13
beb_avena|Bebida de avena|45|0.8|7.5|1.3|13
beb_soja|Bebida de soja|38|3.3|1.5|2|13
pizza|Pizza|265|11|32|10|14
burger|Hamburguesa completa con pan|250|13|22|12|14||220|hamburguesa
fritas|Patatas fritas|300|3.5|37|15|14
kebab|Kebab en pan|215|11.5|20|9.5|14||350|kebab
sushi|Sushi variado|155|6|27|2.3|14||30|pieza
croqueta|Croquetas|235|7|22|13|14||30|croqueta
paella|Paella|160|8|19|5.5|14
ensaladilla|Ensaladilla rusa|190|4|9|15|14
bocata_j|Bocadillo de jamón serrano|270|15|36|7|14||180|bocadillo
lasana|Lasaña de carne|150|8|12.5|7.5|14
poke|Poke de salmón|155|8|18|5.5|14
burrito|Burrito de pollo|185|10|22|6|14||300|burrito`.split('\n').forEach(l=>{const[i,n,k,p,c,f,s,t,u,un]=l.split('|');FOODS[i]={n,m:[+k,+p,+c,+f],s:+s,t:t||'',u:+u||0,un}});

// Recetas. {id} en un paso se sustituye por "(xx g)" con la cantidad que toque.
const DISH={
huevos:{n:'Huevos revueltos',i:{huevo:130,aove:10},s:['Calentar el aceite {aove} en la sartén a fuego bajo-medio.','Batir los huevos {huevo} e incorporarlos.','Retirar del fuego cuando estén cocidos y servir.']},
macarrones:{n:'Macarrones con pisto',i:{pasta_int:78,calabacin:222,t_trit:44,aove:9,aceituna:11,q_tierno:24},s:['Cocer la pasta {pasta_int}, escurrir y reservar.','Lavar y cortar el calabacín {calabacin}; cocinarlo en la sartén con el aceite {aove} hasta que dore.','Añadir el tomate triturado {t_trit} y las aceitunas {aceituna}.','Mezclar con la pasta y poner el queso {q_tierno} troceado por encima.']},
pollo_pl:{n:'Pechuga de pollo a la plancha',i:{pechuga:129},s:['Calentar la plancha o sartén antiadherente a fuego medio-alto.','Salpimentar la pechuga {pechuga} y hacerla 3-5 min por lado, hasta que no quede rosa por dentro.']},
salmon_bon:{n:'Salmón al horno con boniato',i:{boniato:79,aove:7,salmon:159},s:['Pelar el boniato {boniato} y cortarlo en rodajas finas.','Mezclarlo con parte del aceite {aove} y sal.','Hornear a 200 °C 20 min, dándole la vuelta a mitad de cocción.','Salpimentar el salmón {salmon} y añadirle el resto del aceite.','Ponerlo junto al boniato y hornear 10-12 min más.']},
ens_tom_l:{n:'Ensalada de tomate',i:{tomate:246,ajo:7.5},s:['Cortar el tomate {tomate} en rodajas y salpimentar.','Añadir el ajo triturado {ajo}.']},
ens_tom_s:{n:'Ensalada de tomate',i:{aove:8.5,tomate:133},s:['Limpiar y partir el tomate {tomate}.','Aliñar con el aceite {aove} y sal, y servir.']},
lentejas_e:{n:'Ensalada de lentejas con arroz, huevo, pepinillo y tomate',i:{huevo:48,tomate:135,cebolla:67,pepinillo:22,aove:4.5,arroz_int:48,lentejas:104},s:['Cocer el arroz {arroz_int} según el paquete.','Cocer el huevo {huevo} 12 min cubierto de agua.','Mezclar en un bol el arroz, las lentejas {lentejas} lavadas y escurridas, el huevo picado, y el tomate {tomate}, la cebolla {cebolla} y los pepinillos {pepinillo} troceados.','Añadir sal y el aceite {aove}, y mezclar bien.']},
muslo_as:{n:'Muslo de pollo asado con patata',i:{patata:121,aove:3,cebolla:39,tomate:50,muslo_pollo:198},s:['Cortar la patata {patata} por la mitad y condimentar con pimentón, orégano, pimienta y sal.','Ponerla en una bandeja con el pollo {muslo_pollo}, la cebolla {cebolla}, el tomate {tomate} y el aceite {aove}. Opcional: 1/2 vaso de vino blanco.','Asar 30 min a 180 °C, o más si hace falta: el pollo no debe quedar rosa junto al hueso.','Mejor no comer la piel.']},
fresas_yog:{n:'Fresas y kiwi con yogur',i:{yogur_0:125,kiwi:50,freson:70},s:['Cortar el kiwi {kiwi} y las fresas {freson} a trocitos.','Mezclar con el yogur {yogur_0} y servir.']},
ens_arroz:{n:'Ensalada de arroz con vinagreta de miel',i:{aove:8.5,miel:7.5,perejil:3,pipas:14,pasas:19,arroz_bl:48},s:['Cocer el arroz {arroz_bl} y reservar.','Picar las pipas {pipas} y el perejil {perejil}.','Poner las pasas {pasas} en agua y luego escurrir.','Preparar la vinagreta con el aceite {aove}, la miel {miel} y un poco de vinagre.','Mezclar todo con el arroz y servir.']},
pollo_h:{n:'Pollo al horno con patatas',i:{pechuga:91,patata:91,zanahoria:30,cebolla:30,aove:5.5},s:['Hornear el pollo {pechuga} con la patata {patata} y la cebolla {cebolla}.','Aliñar con el aceite {aove} y sal.','Servir con la zanahoria {zanahoria} rallada.']},
caprese:{n:'Ensalada caprese',i:{mozza:59,tomate:66,albahaca:23,aove:2.5},s:['Lavar las hojas de albahaca {albahaca}.','Cortar la mozzarella {mozza} y el tomate {tomate} en rodajas.','Mezclar todo con el aceite {aove}.']},
merluza_c:{n:'Merluza con cebolla',i:{aove:8.5,cebolla:139,merluza:312},s:['Limpiar el lomo de merluza {merluza}, con piel y sin espinas.','Pelar y trocear la cebolla {cebolla} en trozos regulares.','Pochar la cebolla en la sartén con el aceite {aove} y añadir la merluza para cocinarla.']},
mixta:{n:'Ensalada mixta',i:{vinagre:7.5,aove:7.5,atun:43,huevo:34,esp_bl:17,cebolla:69,zanahoria:77,tomate:65,lechuga:60},s:['Cocer el huevo {huevo} y reservar.','Poner en un bol, todo troceado, la lechuga {lechuga}, el tomate {tomate}, la zanahoria {zanahoria}, la cebolla {cebolla}, el espárrago {esp_bl} y el huevo, con el atún {atun} desmigado.','Aliñar con el aceite {aove} y el vinagre {vinagre}, y servir.']},
pavo_salt:{n:'Pavo salteado con verduras',i:{aove:11,soja:16,calabacin:198,pim_rojo:186,cebolla:99,pavo:155},s:['Saltear el pavo {pavo} con el aceite {aove} a fuego fuerte 3 min y reservar.','Añadir el calabacín {calabacin}, el pimiento {pim_rojo} y la cebolla {cebolla}, y saltear a fuego fuerte 4 min.','Reincorporar el pavo con la salsa de soja {soja}, saltear unos segundos y servir.']},
salteado:{n:'Salteado de verduras',i:{calabacin:130,pim_rojo:40,pim_verde:21,champinon:36,cebolla:21,aove:2.5},s:['Cortar en trozos grandes el calabacín {calabacin}, el pimiento rojo {pim_rojo}, el verde {pim_verde}, el champiñón {champinon} y la cebolla {cebolla}, y salpimentar.','Poner el aceite {aove} en la sartén con todo junto.','Saltear 10-15 min a fuego medio.']},
salmon_pl:{n:'Salmón a la plancha',i:{salmon:220},s:['Calentar la sartén a fuego medio-alto, sin aceite.','Salpimentar el salmón {salmon} y hacerlo 4-5 min por el lado de la piel y 2-3 min por el otro.']},
sopa:{n:'Sopa de arroz blanco hervido',i:{arroz_bl:83},s:['Hervir el arroz blanco {arroz_bl} en caldo o agua.']},
ens_pasta:{n:'Ensalada de pasta',i:{ajo:6,vinagre:13,aove:13,pim_rojo:30,cebolla:60,lechuga:75,tomate:75,pechuga:75,pasta_veg:120},s:['Cocer la pasta {pasta_veg} según el fabricante.','Hacer la pechuga {pechuga} a la plancha y cortarla a trocitos.','Preparar el aliño con el ajo {ajo} picado fino, el aceite {aove}, el vinagre {vinagre} y orégano si apetece.','Mezclar en un bol con la lechuga {lechuga}, el tomate {tomate}, el pimiento {pim_rojo} y la cebolla {cebolla}, y añadir la vinagreta.']},
tortilla:{n:'Tortilla francesa con almendra, jamón y queso',i:{huevo:34,almendra:6,burgos:26,cocido:31,pan_bl:52},s:['Hacer la tortilla francesa con el huevo {huevo}.','Montarla con la almendra {almendra}, el queso {burgos} y el jamón {cocido}.','Acompañar con el pan {pan_bl}.']},
albondigas:{n:'Albóndigas de pavo',i:{tomate:232,aove:8,pavo:111,pan_rall:45,perejil:2.5,ajo:3.5,pim_rojo:134,cebolla:71},s:['Hacer una salsa con el aceite {aove}, la cebolla {cebolla}, el pimiento {pim_rojo} y el tomate {tomate}, y reservar.','Formar las albóndigas con el pavo {pavo} picado, el perejil {perejil}, el ajo {ajo} y el pan rallado {pan_rall}.','Incorporarlas a la salsa y cocinar hasta que estén hechas por dentro.','Condimentar al gusto y servir.']},
mand_fresas:{n:'Mandarina con fresas',i:{freson:38,mandarina:163},s:['Cortar la mandarina {mandarina} en gajos y las fresas {freson} a trocitos; mezclar bien.','Enfriar unos minutos en la nevera (opcional) y servir.']},
fajitas:{n:'Fajitas',i:{tortilla_t:49,picada:172,pim_rojo:103,pim_verde:55,mozza:21},s:['Saltear en una sartén caliente el pimiento rojo {pim_rojo} y el verde {pim_verde}, en daditos, hasta que estén algo pochados.','Incorporar la carne picada {picada} y especias al gusto; cocinarla hasta que no quede rosa.','Servir con la mozzarella {mozza} por encima para que se funda.','Acompañar con las tortillas {tortilla_t}.']},
salmorejo_c:{n:'Salmorejo casero',i:{tomate:167,pan_int:17,aove:33,ajo:.5},s:['Escaldar los tomates {tomate}, enfriarlos en agua con hielo y pelarlos.','Poner en un bol el pan {pan_int} y el tomate troceados, con sal, el ajo {ajo} y el aceite {aove}.','Triturar en la batidora hasta obtener una crema.','Rectificar de sal y enfriar en la nevera.']},
pasta_salm:{n:'Pasta salteada con salmón y espárragos',i:{soja:13,esp_verde:100,salmon:100,pasta:80},s:['Cocer la pasta {pasta}.','Saltear los espárragos {esp_verde} y el salmón {salmon} desmigado, sin aceite.','Añadir la pasta y la salsa de soja {soja}, y saltear unos segundos.','Condimentar y servir.']},
guiso:{n:'Guiso de pavo con arroz integral',i:{arroz_int:14,vino_bl:30,pasas:12,ajo:2.5,tomate:46,zanahoria:27,cebolla:24,muslo_pavo:219},s:['Picar la cebolla {cebolla}, el ajo {ajo} y la zanahoria {zanahoria}, y pocharlos con un chorrito de aceite.','Agregar el tomate {tomate} picado; cuando esté pochado, dorar el pavo {muslo_pavo} a fuego fuerte unos minutos.','Verter el vino {vino_bl} y un poco de agua, añadir las pasas {pasas}, tapar y cocinar 10 min en olla rápida.','Acompañar con el arroz integral {arroz_int} cocido.']},
naranja_c:{n:'Naranja con canela',i:{naranja:227,limon:7},s:['Pelar la naranja {naranja} quitando la membrana blanca, cortarla en gajos y reservar un poco de zumo.','Mezclar ese zumo con el de limón {limon} y canela en polvo.','Incorporar los gajos y enfriar unos minutos antes de servir.']},
calabacin_p:{n:'Calabacín a la plancha',i:{calabacin:320},s:['Cortar el calabacín {calabacin} en rodajas y salpimentar.','Hacerlo en la sartén antiadherente 3-4 min por lado.']}
};
const SLOT=[['des','Desayuno','09:00'],['mm','Media mañana','11:00'],['com','Comida','14:00'],['mer','Merienda','17:00'],['cen','Cena','20:30']];
const DOW=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
// Un plato suelto es 'id de receta'; un alimento, [id, gramos, etiqueta].
const HV=['huevos',['pan_int',46,'2 rebanadas de pan integral']],CC=[['pan_int',46,'2 rebanadas de pan integral tostado'],['cacahuete_c',40,'2 cucharadas de crema de cacahuete'],['manzana',230,'1 manzana grande']];
const MA=[['platano',150,'1 plátano mediano'],['almendra',20,'1 puñado de almendras'],['whey',30,'1 porción de whey chocolate']],MP=[['platano',100,'1 plátano pequeño'],['pistacho',20,'1 puñado de pistachos'],['whey',30,'1 porción de whey chocolate']];
const MENU=[
[HV,MA,['macarrones','pollo_pl',['naranja',180,'1 naranja pequeña']],[['yogur',125,'1 yogur natural entero'],['melocoton',240,'1 melocotón mediano'],['avena',35,'Avena en copos']],['ens_tom_l','salmon_bon',['manzana',180,'1 manzana mediana']]],
[CC,MP,[['salmorejo_m',296,'Salmorejo Mercadona'],'muslo_as',['pera',180,'1 pera mediana']],['fresas_yog'],['lentejas_e']],
[HV,MA,['ens_arroz','pollo_h',['manzana',180,'1 manzana mediana']],[['almendra',20,'1 puñado de almendras'],['melocoton',200,'Melocotón']],['caprese','merluza_c',['pera',130,'1 pera pequeña']]],
[CC,MP,['mixta','pavo_salt',['pera',130,'1 pera pequeña']],['fresas_yog'],['salteado','salmon_pl','sopa',['melon',200,'Melón']]],
[HV,MA,['ens_pasta',['naranja',180,'1 naranja pequeña']],[['melon',450,'1 ración de melón'],['curado',36,'2 lonchas de jamón curado sin grasa']],['mixta','tortilla',['melocoton',240,'1 melocotón mediano']]],
[[['yogur_gr',125,'1 yogur griego'],['avena',35,'Avena en copos'],['platano',150,'1 plátano mediano']],[['pan_int',60,'1 panecillo de pan integral'],['qf0',50,'Queso fresco 0%'],['tomate',75,'1 tomate canario']],['ens_tom_s','albondigas',['sandia',200,'Sandía']],['mand_fresas',['almendra',20,'1 puñado de almendras']],['fajitas',['sandia',200,'Sandía']]],
[[['pan_int',45,'1 rebanada de pan integral'],['tomate',75,'1 tomate canario'],['qf0',50,'Queso fresco 0%'],['platano',150,'1 plátano mediano']],[['yogur_0',125,'1 yogur natural desnatado'],['kiwi',70,'1 kiwi pequeño'],['pistacho',20,'1 puñado de pistachos']],['salmorejo_c','pasta_salm',['melon',225,'1 tajada de melón']],['fresas_yog'],['calabacin_p','guiso','naranja_c']]
];

// ---------- Menú con los productos de Mercadona elegidos por el usuario (desde CUT). Macros por 100 g de la etiqueta de cada envase ----------
const CUT="2026-12-29";
FOODS.yogur_p2={"n":"Yogur +Proteínas natural","m":[52,10,3.7,0.3],"s":4,"t":"P","u":120,"un":"yogur"};
FOODS.pan_int2={"n":"Pan integral","m":[248,8.7,41,3.8],"s":2,"t":"C","u":29,"un":"rebanada"};
FOODS.tortilla_t2={"n":"Tortillas integrales de trigo","m":[271,9.3,41,5.8],"s":2,"t":"","u":36,"un":"tortilla"};
FOODS.pan_rall2={"n":"Pan rallado","m":[359,10,76,0.9],"s":2,"t":"","u":0};
FOODS.yogur_gr2={"n":"Yogur griego natural","m":[129,3.9,3.9,10.8],"s":4,"t":"P","u":125,"un":"yogur"};
FOODS.qf02={"n":"Queso fresco 0%","m":[67,12,3.9,0.4],"s":4,"t":"P","u":62.5,"un":"tarrina"};
FOODS.pechuga2={"n":"Pechuga de pollo","m":[110,22,0,2.1],"s":5,"t":"P","u":0};
FOODS.muslo_pollo2={"n":"Muslo de pollo deshuesado","m":[130,20,0,5.6],"s":5,"t":"P","u":0};
FOODS.picada2={"n":"Carne picada de vacuno","m":[180,17,3,12],"s":5,"t":"P","u":0};
FOODS.salmon2={"n":"Salmón","m":[223,20,0,16],"s":6,"t":"P","u":125,"un":"lomo"};
FOODS.merluza_r={"n":"Merluza rebozada","m":[186,13,12,9.4],"s":6,"t":"","u":0};
FOODS.curado2={"n":"Jamón serrano","m":[251,33.3,0.5,12.8],"s":7,"t":"P","u":0};
FOODS.cocido2={"n":"Jamón cocido extra","m":[101,18.6,0.9,2.5],"s":7,"t":"P","u":0};
FOODS.salteado_c={"n":"Salteado de verduras","m":[31,2,3.8,0.3],"s":8,"t":"","u":0};
FOODS.freson2={"n":"Fresas congeladas","m":[30,0.7,5.2,0],"s":8,"t":"","u":0};
FOODS.esp_verde2={"n":"Espárrago verde congelado","m":[28,2.9,2,0.6],"s":8,"t":"","u":0};
FOODS.t_trit2={"n":"Tomate triturado","m":[23,1.1,3.8,0],"s":9,"t":"","u":0};
FOODS.aceituna2={"n":"Aceituna negra sin hueso","m":[125,0.5,0,13],"s":9,"t":"","u":0};
FOODS.lentejas2={"n":"Lentejas en conserva","m":[89,8.2,10.7,0.4],"s":9,"t":"P","u":0};
FOODS.pepinillo2={"n":"Pepinillos","m":[17,1.5,1.1,0],"s":9,"t":"","u":0};
FOODS.atun2={"n":"Atún al natural (escurrido)","m":[100,23,0.7,0.6],"s":9,"t":"P","u":60,"un":"lata"};
FOODS.salmorejo2={"n":"Salmorejo fresco","m":[134,1.5,9.5,10],"s":9,"t":"","u":330,"un":"botella"};
FOODS.avena2={"n":"Avena con chocolate negro","m":[405,10.8,59.5,11.4],"s":10,"t":"C","u":0};
FOODS.pasta_int2={"n":"Pasta integral","m":[345,13.5,62,2.4],"s":10,"t":"C","u":0};
FOODS.pasta_veg2={"n":"Pasta con vegetales","m":[362,13,72,1.5],"s":10,"t":"C","u":0};
FOODS.arroz_int2={"n":"Arroz integral","m":[350,7.6,72,2.8],"s":10,"t":"C","u":0};
FOODS.miel2={"n":"Miel","m":[333,0.3,83,0],"s":11,"t":"","u":0};
FOODS.frutos={"n":"Frutos secos tostados","m":[629,22,12,53],"s":12,"t":"F","u":0};
FOODS.pipas2={"n":"Pipas de girasol","m":[615,26,5.5,53],"s":12,"t":"","u":0};
FOODS.pasas2={"n":"Pasas","m":[324,3.1,73,1.1],"s":12,"t":"","u":0};
FOODS.cacahuete2={"n":"Crema de cacahuete","m":[608,30,12,47],"s":12,"t":"F","u":0};
FOODS.whey2={"n":"Whey fresa","m":[366,69,18,3.7],"s":12,"t":"P","u":30,"un":"cacito"};
FOODS.lechuga2={"n":"Lechuga iceberg cortada","m":[16,0.7,1.5,0.6],"s":1,"t":"","u":0};
// Alimentos genéricos sustituidos: siguen aquí para los días ya registrados, pero no salen en las listas
for(const k of 'pan_int tortilla_t pan_rall yogur_gr qf0 pechuga muslo_pollo picada salmon curado cocido freson esp_verde t_trit aceituna lentejas pepinillo atun salmorejo_m pasta_int pasta_veg arroz_int miel pipas pasas cacahuete_c whey lechuga'.split(' '))FOODS[k].h=1;
for(const k in DISH)DISH[k].h=1;
DISH.huevos2={"n":"Huevos revueltos","i":{"huevo":116,"aove":9},"s":["Calentar el aceite {aove} en la sartén a fuego bajo-medio.","Batir los huevos {huevo} e incorporarlos.","Retirar del fuego cuando estén cocidos y servir."]};
DISH.macarrones2={"n":"Macarrones con pisto","i":{"pasta_int2":80,"calabacin":220,"t_trit2":45,"aove":13,"aceituna2":11,"qf02":62},"s":["Cocer la pasta {pasta_int2}, escurrir y reservar.","Lavar y cortar el calabacín {calabacin}; cocinarlo en la sartén con el aceite {aove} hasta que dore.","Añadir el tomate triturado {t_trit2} y las aceitunas {aceituna2}.","Mezclar con la pasta y poner el queso fresco {qf02} troceado por encima."]};
DISH.pollo_pl2={"n":"Pechuga de pollo a la plancha","i":{"pechuga2":115},"s":["Calentar la plancha o sartén antiadherente a fuego medio-alto.","Salpimentar la pechuga {pechuga2} y hacerla 3-5 min por lado, hasta que no quede rosa por dentro."]};
DISH.ens_tom_l2={"n":"Ensalada de tomate","i":{"tomate":245,"ajo":7},"s":["Cortar el tomate {tomate} en rodajas y salpimentar.","Añadir el ajo triturado {ajo}."]};
DISH.salmon_pat={"n":"Salmón al horno con patata","i":{"patata":80,"aove":6,"salmon2":125},"s":["Descongelar el salmón {salmon2} en la nevera.","Pelar la patata {patata}, cortarla en rodajas finas y mezclarla con el aceite {aove} y sal.","Hornear la patata a 200 °C 20 min, dándole la vuelta a mitad de cocción.","Salpimentar el salmón, ponerlo junto a la patata y hornear 10-12 min más."]};
DISH.muslo_as2={"n":"Muslo de pollo asado con patata","i":{"patata":95,"aove":5,"cebolla":40,"tomate":50,"muslo_pollo2":175},"s":["Cortar la patata {patata} por la mitad y condimentar con pimentón, orégano, pimienta y sal.","Ponerla en una bandeja con el pollo {muslo_pollo2}, la cebolla {cebolla}, el tomate {tomate} y el aceite {aove}.","Asar 30 min a 180 °C, o más si hace falta: el pollo no debe quedar rosa por dentro."]};
DISH.fresas_yog2={"n":"Fresas y kiwi con yogur","i":{"yogur_p2":120,"kiwi":90,"freson2":100},"s":["Descongelar las fresas {freson2} en la nevera.","Cortar el kiwi {kiwi} a trocitos.","Mezclar todo con el yogur {yogur_p2} y servir."]};
DISH.lentejas_e2={"n":"Ensalada de lentejas con arroz, huevo, pepinillo y tomate","i":{"huevo":58,"tomate":135,"cebolla":65,"pepinillo2":22,"aove":2,"arroz_int2":45,"lentejas2":110},"s":["Cocer el arroz {arroz_int2} según el paquete.","Cocer el huevo {huevo} 12 min cubierto de agua.","Mezclar en un bol el arroz, las lentejas {lentejas2} lavadas y escurridas, el huevo picado, y el tomate {tomate}, la cebolla {cebolla} y los pepinillos {pepinillo2} troceados.","Añadir sal y el aceite {aove}, y mezclar bien."]};
DISH.ens_arroz2={"n":"Ensalada de arroz con miel","i":{"aove":7,"miel2":5,"pipas2":13,"pasas2":11,"arroz_int2":35},"s":["Cocer el arroz {arroz_int2} y reservar.","Poner las pasas {pasas2} en agua y luego escurrir.","Mezclar el aceite {aove} y la miel {miel2}.","Juntar el arroz, las pasas y las pipas {pipas2}, aliñar y servir."]};
DISH.pollo_h2={"n":"Pollo al horno con patatas","i":{"pechuga2":165,"patata":60,"zanahoria":30,"cebolla":30,"aove":5},"s":["Poner en una bandeja el pollo {pechuga2}, la patata {patata} en rodajas finas y la cebolla {cebolla}.","Aliñar con el aceite {aove} y sal.","Hornear a 200 °C hasta que la patata esté tierna y el pollo no quede rosa por dentro.","Servir con la zanahoria {zanahoria} rallada."]};
DISH.caprese2={"n":"Ensalada caprese con queso fresco","i":{"qf02":125,"tomate":65,"albahaca":20,"aove":2},"s":["Lavar las hojas de albahaca {albahaca}.","Cortar el queso fresco {qf02} y el tomate {tomate} en rodajas.","Mezclar todo con el aceite {aove}."]};
DISH.merluza2={"n":"Merluza rebozada con cebolla","i":{"merluza_r":230,"cebolla":140,"aove":3},"s":["Hornear la merluza {merluza_r} a 200 °C 13-15 min, dándole la vuelta a mitad de cocción.","Pelar y trocear la cebolla {cebolla} y pocharla en la sartén con el aceite {aove}.","Servir la merluza sobre la cebolla."]};
DISH.mixta2={"n":"Ensalada mixta","i":{"aove":2,"atun2":60,"huevo":58,"esp_verde2":20,"cebolla":70,"zanahoria":75,"tomate":65,"lechuga2":60},"s":["Cocer el huevo {huevo} y reservar.","Cocinar el espárrago {esp_verde2} en la sartén 6-8 min.","Poner en un bol, todo troceado, la lechuga {lechuga2}, el tomate {tomate}, la zanahoria {zanahoria}, la cebolla {cebolla}, el espárrago y el huevo, con el atún {atun2} desmigado.","Aliñar con el aceite {aove} y sal, y servir."]};
DISH.pollo_salt={"n":"Pollo salteado con verduras","i":{"aove":3,"calabacin":200,"pim_rojo":185,"cebolla":100,"pechuga2":110},"s":["Saltear el pollo {pechuga2} en tiras con el aceite {aove} a fuego fuerte, hasta que no quede rosa, y reservar.","Añadir el calabacín {calabacin}, el pimiento {pim_rojo} y la cebolla {cebolla}, y saltear a fuego fuerte 4 min.","Reincorporar el pollo, saltear unos segundos y servir."]};
DISH.salteado2={"n":"Salteado de verduras","i":{"salteado_c":250,"aove":2},"s":["Poner el aceite {aove} en la sartén a fuego medio-alto.","Añadir las verduras {salteado_c} sin descongelar y saltear hasta que estén hechas."]};
DISH.salmon_pl2={"n":"Salmón a la plancha","i":{"salmon2":250},"s":["Descongelar el salmón {salmon2} en la nevera.","Calentar la sartén a fuego medio-alto, sin aceite.","Salpimentar y hacerlo 3-5 min por lado."]};
DISH.sopa2={"n":"Sopa de arroz integral","i":{"arroz_int2":30},"s":["Hervir el arroz integral {arroz_int2} en caldo o agua hasta que esté tierno."]};
DISH.ens_pasta2={"n":"Ensalada de pasta","i":{"ajo":6,"aove":12,"pim_rojo":30,"cebolla":60,"lechuga2":75,"tomate":75,"pechuga2":75,"pasta_veg2":100},"s":["Cocer la pasta {pasta_veg2} según el fabricante.","Hacer la pechuga {pechuga2} a la plancha y cortarla a trocitos.","Preparar el aliño con el ajo {ajo} picado fino, el aceite {aove} y orégano si apetece.","Mezclar en un bol con la lechuga {lechuga2}, el tomate {tomate}, el pimiento {pim_rojo} y la cebolla {cebolla}, y aliñar."]};
DISH.tortilla2={"n":"Tortilla francesa con frutos secos, jamón y queso","i":{"huevo":58,"frutos":5,"qf02":62,"cocido2":30,"pan_int2":58},"s":["Hacer la tortilla francesa con el huevo {huevo}.","Montarla con los frutos secos {frutos} picados, el queso fresco {qf02} y el jamón {cocido2}.","Acompañar con el pan {pan_int2}."]};
DISH.ens_tom_s2={"n":"Ensalada de tomate","i":{"aove":7,"tomate":135},"s":["Limpiar y partir el tomate {tomate}.","Aliñar con el aceite {aove} y sal, y servir."]};
DISH.albondigas2={"n":"Albóndigas de pollo","i":{"tomate":230,"aove":8,"pechuga2":135,"pan_rall2":35,"ajo":4,"pim_rojo":135,"cebolla":70},"s":["Hacer una salsa con el aceite {aove}, la cebolla {cebolla}, el pimiento {pim_rojo} y el tomate {tomate}, y reservar.","Formar las albóndigas con el pollo {pechuga2} picado, el ajo {ajo} y el pan rallado {pan_rall2}.","Incorporarlas a la salsa y cocinar hasta que estén hechas por dentro.","Condimentar al gusto y servir."]};
DISH.mand_fresas2={"n":"Mandarina con fresas","i":{"freson2":100,"mandarina":115},"s":["Descongelar las fresas {freson2} en la nevera.","Cortar la mandarina {mandarina} en gajos y mezclar."]};
DISH.fajitas2={"n":"Fajitas","i":{"tortilla_t2":72,"picada2":170,"pim_rojo":105,"pim_verde":55,"qf02":62},"s":["Saltear en una sartén caliente el pimiento rojo {pim_rojo} y el verde {pim_verde}, en daditos, hasta que estén algo pochados.","Incorporar la carne picada {picada2} y especias al gusto; cocinarla hasta que no quede rosa.","Repartir en las dos tortillas {tortilla_t2} con el queso fresco {qf02} desmenuzado."]};
DISH.salmorejo_c2={"n":"Salmorejo casero","i":{"tomate":165,"pan_int2":29,"aove":12,"ajo":0.5},"s":["Escaldar los tomates {tomate}, enfriarlos en agua con hielo y pelarlos.","Poner en un bol el pan {pan_int2} y el tomate troceados, con sal, el ajo {ajo} y el aceite {aove}.","Triturar en la batidora hasta obtener una crema.","Rectificar de sal y enfriar en la nevera."]};
DISH.pasta_salm2={"n":"Pasta salteada con salmón y espárragos","i":{"esp_verde2":100,"salmon2":125,"pasta_veg2":75},"s":["Descongelar el salmón {salmon2} en la nevera.","Cocer la pasta {pasta_veg2}.","Saltear los espárragos {esp_verde2} y el salmón desmigado, sin aceite.","Añadir la pasta, saltear unos segundos, salpimentar y servir."]};
DISH.calabacin_p2={"n":"Calabacín a la plancha","i":{"calabacin":320},"s":["Cortar el calabacín {calabacin} en rodajas y salpimentar.","Hacerlo en la sartén antiadherente 3-4 min por lado."]};
DISH.guiso2={"n":"Guiso de pollo con arroz integral","i":{"arroz_int2":15,"vino_bl":30,"pasas2":12,"ajo":2.5,"tomate":45,"zanahoria":25,"cebolla":25,"pechuga2":185},"s":["Picar la cebolla {cebolla}, el ajo {ajo} y la zanahoria {zanahoria}, y pocharlos en la cazuela con un poco de agua.","Agregar el tomate {tomate} picado; cuando esté pochado, dorar el pollo {pechuga2} troceado a fuego fuerte.","Verter el vino {vino_bl} y un poco de agua, añadir las pasas {pasas2}, tapar y cocinar hasta que el pollo no quede rosa por dentro.","Acompañar con el arroz integral {arroz_int2} cocido."]};
DISH.naranja_c2={"n":"Naranja con canela","i":{"naranja":195,"limon":7},"s":["Pelar la naranja {naranja} quitando la membrana blanca, cortarla en gajos y reservar un poco de zumo.","Mezclar ese zumo con el de limón {limon} y canela en polvo.","Incorporar los gajos y enfriar unos minutos antes de servir."]};
// Se comen y se compran enteros: peso medio de la parte comestible de una pieza
const PIECE={"platano":105,"naranja":195,"manzana":190,"pera":160,"kiwi":90,"mandarina":115,"pina":80,"huevo":58};
for(const k in PIECE){FOODS[k].u=PIECE[k]}FOODS.pina.un='rodaja';
// [precio en €, gramos por envase o pieza], 28/12/2026
const PRICE={"yogur_p2":[1.4,480],"platano":[0.39,105],"naranja":[0.53,195],"manzana":[0.42,190],"pera":[0.42,160],"kiwi":[0.37,90],"pina":[2.93,1000],"mandarina":[0.34,115],"limon":[0.46,100],"tomate":[3.96,720],"ajo":[1.7,250],"cebolla":[1.4,1000],"calabacin":[0.74,390],"pim_rojo":[1.02,350],"pim_verde":[0.38,150],"zanahoria":[0.8,500],"lechuga2":[0.95,250],"patata":[0.36,190],"albahaca":[1.55,20],"pan_int2":[0.9,460],"tortilla_t2":[1.55,360],"pan_rall2":[0.85,750],"huevo":[3.05,696],"yogur_gr2":[1.45,750],"qf02":[1.15,250],"pechuga2":[5.1,500],"muslo_pollo2":[4.8,600],"picada2":[5.5,500],"salmon2":[5.95,250],"merluza_r":[3.9,230],"curado2":[1.0,50],"cocido2":[2.0,200],"salteado_c":[1.55,600],"freson2":[1.9,300],"esp_verde2":[2.55,300],"t_trit2":[0.55,400],"aceituna2":[1.05,150],"lentejas2":[0.75,210],"pepinillo2":[1.45,230],"atun2":[4.2,360],"salmorejo2":[1.25,330],"avena2":[1.85,400],"pasta_int2":[1.2,500],"pasta_veg2":[1.25,500],"arroz_int2":[1.65,1000],"aove":[4.0,916],"miel2":[3.2,500],"vino_bl":[0.95,1000],"frutos":[2.8,200],"pipas2":[1.15,200],"pasas2":[1.65,250],"cacahuete2":[2.65,500],"whey2":[22.99,450]};
// Ficha de cada producto: id en tienda.mercadona.es/api/products/ID/?lang=es&wh=bcn1 (price_instructions.unit_price), o enlace directo
const PRICE_SRC={"yogur_p2":"20908","platano":"3819","naranja":"3235","manzana":"3028","pera":"3119","kiwi":"3820","pina":"3076","mandarina":"3238","limon":"3210","tomate":"69967","ajo":"69297","cebolla":"69089","calabacin":"69338","pim_rojo":"69310","pim_verde":"69320","zanahoria":"69669","lechuga2":"69670","patata":"69066","albahaca":"69287","pan_int2":"82328","tortilla_t2":"80942","pan_rall2":"82219","huevo":"31504","yogur_gr2":"20559","qf02":"52409","pechuga2":"2791","muslo_pollo2":"25208","picada2":"2868","salmon2":"24511","merluza_r":"87734","curado2":"18353","cocido2":"60329","salteado_c":"61065","freson2":"61092","esp_verde2":"61238","t_trit2":"16044","aceituna2":"52734","lentejas2":"26011","pepinillo2":"29540","atun2":"18018","salmorejo2":"39966","avena2":"20292","pasta_int2":"35777","pasta_veg2":"6371","arroz_int2":"5184","aove":"4740","vino_bl":"66127","miel2":"15430","frutos":"60015","pipas2":"34193","pasas2":"23010","cacahuete2":"16883","whey2":"https://www.decathlon.es/es/p/proteina-whey-fresa-450-g/349528/g42m8828119"};
MENU.push(
[[{"d":"huevos2","i":{"huevo":116,"aove":9}},["pan_int2",58,"2 rebanadas de pan integral"]],[["platano",105,"1 plátano"],["frutos",15,"Frutos secos tostados"],["whey2",35,"Whey fresa"]],[{"d":"macarrones2","i":{"pasta_int2":80,"calabacin":220,"t_trit2":45,"aove":13,"aceituna2":11,"qf02":62}},{"d":"pollo_pl2","i":{"pechuga2":115}},["naranja",195,"1 naranja"]],[["yogur_p2",120,"1 yogur +Proteínas natural"],["naranja",195,"1 naranja"],["avena2",40,"Avena con chocolate negro"],["frutos",15,"Frutos secos tostados"]],[{"d":"ens_tom_l2","i":{"tomate":245,"ajo":7}},{"d":"salmon_pat","i":{"patata":80,"aove":6,"salmon2":125}},["manzana",190,"1 manzana"]]],
[[["pan_int2",29,"1 rebanada de pan integral"],["cacahuete2",35,"Crema de cacahuete"],["manzana",190,"1 manzana"]],[["platano",105,"1 plátano"],["frutos",15,"Frutos secos tostados"],["whey2",35,"Whey fresa"]],[["salmorejo2",330,"1 botella de salmorejo fresco"],{"d":"muslo_as2","i":{"patata":95,"aove":5,"cebolla":40,"tomate":50,"muslo_pollo2":175}},["pera",160,"1 pera"]],[{"d":"fresas_yog2","i":{"yogur_p2":120,"kiwi":90,"freson2":100}},["avena2",30,"Avena con chocolate negro"],["frutos",15,"Frutos secos tostados"]],[{"d":"lentejas_e2","i":{"huevo":58,"tomate":135,"cebolla":65,"pepinillo2":22,"aove":2,"arroz_int2":45,"lentejas2":110}}]],
[[{"d":"huevos2","i":{"huevo":116,"aove":11}},["pan_int2",29,"1 rebanada de pan integral"]],[["platano",105,"1 plátano"],["frutos",20,"Frutos secos tostados"],["whey2",35,"Whey fresa"]],[{"d":"ens_arroz2","i":{"aove":7,"miel2":5,"pipas2":13,"pasas2":11,"arroz_int2":35}},{"d":"pollo_h2","i":{"pechuga2":165,"patata":60,"zanahoria":30,"cebolla":30,"aove":5}},["manzana",190,"1 manzana"]],[["naranja",195,"1 naranja"],["frutos",15,"Frutos secos tostados"],["pan_int2",29,"1 rebanada de pan integral"]],[{"d":"caprese2","i":{"qf02":125,"tomate":65,"albahaca":20,"aove":2}},{"d":"merluza2","i":{"merluza_r":230,"cebolla":140,"aove":3}},["pera",160,"1 pera"]]],
[[["pan_int2",58,"2 rebanadas de pan integral"],["cacahuete2",20,"Crema de cacahuete"],["manzana",190,"1 manzana"]],[["platano",105,"1 plátano"],["frutos",10,"Frutos secos tostados"],["whey2",25,"Whey fresa"]],[{"d":"mixta2","i":{"aove":2,"atun2":60,"huevo":58,"esp_verde2":20,"cebolla":70,"zanahoria":75,"tomate":65,"lechuga2":60}},{"d":"pollo_salt","i":{"aove":3,"calabacin":200,"pim_rojo":185,"cebolla":100,"pechuga2":110}},["pera",160,"1 pera"]],[{"d":"fresas_yog2","i":{"yogur_p2":120,"kiwi":90,"freson2":100}},["avena2",20,"Avena con chocolate negro"],["frutos",10,"Frutos secos tostados"]],[{"d":"salteado2","i":{"salteado_c":250,"aove":2}},{"d":"salmon_pl2","i":{"salmon2":250}},{"d":"sopa2","i":{"arroz_int2":30}},["pina",160,"2 rodajas de piña"]]],
[[{"d":"huevos2","i":{"huevo":116,"aove":11}},["pan_int2",58,"2 rebanadas de pan integral"]],[["platano",105,"1 plátano"],["frutos",20,"Frutos secos tostados"],["whey2",25,"Whey fresa"]],[{"d":"ens_pasta2","i":{"ajo":6,"aove":12,"pim_rojo":30,"cebolla":60,"lechuga2":75,"tomate":75,"pechuga2":75,"pasta_veg2":100}},["naranja",195,"1 naranja"]],[["pina",320,"4 rodajas de piña"],["curado2",25,"Jamón serrano"],["pan_int2",29,"1 rebanada de pan integral"]],[{"d":"mixta2","i":{"aove":6,"atun2":60,"huevo":58,"esp_verde2":20,"cebolla":70,"zanahoria":75,"tomate":65,"lechuga2":60}},{"d":"tortilla2","i":{"huevo":58,"frutos":5,"qf02":62,"cocido2":30,"pan_int2":58}},["naranja",195,"1 naranja"]]],
[[["yogur_gr2",125,"1 yogur griego natural"],["avena2",40,"Avena con chocolate negro"],["platano",105,"1 plátano"]],[["pan_int2",58,"2 rebanadas de pan integral"],["qf02",62,"1 tarrina de queso fresco 0%"],["tomate",75,"Tomate"]],[{"d":"ens_tom_s2","i":{"aove":7,"tomate":135}},{"d":"albondigas2","i":{"tomate":230,"aove":8,"pechuga2":135,"pan_rall2":35,"ajo":4,"pim_rojo":135,"cebolla":70}},["pina",160,"2 rodajas de piña"]],[{"d":"mand_fresas2","i":{"freson2":100,"mandarina":115}},["yogur_p2",120,"1 yogur +Proteínas natural"],["avena2",40,"Avena con chocolate negro"],["frutos",30,"Frutos secos tostados"]],[{"d":"fajitas2","i":{"tortilla_t2":72,"picada2":170,"pim_rojo":105,"pim_verde":55,"qf02":62}},["pina",80,"1 rodaja de piña"]]],
[[["pan_int2",58,"2 rebanadas de pan integral"],["tomate",75,"Tomate"],["qf02",62,"1 tarrina de queso fresco 0%"],["platano",105,"1 plátano"]],[["yogur_gr2",125,"1 yogur griego natural"],["kiwi",90,"1 kiwi"],["frutos",5,"Frutos secos tostados"]],[{"d":"salmorejo_c2","i":{"tomate":165,"pan_int2":29,"aove":12,"ajo":0.5}},{"d":"pasta_salm2","i":{"esp_verde2":100,"salmon2":125,"pasta_veg2":75}},["pina",160,"2 rodajas de piña"]],[{"d":"fresas_yog2","i":{"yogur_p2":120,"kiwi":90,"freson2":100}},["avena2",40,"Avena con chocolate negro"],["frutos",25,"Frutos secos tostados"]],[{"d":"calabacin_p2","i":{"calabacin":320}},{"d":"guiso2","i":{"arroz_int2":15,"vino_bl":30,"pasas2":12,"ajo":2.5,"tomate":45,"zanahoria":25,"cebolla":25,"pechuga2":185}},{"d":"naranja_c2","i":{"naranja":195,"limon":7}}]]
);
FOODS.pim_rojo.u=350;FOODS.calabacin.u=390;
