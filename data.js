/* Innehåll till Thailandsguiden. Uppgifter som kan ändras är kontrollerade 27 december 2026. */
const REG={
 c:{n:'Bangkok och centrala',s:[3,3,2,1,1,1,1,1,1,2,3,3],t:'Hetast i april, mest regn i september och oktober.'},
 n:{n:'Norra Thailand',s:[3,2,1,1,1,2,1,1,1,2,3,3],t:'Svala kvällar i december och januari. Röksmog från februari till april.'},
 i:{n:'Isan, nordöst',s:[3,3,2,1,1,2,1,1,1,2,3,3],t:'Torrt och behagligt i vinter, mycket hett i april.'},
 o:{n:'Östkusten',s:[3,3,3,2,1,1,1,1,1,2,3,3],t:'Flera resorter på Koh Mak och Koh Kood stänger under regnperioden.'},
 g:{n:'Thailandsviken',s:[2,3,3,3,2,2,2,2,2,1,1,1],t:'Omvänt mot västkusten: regnar mest från oktober till december.'},
 a:{n:'Andamankusten',s:[3,3,3,3,1,1,1,1,1,1,2,3],t:'Lugnt hav i vinter. Hög sjö och starka strömmar från maj till oktober.'}
};
const TYP={strand:'Strand',o:'Ö',stad:'Stad',kultur:'Kultur',natur:'Natur',dyk:'Dykning',barn:'Barnfamilj',lugn:'Lugnt',natt:'Nattliv'};
/* s: [namn, lat, lon, text] */
const PL=[
{id:'bangkok',n:'Bangkok',th:'กรุงเทพฯ',c:[13.7563,100.5018],r:'c',p:1,t:['stad','kultur','natt'],d:'2–4 dagar',img:'bangkok',x:'Huvudstaden med gyllene tempel, kanaler, takbarer och några av världens bästa gatukök. Ta båten på Chao Phraya mellan sevärdheterna och skytrain resten av tiden.',g:'Två flygplatser: Suvarnabhumi (BKK) för långflyg och Don Mueang (DMK) för många lågprisbolag. Räkna med minst fyra timmar om du ska byta mellan dem.',s:[
 ['Grand Palace och Wat Phra Kaew',13.7500,100.4913,'500 baht. Öppet 8.30–16.30, biljetter säljs till 15.30. Täck axlar och knän.','palats'],
 ['Wat Pho',13.7465,100.4930,'Den 46 meter långa liggande Buddhan. 300 baht, öppet 8.00–19.30.'],
 ['Wat Arun',13.7437,100.4889,'Porslinsklätt torn vid floden. 200 baht, öppet cirka 8.00–18.00. Färja från Tha Tien.','watarun'],
 ['Wat Saket, Golden Mount',13.7539,100.5067,'Drygt 300 trappsteg till utsikt över gamla stan. 100 baht.'],
 ['Chinatown, Yaowarat',13.7410,100.5085,'Bäst efter solnedgången när gatuköken tänder upp.'],
 ['Chatuchak',13.7999,100.5505,'En av världens största helgmarknader. Gå dit på förmiddagen.'],
 ['Lumphiniparken',13.7314,100.5414,'Grön paus mitt i stan, med varaner i dammarna.']]},
{id:'ayutthaya',n:'Ayutthaya',th:'อยุธยา',c:[14.3532,100.5689],r:'c',p:2,t:['kultur','stad'],d:'1–2 dagar',img:'ayutthaya',x:'Siams huvudstad till 1767, i dag ett världsarv av tegelruiner och stupor mellan tre floder. Hyr cykel och börja tidigt på morgonen.',g:'Tåg från Bangkok tar en till två timmar och kostar lite.',s:[
 ['Wat Mahathat',14.3570,100.5675,'Buddhahuvudet som vuxit fast i trädrötterna. Sitt ner när du fotograferar.'],
 ['Wat Phra Si Sanphet',14.3558,100.5582,'De tre stuporna från det gamla kungatemplet.'],
 ['Wat Chaiwatthanaram',14.3431,100.5417,'Khmerinspirerat tempel vid floden, vackrast i kvällsljus.']]},
{id:'kanchanaburi',n:'Kanchanaburi',th:'กาญจนบุรี',c:[14.0228,99.5328],r:'c',p:3,t:['natur','kultur','barn'],d:'2–3 dagar',x:'Bron över floden Kwai, krigshistoria och djungel med smaragdgröna vattenfall.',g:'Buss eller minibuss från Bangkok, cirka två och en halv timme. Det går också tåg från Thonburi.',s:[
 ['Bron över Kwai',14.0408,99.5037,'Del av järnvägen som krigsfångar och tvångsarbetare byggde under andra världskriget.'],
 ['Erawanfallen',14.3687,99.1440,'Sju nivåer med badbara bassänger. Kom när parken öppnar.'],
 ['Hellfire Pass',14.3534,98.9530,'Museum och vandring genom en handhuggen bergskärning.']]},
{id:'amphawa',n:'Amphawa och Damnoen Saduak',th:'อัมพวา',c:[13.4255,99.9553],r:'c',p:4,t:['kultur','barn'],d:'1 dag',img:'marknad',ic:'Bilden visar den flytande marknaden i Ayutthaya.',x:'Flytande marknader sydväst om Bangkok. Amphawa är öppen fredag till söndag och drar mest thailändska besökare.',g:'Minibuss eller dagstur från Bangkok, cirka en och en halv timme.',s:[
 ['Amphawa',13.4255,99.9553,'Grillad skaldjurslunch från båtarna och eldflugeturer på kvällen.'],
 ['Damnoen Saduak',13.5193,99.9593,'Den klassiska vykortsmarknaden. Mycket folk efter klockan nio.'],
 ['Maeklong, tågmarknaden',13.4076,100.0002,'Stånden fälls ihop varje gång tåget rullar igenom.']]},
{id:'huahin',n:'Hua Hin',th:'หัวหิน',c:[12.5684,99.9577],r:'c',p:2,t:['strand','barn','stad'],d:'3–7 dagar',x:'Lugn badort med lång sandstrand, golfbanor och en kunglig historia. Populär bland svenskar som övervintrar.',g:'Tåg eller buss från Bangkok, tre till fyra timmar.',s:[
 ['Hua Hins järnvägsstation',12.5672,99.9547,'Rödvit trästation med kungligt väntrum.'],
 ['Khao Takiab',12.5142,99.9790,'Tempel på en klippa i söder. Aporna tar gärna mat ur händerna.'],
 ['Phraya Nakhon-grottan',12.1793,100.0110,'Kunglig paviljong i en ljusstråle, i nationalparken Khao Sam Roi Yot.']]},
{id:'khaoyai',n:'Khao Yai',th:'เขาใหญ่',c:[14.4390,101.3722],r:'c',p:3,t:['natur','barn'],d:'2 dagar',x:'Thailands äldsta nationalpark och del av ett världsarv. Vilda elefanter, gibboner och näshornsfåglar ett par timmar från Bangkok.',g:'Tåg eller buss till Pak Chong, sedan bil med guide.',s:[
 ['Haew Suwat',14.4350,101.4150,'Vattenfallet från filmen The Beach.'],
 ['Haew Narok',14.2936,101.3870,'Parkens högsta fall, störst efter regnperioden.']]},
{id:'chiangmai',n:'Chiang Mai',th:'เชียงใหม่',c:[18.7883,98.9853],r:'n',p:1,t:['stad','kultur','natur'],d:'3–5 dagar',img:'norr',ic:'Bilden visar nationalparken Huai Nam Dang norr om staden.',x:'Norra Thailands kulturhuvudstad: hundratals tempel innanför vallgraven, hantverk, matlagningskurser och berg runt hörnet.',g:'Flyg på cirka 70 minuter från Bangkok eller nattåg på 12–14 timmar.',s:[
 ['Doi Suthep',18.8050,98.9216,'Gyllene bergstempel med utsikt över hela staden.'],
 ['Wat Chedi Luang',18.7870,98.9865,'Jättelik ruinstupa mitt i gamla stan.'],
 ['Söndagsmarknaden vid Tha Phae',18.7878,98.9934,'Gågatan fylls med hantverk och mat varje söndagskväll.'],
 ['Doi Inthanon',18.5885,98.4870,'Thailands högsta berg, 2 565 meter. Ta med tröja.']]},
{id:'chiangrai',n:'Chiang Rai',th:'เชียงราย',c:[19.9105,99.8406],r:'n',p:2,t:['kultur','natur','stad'],d:'2–3 dagar',img:'vitatemplet',x:'Längst i norr, känt för sina konstnärstempel och teodlingar nära gränsen mot Laos och Myanmar.',g:'Buss från Chiang Mai tar drygt tre timmar. Flyg finns från Bangkok.',s:[
 ['Vita templet, Wat Rong Khun',19.8243,99.7632,'Konstnären Chalermchai Kositpipats vita spegeltempel.'],
 ['Blå templet, Wat Rong Suea Ten',19.9233,99.8417,'Djupblå interiör med en vit Buddha.'],
 ['Gyllene triangeln',20.3520,100.0826,'Där Thailand, Laos och Myanmar möts vid Mekong.'],
 ['Doi Tung',20.2880,99.8100,'Kungliga trädgårdar på sval höjd.']]},
{id:'pai',n:'Pai',th:'ปาย',c:[19.3590,98.4405],r:'n',p:3,t:['natur','lugn'],d:'2–4 dagar',x:'Avslappnad bergsby bland risfält, heta källor och kaféer.',g:'Minibuss från Chiang Mai, tre timmar och över 700 kurvor. Ta åksjuketablett i tid.',s:[
 ['Pai Canyon',19.3054,98.4528,'Smala åsar utan räcken. Gå försiktigt, vackrast vid solnedgången.'],
 ['Tham Lot',19.5670,98.2790,'Grotta som utforskas med bambuflotte och lokal guide.']]},
{id:'maehongson',n:'Mae Hong Son',th:'แม่ฮ่องสอน',c:[19.3020,97.9654],r:'n',p:4,t:['natur','kultur','lugn'],d:'2 dagar',x:'Dimmig dalstad med shan-tempel, halvvägs på den berömda bergsslingan från Chiang Mai.',g:'Flyg eller buss från Chiang Mai.',s:[
 ['Ban Rak Thai',19.5860,97.9430,'Teby vid en liten sjö med kinesiska rötter.']]},
{id:'sukhothai',n:'Sukhothai',th:'สุโขทัย',c:[17.0170,99.7030],r:'n',p:2,t:['kultur','lugn'],d:'1–2 dagar',img:'sukhothai',x:'Det första thailändska kungarikets huvudstad från 1200-talet. Lotusdammar och stillhet, färre besökare än Ayutthaya.',g:'Flyg från Bangkok eller tåg till Phitsanulok och buss den sista timmen.',s:[
 ['Wat Mahathat',17.0170,99.7037,'Hjärtat av den historiska parken.'],
 ['Wat Si Chum',17.0268,99.6932,'15 meter hög sittande Buddha bakom en smal springa i muren.'],
 ['Si Satchanalai',17.4290,99.7860,'Systerstaden, ännu lugnare och omgiven av skog.']]},
{id:'nan',n:'Nan',th:'น่าน',c:[18.7756,100.7730],r:'n',p:4,t:['kultur','natur','lugn'],d:'2–3 dagar',x:'Liten provinsstad nära Laos med berömda väggmålningar och slingrande bergsvägar.',g:'Flyg från Bangkok eller buss från Chiang Mai.',s:[
 ['Wat Phumin',18.7747,100.7713,'Målningen ”Viskningen” är Nans mest kända motiv.'],
 ['Doi Phu Kha',19.2000,101.0800,'Nationalpark med vidsträckta bergsvyer.']]},
{id:'phimai',n:'Phimai och Khorat',th:'พิมาย',c:[15.2208,102.4939],r:'i',p:3,t:['kultur'],d:'1 dag',x:'Ett av Thailands finaste khmertempel, byggt under samma epok som Angkor.',g:'Buss från Nakhon Ratchasima (Khorat), drygt en timme.',s:[
 ['Phimai historiska park',15.2208,102.4939,'Restaurerad helgedom i vit sandsten från 1000- och 1100-talen.']]},
{id:'phanomrung',n:'Phanom Rung',th:'พนมรุ้ง',c:[14.5318,102.9402],r:'i',p:4,t:['kultur'],d:'1 dag',w:'Ligger i Buriram nära gränsen mot Kambodja. UD avråder från alla resor inom 20 km från gränsen. Kontrollera läget innan du åker.',x:'Khmertempel på en slocknad vulkan. Några gånger om året lyser solen rakt genom alla femton dörröppningar.',g:'Bil eller bilskjuts från Buriram.',s:[
 ['Phanom Rung historiska park',14.5318,102.9402,'Tempelanläggning med processionsväg och nagabroar.']]},
{id:'surin',n:'Surin',th:'สุรินทร์',c:[14.8818,103.4936],r:'i',p:4,t:['kultur','lugn'],d:'1–2 dagar',img:'isan',w:'Provinsen gränsar till Kambodja. UD avråder från alla resor inom 20 km från gränsen, inte från provinsen i övrigt.',x:'Sidenbyar och små khmertempel på landsbygden, långt från turiststråken.',g:'Tåg från Bangkok på linjen mot Ubon.',s:[
 ['Prasat Sikhoraphum',14.9445,103.7985,'Fem tegeltorn på en gemensam plattform.']]},
{id:'udon',n:'Udon Thani',th:'อุดรธานี',c:[17.4138,102.7872],r:'i',p:3,t:['natur','stad'],d:'2 dagar',x:'Bas för den röda lotussjön, som blommar ungefär december till februari.',g:'Flyg från Bangkok på en timme eller nattåg.',s:[
 ['Röda lotussjön',17.2070,103.0360,'Åk ut med båt före klockan nio, sedan sluter sig blommorna.'],
 ['Ban Chiang',17.4070,103.2370,'Världsarv med keramik från bronsåldern.']]},
{id:'nongkhai',n:'Nong Khai och Chiang Khan',th:'หนองคาย',c:[17.8783,102.7413],r:'i',p:3,t:['lugn','kultur'],d:'2–3 dagar',x:'Stilla städer längs Mekong med trähus, kvällsmarknad och Laos på andra stranden.',g:'Tåg från Bangkok till Nong Khai.',s:[
 ['Sala Kaew Ku',17.8870,102.7790,'Park med upp till 25 meter höga betongskulpturer.'],
 ['Chiang Khan',17.8930,101.6650,'Gågata med gamla trähus vid floden.']]},
{id:'phataem',n:'Ubon och Pha Taem',th:'ผาแต้ม',c:[15.3990,105.5080],r:'i',p:4,t:['natur','lugn'],d:'2 dagar',x:'Klippkant över Mekong med tretusenåriga hällmålningar, i landets östligaste hörn.',g:'Flyg eller nattåg till Ubon Ratchathani och sedan bil.',s:[
 ['Pha Taem',15.3990,105.5080,'Först i Thailand att se soluppgången.']]},
{id:'pattaya',n:'Pattaya',th:'พัทยา',c:[12.9236,100.8825],r:'o',p:2,t:['strand','stad','natt'],d:'2–4 dagar',x:'Storstad vid havet med intensivt nattliv, men också familjehotell i Jomtien och öar utanför.',g:'Buss från Bangkok eller direkt från Suvarnabhumi, cirka två timmar.',s:[
 ['Sanctuary of Truth',12.9728,100.8889,'Enormt snidat trätempel vid vattnet.'],
 ['Koh Larn',12.9180,100.7800,'Dagsturens vita stränder, färja från Bali Hai.']]},
{id:'kohsamet',n:'Koh Samet',th:'เกาะเสม็ด',c:[12.5680,101.4500],r:'o',p:3,t:['o','strand'],d:'2–4 dagar',x:'Närmaste riktiga stränderna från Bangkok. Fullt på helger, lugnt mitt i veckan.',g:'Buss till Ban Phe och färja på 30–45 minuter.',s:[
 ['Ao Wai',12.5290,101.4530,'Liten vik på öns lugnare södra del.']]},
{id:'kohchang',n:'Koh Chang',th:'เกาะช้าง',c:[12.0500,102.3400],r:'o',p:1,t:['o','strand','natur','barn'],d:'4–7 dagar',x:'Stor, bergig ö med regnskog, vattenfall och långgrunda stränder på västsidan.',g:'Flyg till Trat eller buss från Bangkok, sedan bilfärja. Öarna i Trat omfattas inte av UD:s avrådan.',s:[
 ['White Sand Beach',12.1060,102.2720,'Öns längsta strand med mest utbud.'],
 ['Klong Plu',12.0560,102.3030,'Vattenfall med badbassäng, kort promenad.'],
 ['Bang Bao',11.9700,102.3130,'Fiskeby på pålar, startpunkt för dykbåtar.']]},
{id:'kohmak',n:'Koh Mak',th:'เกาะหมาก',c:[11.8210,102.4790],r:'o',p:3,t:['o','strand','lugn'],d:'3–5 dagar',img:'kohmak',x:'Platt, grön ö med kokospalmer, cykelvägar och nästan inga bilar.',g:'Snabbåt från Laem Ngop eller från Koh Chang och Koh Kood i högsäsong.',s:[
 ['Ao Suan Yai',11.8330,102.4640,'Lugn strand med solnedgång och utsikt mot Koh Kham.']]},
{id:'kohkood',n:'Koh Kood',th:'เกาะกูด',c:[11.6600,102.5650],r:'o',p:2,t:['o','strand','lugn','natur'],d:'4–6 dagar',img:'kohkood',x:'Klart vatten, långa bryggor och djungel. En av de öar som fortfarande känns orörda.',g:'Färja eller snabbåt från Laem Sok utanför Trat.',s:[
 ['Klong Chao',11.6360,102.5450,'Bästa sandstranden, med vattenfall en kort bit inåt land.'],
 ['Ao Yai Kee',11.6900,102.5330,'Liten vik för snorkling i norr.']]},
{id:'samui',n:'Koh Samui',th:'เกาะสมุย',c:[9.5120,100.0136],r:'g',p:1,t:['o','strand','barn','natt'],d:'5–10 dagar',img:'samui',x:'Vikens största ö med egen flygplats, palmstränder och allt från enkla bungalower till lyxresorter.',g:'Flyg till Samui, eller flyg till Surat Thani och färja från Donsak.',s:[
 ['Chaweng',9.5310,100.0610,'Lång vit strand med mest liv.'],
 ['Stora Buddhan, Wat Phra Yai',9.5710,100.0600,'Tolv meter hög gyllene Buddha vid havet.'],
 ['Hin Ta och Hin Yai',9.4543,100.0389,'De omtalade klippformationerna vid Lamai.'],
 ['Lipa Noi',9.4980,99.9290,'Långgrunt och barnvänligt med solnedgång.']]},
{id:'angthong',n:'Ang Thong',th:'หมู่เกาะอ่างทอง',c:[9.6230,99.6730],r:'g',p:3,t:['o','natur'],d:'1 dag',img:'angthong',x:'Marin nationalpark med 42 kalkstensöar, dolda laguner och utsiktsplatser.',g:'Dagstur med båt från Samui eller Phangan. Parken brukar stänga under den stormiga delen av hösten.',s:[
 ['Emerald Lake',9.6530,99.6690,'Grön saltsjö inuti ön Koh Mae Ko.']]},
{id:'phangan',n:'Koh Phangan',th:'เกาะพะงัน',c:[9.7380,100.0310],r:'g',p:2,t:['o','strand','natt','lugn'],d:'4–7 dagar',x:'Full moon-festerna i söder, yoga och tysta vikar i norr.',g:'Färja från Samui på 30 minuter, eller från Donsak och Chumphon.',s:[
 ['Haad Rin',9.6760,100.0680,'Här hålls Full Moon Party.'],
 ['Than Sadet',9.7600,100.0770,'Vattenfall och strand på östsidan.']]},
{id:'kohtao',n:'Koh Tao',th:'เกาะเต่า',c:[10.0960,99.8400],r:'g',p:2,t:['o','dyk','strand'],d:'3–5 dagar',x:'Liten ö där tusentals tar dykcertifikat varje år. Fin snorkling direkt från stranden.',g:'Katamaran från Chumphon, Phangan eller Samui.',s:[
 ['Koh Nang Yuan',10.1180,99.8140,'Tre öar som binds ihop av en sandbank.'],
 ['John-Suwan',10.0610,99.8400,'Utsikt över två vikar samtidigt.']]},
{id:'khaosok',n:'Khao Sok',th:'เขาสก',c:[8.9370,98.5300],r:'a',p:2,t:['natur','barn'],d:'2–3 dagar',img:'khaosok',x:'Urgammal regnskog och den smaragdgröna Cheow Lan-sjön med flytande bungalower mellan kalkstensklippor.',g:'Minibuss från Surat Thani, Khao Lak, Phuket eller Krabi.',s:[
 ['Cheow Lan-sjön',8.9720,98.8030,'Båtar går från piren vid Ratchaprapha-dammen.'],
 ['Parkens huvudentré',8.9150,98.5290,'Start för vandringar till bad och utsikter.']]},
{id:'phuket',n:'Phuket',th:'ภูเก็ต',c:[7.9519,98.3381],r:'a',p:1,t:['o','strand','natt','barn'],d:'4–10 dagar',x:'Thailands största ö med direktflyg, stränder för alla smaker och en färgglad gammal stad.',g:'Direktflyg från Sverige i säsong, annars via Bangkok på cirka en och en halv timme.',s:[
 ['Phukets gamla stad',7.8850,98.3890,'Kinesisk-portugisiska hus, kaféer och söndagsmarknad.'],
 ['Kata och Karon',7.8300,98.2960,'Långa stränder som passar familjer. Bada mellan flaggorna.'],
 ['Wat Chalong',7.8467,98.3369,'Öns viktigaste tempel.'],
 ['Promthep Cape',7.7590,98.3050,'Klassisk solnedgång längst i söder.']]},
{id:'phangnga',n:'Phang Nga-bukten',th:'อ่าวพังงา',c:[8.2746,98.5006],r:'a',p:2,t:['natur','barn'],d:'1 dag',img:'phangnga',x:'Hundratals kalkstensöar reser sig rakt ur grönt vatten. Paddla kajak in i havsgrottorna.',g:'Dagstur från Phuket, Khao Lak eller Krabi.',s:[
 ['Khao Phing Kan, James Bond-ön',8.2746,98.5006,'Klippnålen från Mannen med den gyllene pistolen.'],
 ['Koh Panyi',8.3358,98.5030,'Muslimsk fiskeby byggd på pålar.']]},
{id:'kohyao',n:'Koh Yao Noi',th:'เกาะยาวน้อย',c:[8.1180,98.6100],r:'a',p:4,t:['o','lugn'],d:'3–4 dagar',x:'Bylivets ö mitt i bukten, med risfält och utsikt mot klipporna.',g:'Båt från Bang Rong på Phuket eller Tha Len i Krabi.',s:[
 ['Pasai Beach',8.0880,98.6250,'Enkel strand med små restauranger.']]},
{id:'khaolak',n:'Khao Lak',th:'เขาหลัก',c:[8.6450,98.2480],r:'a',p:2,t:['strand','barn','lugn','dyk'],d:'5–10 dagar',x:'Milslånga, lugna stränder och svenska familjefavoriter. Bästa basen för Similanöarna.',g:'Transfer från Phukets flygplats, drygt en timme.',s:[
 ['Tsunamiminnet, polisbåt 813',8.6620,98.2520,'Båten låg förankrad till havs 2004 och kastades upp till två kilometer in över land.'],
 ['White Sand Beach',8.7400,98.2230,'Fin strand norr om Bang Niang.']]},
{id:'similan',n:'Similanöarna',th:'หมู่เกาะสิมิลัน',c:[8.6500,97.6460],r:'a',p:2,t:['o','dyk','natur'],d:'1–4 dagar',w:'Säsongen är 15 oktober 2026 till 15 maj 2027. Parken är stängd resten av året.',x:'Granitblock, kritvit sand och Thailands klaraste vatten. Bland världens främsta dykmål.',g:'Dagstur från Thap Lamu vid Khao Lak eller flerdagars dykbåt. Parkavgift 500 baht, barn 3–14 år 250 baht. Övernattning på öarna är inte tillåten.',s:[
 ['Sail Rock, ö nummer 8',8.6580,97.6460,'Klättra upp till utsikten över Donald Duck Bay.']]},
{id:'surinoarna',n:'Surinöarna',th:'หมู่เกาะสุรินทร์',c:[9.4200,97.8700],r:'a',p:3,t:['o','dyk','natur','lugn'],d:'1–2 dagar',w:'Samma säsong som Similan: 15 oktober till 15 maj.',x:'Grunda korallträdgårdar som passar snorklare, och en by där mokenfolket bor.',g:'Snabbåt från Khura Buri. Parkavgift 500 baht, barn 250 baht.',s:[
 ['Ao Chong Khad',9.4260,97.8670,'Smalt sund med strand och parkens service.']]},
{id:'krabi',n:'Krabi och Railay',th:'กระบี่',c:[8.0320,98.8220],r:'a',p:1,t:['strand','natur','barn'],d:'4–7 dagar',img:'railay',x:'Railay nås bara med båt och omges av lodräta klippor. Ao Nang är den praktiska basen med mat och båtturer.',g:'Flyg till Krabi. Långsvansbåt från Ao Nang till Railay tar en kvart.',s:[
 ['Phra Nang',8.0057,98.8375,'En av landets vackraste stränder, med grotta och klättring.'],
 ['Railay West',8.0110,98.8360,'Solnedgång mellan klipporna.'],
 ['Tigergrottans tempel',8.1240,98.9240,'1 260 trappsteg till toppen. Gå tidigt och ta med vatten.']]},
{id:'phiphi',n:'Phi Phi-öarna',th:'เกาะพีพี',c:[7.7400,98.7720],r:'a',p:1,t:['o','strand','dyk','natt'],d:'2–3 dagar',img:'mayabay',w:'Maya Bay stänger varje år 1 augusti till 30 september. Bad är inte tillåtet inne i viken.',x:'Dramatiska klippor och turkost vatten. Livligt i byn, lugnare på Long Beach och i norr.',g:'Färja från Phuket, Krabi eller Koh Lanta, en till två timmar.',s:[
 ['Maya Bay',7.6780,98.7660,'Stranden från The Beach. Parkavgift 400 baht, barn 200 baht.'],
 ['Utsiktsplatsen',7.7440,98.7780,'Se de två vikarna mötas. Bäst på morgonen.']]},
{id:'lanta',n:'Koh Lanta',th:'เกาะลันตา',c:[7.5900,99.0420],r:'a',p:1,t:['o','strand','barn','lugn'],d:'5–10 dagar',x:'Långa stränder, lagom tempo och svensk skola. En favorit för längre familjevistelser.',g:'Minibuss med bilfärja från Krabi, två till tre timmar, eller båt i högsäsong.',s:[
 ['Long Beach, Phra Ae',7.6210,99.0290,'Bred sandstrand som är lätt att bada från.'],
 ['Lanta gamla stad',7.5330,99.0950,'Trähus på pålar längs östkusten.'],
 ['Mu Ko Lanta nationalpark',7.4700,99.0990,'Fyr, vandring och apor längst i söder.']]},
{id:'trang',n:'Trangöarna',th:'หมู่เกาะตรัง',c:[7.3400,99.2800],r:'a',p:3,t:['o','strand','lugn','dyk'],d:'3–6 dagar',x:'Koh Mook, Koh Kradan och Koh Ngai: små öar med vit sand och få hotell.',g:'Flyg till Trang och båt från Kuan Tung Ku, eller båt från Lanta i högsäsong.',s:[
 ['Smaragdgrottan, Koh Mook',7.3720,99.2870,'Simma 80 meter genom en mörk grotta till en dold strand. Bara med guide och lugnt hav.'],
 ['Koh Kradan',7.3080,99.2550,'Snorkling några meter från stranden.']]},
{id:'lipe',n:'Koh Lipe',th:'เกาะหลีเป๊ะ',c:[6.4880,99.3000],r:'a',p:2,t:['o','strand','dyk'],d:'3–5 dagar',x:'Liten ö nära Malaysia med turkost vatten och en gågata full av fiskrestauranger.',g:'Snabbåt från Pak Bara, cirka en och en halv timme. Åk via Hat Yais flygplats bara efter att ha läst UD:s avrådan för Songkhla. Trang är ett alternativ.',s:[
 ['Sunrise Beach',6.4890,99.3080,'Vit sand och klart vatten på östsidan.'],
 ['Tarutao',6.6000,99.6500,'Vild nationalparksö med fängelsehistoria.']]}
];
const AIR=[['BKK','Suvarnabhumi, Bangkok',13.6900,100.7501],['DMK','Don Mueang, Bangkok',13.9126,100.6068],['HKT','Phuket',8.1132,98.3169],['KBV','Krabi',8.0991,98.9862],['CNX','Chiang Mai',18.7669,98.9626],['CEI','Chiang Rai',19.9523,99.8829],['USM','Koh Samui',9.5478,100.0623],['URT','Surat Thani',9.1326,99.1356],['TDX','Trat',12.2746,102.3190],['UTP','U-Tapao, Pattaya',12.6799,101.0050],['UTH','Udon Thani',17.3864,102.7883],['UBP','Ubon Ratchathani',15.2513,104.8702],['THS','Sukhothai',17.2380,99.8182],['TST','Trang',7.5087,99.6166]];
const HJ=[['Sveriges ambassad, Bangkok',13.7405,100.5540,'One Pacific Place, 140 Sukhumvit Road'],['Honorärkonsulat, Phuket',7.8930,98.3870,'Boka tid innan du åker dit'],['Honorärkonsulat, Pattaya',12.9300,100.8850,'Boka tid innan du åker dit'],['Honorärkonsulat, Chiang Mai',18.7800,99.0000,'Boka tid innan du åker dit'],['Honorärkonsulat, Hua Hin',12.5700,99.9500,'Boka tid innan du åker dit']];
const SRC={
 ud:['UD, Sweden Abroad','https://www.swedenabroad.se/sv/om-utlandet-f%C3%B6r-svenska-medborgare/thailand/reseinformation/ambassadens-reseinformation/'],
 td:['Thailändska migrationsverket, TDAC','https://tdac.immigration.go.th'],
 vi:['Thailandinfo, visumtyper','https://thailandinfo.nu/visum-thailand/'],
 e55:['E55 om nya visumregler','https://www.e55.se/resor/thailand-halverar-den-visumfria-tiden-for-svenska-resenarer/'],
 al:['Thailands turistmyndighet om alkohol','https://www.tatnews.org/2026/05/alcohol-sales-and-consumption-rules-updated-in-thailand-what-tourists-need-to-know/'],
 fee:['Siam Legal om avgifter','https://siam-legal.com/travel-to-thailand/thailand-travel-fees-and-baggage-inspection-rules-2026-what-to-know/'],
 fee2:['Foreigners Thailand om turistavgiften','https://www.foreignersthailand.com/news/thailand-450-baht-tourist-fee-cabinet-approved-december-2026-30-days-air-arrivals-first'],
 va:['VaccinDirekt om Thailand','https://vaccindirekt.se/infor-resa/asien/thailand/'],
 nod:['Brittiska UD, nödnummer','https://www.gov.uk/foreign-travel-advice/thailand/getting-help'],
 ca:['Approved Thailand om turistlagar','https://www.approvedthailand.com/guides/thailand-laws-for-tourists'],
 tr:['Destination Thailand om tåg','https://destinationthailand.io/bangkok-to-chiang-mai-transport/'],
 pb:['Tisland om bagageregler','https://www.tisland.travel/en/blog/novye-pravila-dosmotra-bagazha-tailand-2026'],
 fx:['ValutaFX, kurs 22 december 2026','https://sv.valutafx.com/THB-SEK.htm']
};
/* [grupp, rubrik, stycken, källor, viktig] */
const FAKTA=[
 {id:'inresa',n:'Inresa och visum',a:[
  ['30 dagar utan visum',['Svenska medborgare får vara i Thailand i högst 30 dagar per inresa utan visum. Regeln gäller sedan 15 september 2026 och ersatte de tidigare 60 dagarna. Många äldre guider har fel.'],['ud','e55'],1],
  ['Digitalt ankomstkort, TDAC',['Alla utländska resenärer, även barn, ska fylla i Thailand Digital Arrival Card före varje inresa. Det går att göra tidigast 72 timmar innan du landar.','Kortet är gratis. Sidor som tar betalt är inte den officiella. Spara QR-koden i telefonen.'],['td'],1],
  ['Pass',['Passet ska vara giltigt minst sex månader vid inresan. Det gäller även provisoriskt pass. Ett skadat pass kan räcka för att nekas inresa. Barn behöver eget pass.'],['ud']],
  ['Stanna längre än 30 dagar',['Du kan ansöka om högst 30 extra dagar på ett immigrationskontor i Thailand. Avgiften uppges vara 1 900 baht.','Turistvisum söks före resan och ger 60 dagar. Det uppges kosta 370 kronor för en inresa. Flera inresor under sex månader uppges kosta 1 850 kronor.'],['vi','e55']],
  ['Stanna inte för länge',['Den som stannar längre än stämpeln tillåter får böter och kan få inreseförbud. Ankomstdagen räknas som dag ett.'],['ud']],
  ['Avgifter vid resan',['Flygplatsavgiften på 1 120 baht för utrikesresor ingår i biljetten.','En turistavgift på 450 baht rapporteras ha godkänts av regeringen i december 2026. Den tas inte ut ännu.'],['fee','fee2']]]},
 {id:'sakerhet',n:'Säkerhet',a:[
  ['UD:s avrådan',['UD avråder från alla resor inom 20 kilometer från gränsen mot Kambodja. Koh Chang, Koh Mak och Koh Kood omfattas inte.','UD avråder också från icke nödvändiga resor till Narathiwat, Yala, Pattani och Songkhla. Avrådan kan påverka din försäkring.'],['ud'],1,'ud'],
  ['Trafiken är den största risken',['Motorcykelolyckor är vanligast bland skadade turister. Hjälm är lag. Svenskt körkort räcker inte: du behöver internationellt körkort med rätt behörighet.','Hyrfordon är sällan försäkrade. Lämna aldrig passet i pant.'],['ud']],
  ['Hav och strand',['Bada inte vid röd flagg. Andamankusten har starka underströmmar, främst maj till oktober. Giftiga maneter förekommer. Känner du ett långvarigt skalv vid kusten, gå genast till högre mark.'],['ud']],
  ['Stölder och bedrägerier',['Ficktjuvar och väskryckare på motorcykel förekommer i turistområden. Säger någon att templet är stängt i dag, gå fram till entrén och kontrollera själv.','Fotografera hyrd vattenskoter och moped från alla håll innan du kör i väg.'],['ud']]]},
 {id:'lagar',n:'Lagar att känna till',a:[
  ['E-cigaretter är förbjudna',['Det är olagligt att ha med sig, använda och sälja vejp. Det kan ge höga böter och fängelse. Lämna den hemma.'],['ud'],1],
  ['Cannabis är inte fritt',['Cannabisblomma säljs bara mot thailändskt recept sedan juni 2025. Att föra ut cannabis ger böter på 30 000 baht per kilo och kan ge fängelse. Andra droger straffas mycket hårt.'],['ud','ca']],
  ['Kungahuset',['Kritik mot kungafamiljen kan ge långa fängelsestraff, även när det sker på nätet eller genom att dela andras inlägg.'],['ud']],
  ['Alkohol',['Alkohol får säljas mellan 11 och 24 sedan 29 maj 2026. Det gamla stoppet mellan 14 och 17 är borta. Åldersgränsen är 20 år.','Försäljningen är begränsad under fem buddhistiska helgdagar.'],['al']],
  ['Läkemedel',['Vissa receptbelagda läkemedel räknas som narkotika och kan kräva tillstånd. Kontrollera med Thailands ambassad i god tid. Ta med recept och originalförpackning.'],['ud']]]},
 {id:'halsa',n:'Hälsa',a:[
  ['Vaccinationer',['Vaccin mot hepatit A rekommenderas till resenärer över ett års ålder. Se också över grundskyddet mot difteri, stelkramp, polio och mässling.','Hepatit B, tyfoid, rabies och japansk encefalit kan bli aktuella vid längre resor eller landsbygd. Boka tid minst en månad före resan.'],['va']],
  ['Mygg',['Denguefeber finns i hela landet och myggorna sticker på dagen. Malaria förekommer främst nära skogiga gränsområden. Använd myggmedel och täckande kläder. Sök vård vid hög feber.'],['ud']],
  ['Djurbett',['Rabies finns. Klappa inte hundar, katter eller apor. Tvätta bett och rivsår i minst 15 minuter med tvål och vatten och sök vård samma dag, även om såret är litet.'],['ud']],
  ['Sjukvård och försäkring',['Privata sjukhus är bra men dyra och kräver ofta garanti från försäkringen före behandling. Hemförsäkringens reseskydd gäller vanligen i 45 dagar. Läs ditt villkor och ring försäkringsbolaget direkt om något händer.'],['ud']],
  ['Vatten, mat och sol',['Drick flaskvatten, inte kranvatten. Välj gatukök med många gäster där maten lagas på plats. Vätskeersättning, solskydd och tunna långärmade plagg ska med.'],[]],
  ['Luften i norr',['Norra Thailand har ofta mycket dålig luft från februari till april. Välj annan tid om du har känsliga luftvägar.'],['ud']]]},
 {id:'pengar',n:'Pengar och vardag',a:[
  ['Valuta och kort',['100 baht är ungefär 31 kronor (kurs 22 december 2026). Kontanter behövs på marknader, i taxi och på små öar. Hotell och varuhus tar kort.','Uttagsautomater tar en fast avgift på ett par hundra baht per uttag. Ta ut större belopp åt gången och välj att bli debiterad i baht.'],['fx']],
  ['Dricks och prutning',['Dricks är frivilligt. Avrunda eller lämna 20–50 baht. Pruta gärna på marknader med ett leende, men inte i butiker med prislapp eller på mat.'],[]],
  ['Tid och el',['Thailand ligger sex timmar före Sverige på vintern och fem på sommaren. Elnätet är 230 volt. Platta svenska stickproppar passar ofta, jordade kräver adapter.'],[]],
  ['Mobil och internet',['Köp e-sim före resan eller turist-sim på flygplatsen, du behöver visa passet. Grab och Bolt för taxi och Line för att skriva till hotell är de mest användbara apparna.'],[]],
  ['Powerbank på flyget',['Bara i handbagaget. Högst två stycken om vardera högst 100 Wh, cirka 20 000 mAh. Märkningen måste gå att läsa.'],['pb']]]},
 {id:'transport',n:'Ta sig runt',a:[
  ['Nattåg till Chiang Mai',['Tåg 9 går från Krung Thep Aphiwat i Bangkok 18.40 och är framme 7.15. Liggplats i andra klass kostar cirka 940–1 040 baht. Boka så tidigt som möjligt, biljetter släpps 90 dagar före.'],['tr'],0,'chiangmai'],
  ['Inrikesflyg',['Från Bangkok når du Phuket, Krabi, Samui och Chiang Mai på en till en och en halv timme. Kontrollera om du flyger från Suvarnabhumi eller Don Mueang.'],[],0,'air'],
  ['I Bangkok',['Skytrain (BTS) och tunnelbana (MRT) är snabbast. Flodbåtarna går till templen. I taxi ber du om taxametern, eller bokar i Grab med fast pris.'],[],0,'bangkok'],
  ['Båtar till öarna',['Boka med marginal och lägg aldrig sista båten samma dag som hemflyget. Turer ställs in vid hög sjö. Kräv flytväst på snabbåtar.'],[]]]},
 {id:'kultur',n:'Kultur och hyfs',a:[
  ['I tempel',['Täck axlar och knän och ta av skorna. Peka inte med fötterna mot Buddha. Kvinnor ska inte röra vid munkar eller räcka dem saker direkt.'],[]],
  ['Hälsa med wai',['Lägg handflatorna mot varandra och böj huvudet lätt. Besvara den som hälsar. Till barn och servicepersonal räcker ett leende och en nick.'],[]],
  ['Huvud och fötter',['Huvudet är kroppens högsta del och fötterna den lägsta. Rör inte någons huvud och lägg inte upp fötterna på stolar.'],[]],
  ['Behåll lugnet',['Att höja rösten får båda parter att tappa ansiktet. Ett lugnt leende löser mer än en diskussion.'],[]],
  ['Elefanter och andra djur',['Välj platser där du ser elefanter gå fritt. Avstå från ridning, shower och foton med tigrar eller kedjade apor.'],[]]]}
];
const NOD=[['Turistpolisen, talar engelska','1155'],['Ambulans','1669'],['Polis','191'],['Brandkår','199'],['Sveriges ambassad, Bangkok','+66 2 263 7200']];
const HELG=[
 ['2027-01-01','Nyårsdagen','Fullbokat och dyrt vid stränderna.'],
 ['2027-02-06','Kinesiska nyåret','Störst i Bangkoks Chinatown.','bangkok'],
 ['2027-02-21','Makha Bucha','Ljusprocessioner i templen. Begränsad alkoholförsäljning.'],
 ['2027-04-13','Songkran, till 15 april','Thailändskt nyår och landets största vattenkrig. Boka transport långt i förväg.','chiangmai'],
 ['2027-05-20','Visakha Bucha','Buddhas födelse, upplysning och död. Begränsad alkoholförsäljning.'],
 ['2027-07-18','Asalha Bucha','Följs av den buddhistiska fastans början.'],
 ['2027-07-28','Kungens födelsedag','Allmän helgdag.'],
 ['2027-11-13','Loy Krathong och Yi Peng','Flytande ljus och lyktor vid fullmåne i mitten av november. Exakt datum bekräftas lokalt.','chiangmai'],
 ['2027-12-05','Nationaldagen','Fars dag och kung Bhumibols födelsedag.']];
/* namn, thai, uttal, text, styrka 0-3, region, allergi */
const MAT=[
 ['Pad thai','ผัดไทย','patt tai','Wokade risnudlar med tamarind, ägg och jordnötter.',0,'c','jordnötter, ägg, ofta skaldjur'],
 ['Khao soi','ข้าวซอย','kao såj','Kokoscurry med äggnudlar och krispig topping.',1,'n','gluten, ägg'],
 ['Som tam','ส้มตำ','såmm tamm','Mortlad sallad på grön papaya, lime och chili.',3,'i','jordnötter, torkade räkor, fisksås'],
 ['Tom yam goong','ต้มยำกุ้ง','tåmm jamm gong','Syrlig, het räksoppa med citrongräs och galangal.',2,'c','skaldjur'],
 ['Gaeng massaman','แกงมัสมั่น','gäng massaman','Mild curry med potatis, jordnötter och varma kryddor.',1,'a','jordnötter'],
 ['Gaeng khiao wan','แกงเขียวหวาน','gäng kiao wan','Grön curry med kokosmjölk och thaibasilika.',2,'c','räkpasta, fisksås'],
 ['Pad krapao','ผัดกะเพรา','patt grappao','Wokat kött med helig basilika och stekt ägg. Vardagsfavoriten.',2,'c','ägg, ostronsås'],
 ['Laab','ลาบ','lapp','Ljummen köttfärssallad med mynta och rostat ris.',2,'i','fisksås'],
 ['Gai yang och khao niao','ไก่ย่าง ข้าวเหนียว','gai jang, kao niao','Grillad kyckling med klibbigt ris som äts med händerna.',0,'i','fisksås'],
 ['Khao man gai','ข้าวมันไก่','kao man gai','Pocherad kyckling på buljongris. Snällt mot barnmagar.',0,'c','soja'],
 ['Sai ua','ไส้อั่ว','sai ua','Grillad korv med citrongräs och limeblad.',1,'n',''],
 ['Khao niao mamuang','ข้าวเหนียวมะม่วง','kao niao mammuang','Mango med sött klibbris. Bäst mars till maj.',0,'c','']];
const FRAS=[
 ['Grunder','Hej','สวัสดี','sawattdii'],['Grunder','Tack','ขอบคุณ','kåppkun'],['Grunder','Ja','ใช่','tjai'],['Grunder','Nej','ไม่ใช่','mai tjai'],['Grunder','Förlåt, ursäkta','ขอโทษ','kåå tååt'],['Grunder','Det gör inget','ไม่เป็นไร','mai pen rai'],['Grunder','Jag förstår inte','ไม่เข้าใจ','mai kao djai'],['Grunder','Talar du engelska?','พูดภาษาอังกฤษได้ไหม','poot passaa anggrit dai mai'],
 ['Mat','Inte starkt','ไม่เผ็ด','mai pett'],['Mat','Lite starkt','เผ็ดนิดหน่อย','pett nitt nåj'],['Mat','Jättegott','อร่อยมาก','arråj maak'],['Mat','Notan, tack','เช็คบิล','tjeck bin'],['Mat','Dricksvatten','น้ำเปล่า','naam plao'],['Mat','Jag är vegetarian','ฉันกินมังสวิรัติ','tjan gin mangsawirat'],['Mat','Jag äter veganskt','ฉันกินเจ','tjan gin djee'],
 ['Allergi','Jag är allergisk mot jordnötter','ฉันแพ้ถั่วลิสง','tjan pää tua lisång'],['Allergi','Jag är allergisk mot skaldjur','ฉันแพ้กุ้ง ปู และหอย','tjan pää gong, poo, läh håj'],['Allergi','Jag är allergisk mot ägg','ฉันแพ้ไข่','tjan pää kai'],['Allergi','Jag är allergisk mot mjölk','ฉันแพ้นมวัว','tjan pää nom woa'],
 ['Resa','Var ligger toaletten?','ห้องน้ำอยู่ที่ไหน','hångnaam joo tii nai'],['Resa','Kör till flygplatsen','ไปสนามบิน','pai sanaambin'],['Resa','Slå på taxametern, tack','ช่วยเปิดมิเตอร์ด้วย','tjoaj pött mitöö doaj'],['Resa','Stanna här','จอดตรงนี้','djååt trång nii'],['Resa','Sväng vänster','เลี้ยวซ้าย','liao saaj'],['Resa','Sväng höger','เลี้ยวขวา','liao kwaa'],['Resa','Jag vill åka hit','ฉันอยากไปที่นี่','tjan jaak pai tii nii'],
 ['Handla','Hur mycket kostar det?','ราคาเท่าไหร่','rakaa taorai'],['Handla','Kan du sänka priset?','ลดได้ไหม','låt dai mai'],['Handla','För dyrt','แพงไป','päng pai'],['Handla','Ingen påse, tack','ไม่เอาถุง','mai ao tong'],
 ['Nödläge','Hjälp!','ช่วยด้วย','tjoaj doaj'],['Nödläge','Ring en ambulans','ช่วยเรียกรถพยาบาล','tjoaj riak råt pajabaan'],['Nödläge','Jag behöver en läkare','ฉันต้องการหมอ','tjan tånggaan måå'],['Nödläge','Var ligger sjukhuset?','โรงพยาบาลอยู่ที่ไหน','rångpajabaan joo tii nai'],['Nödläge','Jag har tappat passet','ฉันทำหนังสือเดินทางหาย','tjan tam nangsöö döntaang haaj'],['Nödläge','Jag har blivit biten av en hund','ฉันโดนหมากัด','tjan doon maa gatt'],
 ['Siffror','1, 2, 3','หนึ่ง สอง สาม','nöng, sång, saam'],['Siffror','4, 5, 6','สี่ ห้า หก','sii, haa, håk'],['Siffror','7, 8, 9, 10','เจ็ด แปด เก้า สิบ','djett, pätt, gao, sipp'],['Siffror','100, 1 000','หนึ่งร้อย หนึ่งพัน','nöng råj, nöng pan']];
const RUTT=[
 ['Klassikern','14 dagar',[['bangkok',3],['chiangmai',4],['krabi',4],['phiphi',2],['phuket',1]]],
 ['Öluff i viken','14 dagar',[['bangkok',2],['samui',4],['phangan',4],['kohtao',4]]],
 ['Norr och kultur','13 dagar',[['bangkok',2],['ayutthaya',1],['sukhothai',2],['chiangmai',4],['pai',2],['chiangrai',2]]],
 ['Barnfamiljen','16 dagar',[['khaolak',6],['khaosok',2],['lanta',8]]],
 ['Tysta öar i öster','14 dagar',[['bangkok',2],['kohchang',5],['kohmak',3],['kohkood',4]]]];
const CHECK=[
 ['Två månader före',['Kontrollera att passet gäller minst sex månader efter inresan','Boka vaccinationstid','Läs villkoren i reseförsäkringen','Skaffa internationellt körkort om du ska köra','Kontrollera regler för dina läkemedel']],
 ['Två veckor före',['Boka nattåg och färjor','Ladda ner Grab, Line och kartor offline','Ordna e-sim','Läs UD:s aktuella reseinformation','Ladda ner UD Resklar']],
 ['Tre dagar före',['Fyll i TDAC på tdac.immigration.go.th','Spara QR-koden och första hotellets adress','Skicka kopia på pass och försäkring till någon hemma']],
 ['Packa',['Myggmedel och solskydd','Vätskeersättning och liten sjukvårdslåda','Tunna plagg som täcker axlar och knän','Reseadapter och powerbank i handbagaget','Lämna e-cigaretten hemma']]];
const FOTO=[['phangnga','Khao Phing Kan','Diego Delso','CC BY-SA 3.0','Isla_Tapu,_Phuket,_Tailandia,_2013-08-20,_DD_36.JPG'],['mayabay','Maya Bay','Diego Delso','CC BY-SA 3.0','Playa_Maya,_Ko_Phi_Phi,_Tailandia,_2013-08-19,_DD_13.JPG'],['watarun','Wat Arun','Diego Delso','CC BY-SA 3.0','Templo_Wat_Arun,_Bangkok,_Tailandia,_2013-08-22,_DD_37.jpg'],['palats','Grand Palace','Diego Delso','CC BY-SA 3.0','Gran_Palacio,_Bangkok,_Tailandia,_2013-08-22,_DD_20.jpg'],['ayutthaya','Wat Phra Si Sanphet','Diego Delso','CC BY-SA 3.0','Templo_Phra_Si_Sanphet,_Ayutthaya,_Tailandia,_2013-08-23,_DD_17.jpg'],['marknad','Flytande marknad i Ayutthaya','Diego Delso','CC BY-SA 3.0','Mercado_flotante,_Ayutthaya,_Tailandia,_2013-08-23,_DD_05.jpg'],['vitatemplet','Vita templet','Hans-Jürgen Neubert','CC BY 4.0','White_Temple_XXI.jpg'],['khaosok','Cheow Lan-sjön','Vyacheslav Argenberg','CC BY 4.0','Karst_landscape_of_Cheow_Lan_Lake,_Thailand.jpg'],['norr','Huai Nam Dang','Vyacheslav Argenberg','CC BY 4.0','Huai_Nam_Dang_National_Park,_Thailand.jpg'],['kohmak','Koh Mak','Vyacheslav Argenberg','CC BY 4.0','Koh_Mak_(island),_Thailand,_Palms_on_the_beach.jpg'],['kohkood','Koh Kood','Vyacheslav Argenberg','CC BY 4.0','Koh_Kut,_Thailand,_Bang_Bao_Pier,_Twilight.jpg'],['angthong','Ang Thong','Vyacheslav Argenberg','CC BY 4.0','Mu_Ko_Ang_Thong,_Island_in_the_sea,_Thailand.jpg'],['samui','Lipa Noi, Koh Samui','Manfred Werner','CC BY-SA 3.0','Koh_Samui_Lipa_Noi2.jpg'],['sukhothai','Wat Si Chum','Khunkay','CC BY-SA 4.0','Wat_srichum_03.jpg'],['isan','Prasat Sikhoraphum','JJ Harrison','CC BY 3.0','Prasat_Sikhoraphum_-_Sikhoraphum_edit1.jpg'],['railay','Phra Nang','kallerna','CC BY-SA 3.0','Phra_Nang_beach_panorama_edit.jpg'],['bangkok','Bangkok','Benh Lieu Song','CC BY-SA 3.0','Bangkok_Night_Wikimedia_Commons.jpg']];
