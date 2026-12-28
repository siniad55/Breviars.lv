var officium_test = { // "UZMANĪBU! Teksts tulkots ar mašīntulku ChatGPT." + svētdienās un svinībās Te Deum </p><p class='paragr'>
/* Struktūra </p><p class='paragr'> <span class='Lieldienas'>, alleluja</span>
			23:{
				"himna": ,
				"ant1": "",
				"ps1": "psalms2",
				"ant2": "",
				"ps2": "psalms19",
				"ant3": "",
				"ps3": "psalms45",
				"atb1": "",
				"atb2": "",
				1:{
					"lasijumstitle": "",
					"lasijumaRef": "",
					"lasijumsNos": "",
					"lasijumstext": "<p class='paragr'></p>",
					"atbildesReference":"",
					"vers1": "",
					"resp": "",
					"vers2": ""
				},
				2:{
					"lasijumstitle": "",
					"lasijumaRef": "" + ai(),
					"lasijumsNos": "",
					"lasijumstext": "<p class='paragr'></p>",
					"atbildesReference":"",
					"vers1": "",
					"resp": "",
					"vers2": ""
				}
			}
*/
}
// lasījumi
{//Adventa himnas
var officiumHimnaAdvents = '<p class="psalms1">Vārds, atnācis no debesīm,<br>no Tēva Gaisma sūtītā,<br>kas īstā laikā piedzimi,<br>lai glābtu slimo pasauli:</p><p class="psalms2">Nāc mūsu sirdis apgaismo,<br>ar mīlestību piepildi,<br>lai labā vēsts, kas dzirdēta,<br>liek tumsai beidzot atkāpties.</p><p class="psalms1">Kad nāksi tiesāt pasauli<br>un mūsu sirdis izvētīt,<br>par ļauniem darbiem atmaksāt<br>un balvu pasniegt taisnajiem,</p><p class="psalms2">Jel negantības piedod mums,<br>ko darījām mēs, grēcīgie,<br>un svētlaimīgo kopībā<br>uz mūžiem pieņem debesīs.</p><p class="psalms1">Tev, Kristu, Ķēniņ svētākais,<br>un Tēvam vienmēr gods lai skan<br>ar Svēto Garu, Aizstāvi,<br>uz visiem laikiem mūžīgi. Āmen.</p>';

var officiumHimnaAdvents16 = '<p class="psalms1">Nāc visu ļaužu Pestītāj,<br>kas liki dzemdēt Jaunavai,<br>lai redz to visa pasaule,<br>kā dzimt ir cienīgs tikai Dievs.</p><p class="psalms2">Bez vīra ieņem Jaunava –<br>tas Dieva Svētā Gara darbs:<br>par Miesu Dieva Vārds nu kļūst<br>un klēpī uzplaukst pumpurs svēts.</p><p class="psalms1">Tā saglabājot šķīstību,<br>nes Bērnu miesās Marija,<br>un tikumības karogs plīv<br>pār Templi, kurā mājo Dievs.</p><p class="psalms2">Lai nāk no savas gultas Viņš,<br>no karaliskā mājokļa<br>un savu dzīves ceļu sāk<br>kā patiess Cilvēks, patiess Dievs.</p><p class="psalms1">Ar Tēvu būdams līdzvērtīgs,<br>Viņš cilvēcībā ietērpās,<br>lai mūsu miesai vājajai<br>nu dotu spēku mūžīgo.</p><p class="psalms2">Jau atmirdz Tava silīte<br>un naktī jauna gaisma aust,<br>ko tumsa nespēj iznīdēt<br>tiem, kas deg dzīvā ticībā.</p><p class="psalms1">Tev, Kristu, Ķēniņ svētākais,<br>un Tēvam vienmēr gods lai skan<br>ar Svēto Garu, Aizstāvi,<br>uz visiem laikiem mūžīgi. Āmen.</p>';
}

officium.advents = {
	"psalmodijs":{
		1:{//1/4 nedēļa
			0:{ // svētdiena
				...officium.psalmodijs[1][0],
				"ant1": "Lūk, nāks Visaugstais Karalis ar lielu spēku glābt tautas, alleluja.",
				"ant2": "Priecājies un līksmojies, Jeruzalemes meita: lūk, tavs Karalis nāk pie tevis. Nebīsties, Siona, jo drīz nāks tava pestīšana.",
				"ant3": "Šķīstīsim savas sirdis Visaugstā Karaļa atnākšanai, lai mēs cienīgi varētu iziet Viņam pretim – jo, lūk, Viņš nāks un nekavēsies.",
				"atb1": "Paceliet savas galvas un skatieties.",
				"atb2": "Jo jūsu pestīšana tuvojas."
			},
			1:{ // pirmdiena
				...officium.psalmodijs[1][1],
				"atb1": "Savu žēlsirdību mums rādi, Kungs.",
				"atb2": "Un dāvā mums savu pestīšanu!"
			},
			2:{ // otrdiena
				...officium.psalmodijs[1][2],
				"atb1": "Saucēja balss tuksnesī: “Gatavojiet Kunga ceļu!”",
				"atb2": "Taisnas dariet mūsu Dieva takas!"
			},
			3:{ // trešdiena
				...officium.psalmodijs[1][3],
				"atb1": "Kungs, mūsu Dievs, atgriez mūs.",
				"atb2": "Un rādi laipnu savu vaigu, un mēs tiksim izglābti."
			},
			4:{ // ceturtdiena
				...officium.psalmodijs[1][4],
				"atb1": "Tautas, klausieties Kunga vārdu!",
				"atb2": "Un pasludiniet to līdz zemes robežām."
			},
			5:{ // piekdiena
				...officium.psalmodijs[1][5],
				"atb1": "Kungs, lai nāk pār mani Tava žēlsirdība.",
				"atb2": "Tava pestīšana saskaņā ar Tavu solījumu."
			},
			6:{ // setdiena nav kopīgi kā parastā laikā
				"ant1": "Dziediet Kungam, pieminiet Viņa brīnumdarbus.",
				"ant2": "Kungs neatstāja taisnīgo, kurš tika pārdots, bet izglāba viņu no grēciniekiem.",
				"ant3": "Kungs pieminēja savu svēto solījumu, un izveda savu tautu gavilēs.",
				"ps1": "psalms105I",
				"ps2": "psalms105II",
				"ps3": "psalms105III",
				"atb1": "Kungs Jēkabam pasludina savu vārdu.",
				"atb2": "Izraēlim – savus likumus un lēmumus."
			}
		},
		2:{//2/4nedēļa
			0:{ // svētdiena
				...officium.psalmodijs[2][0],
				"ant1": "Lūk, nāks Visaugstais Karalis ar lielu spēku glābt tautas, alleluja.",
				"ant2": "Priecājies un līksmojies, Jeruzalemes meita: lūk, tavs Karalis nāk pie tevis. Nebīsties, Siona, jo drīz nāks tava pestīšana.",
				"ant3": "Šķīstīsim savas sirdis Visaugstā Karaļa atnākšanai, lai mēs cienīgi varētu iziet Viņam pretim –  jo, lūk, Viņš nāks un nekavēsies.",
				"atb1": "Paceliet savas galvas un skatieties.",
				"atb2": "Jo jūsu pestīšana tuvojas."
			},
			1:{ // pirmdiena
				...officium.psalmodijs[2][1],
				"atb1": "Savu žēlsirdību mums rādi, Kungs.",
				"atb2": "Un dāvā mums savu pestīšanu!"
			},
			2:{ // otrdiena
				...officium.psalmodijs[2][2],
				"atb1": "Saucēja balss tuksnesī: “Gatavojiet Kunga ceļu!”",
				"atb2": "Dariet taisnas mūsu Dieva takas."
			},
			3:{ // trešdiena
				...officium.psalmodijs[2][3],
				"atb1": "Kungs, mūsu Dievs, atgriez mūs.",
				"atb2": "Un rādi laipnu savu vaigu, un mēs tiksim izglābti."
			},
			4:{ // ceturtdiena
				...officium.psalmodijs[2][4],
				"atb1": "Tautas, klausieties Kunga vārdu!",
				"atb2": "Un pasludiniet to līdz zemes robežām."
			},
			5:{ // piekdiena
				...officium.psalmodijs[2][5],
				"atb1": "Kungs, lai nāk pār mani Tava žēlsirdība.",
				"atb2": "Tava pestīšana saskaņā ar Tavu solījumu."
			},
			6:{ // setdiena
				...officium.psalmodijs[2][6],
				"ant1": "Kungs, atceries mūs, apmeklē mūs ar savu glābiņu.",
				"ant2": "Sargieties, ka neaizmirstat Kunga, sava Dieva, derību.",
				"ant3": "Atpestī mūs, Kungs, un pulcini mūs kopā no tautām.",
				"ps1": "psalms106I",
				"ps2": "psalms106II",
				"ps3": "psalms106III",
				"atb1": "Kungs Jēkabam pasludina savu vārdu.",
				"atb2": "Izraēlim – savus likumus un lēmumus."
			}
		},
		3:{//3/4nedēļa
			0:{ // svētdiena
				...officium.psalmodijs[3][0],
				"ant1": "Lūk, nāks Visaugstais Karalis ar lielu spēku glābt tautas, alleluja.",
				"ant2": "Priecājies un līksmojies, Jeruzalemes meita: lūk, tavs Karalis nāk pie tevis. Nebīsties, Siona, jo drīz nāks tava pestīšana.",
				"ant3": "Šķīstīsim savas sirdis Visaugstā Karaļa atnākšanai, lai mēs cienīgi varētu iziet Viņam pretim –  jo, lūk, Viņš nāks un nekavēsies.",
				"atb1": "Paceliet savas galvas un skatieties.",
				"atb2": "Jo jūsu pestīšana tuvojas."
			},
			1:{ // pirmdiena
				...officium.psalmodijs[3][1],
				"atb1": "Savu žēlsirdību mums rādi, Kungs.",
				"atb2": "Un dāvā mums savu pestīšanu!"
			},
			2:{ // otrdiena
				...officium.psalmodijs[3][2],
				"atb1": "Saucēja balss tuksnesī: “Gatavojiet Kunga ceļu!”",
				"atb2": "Dariet taisnas mūsu Dieva takas."
			},
			3:{ // trešdiena
				...officium.psalmodijs[3][3],
				"atb1": "Kungs, mūsu Dievs, atgriez mūs.",
				"atb2": "Un rādi laipnu savu vaigu, un mēs tiksim izglābti."
			},
			4:{ // ceturtdiena
				...officium.psalmodijs[3][4],
				"atb1": "Tautas, klausieties Kunga vārdu!",
				"atb2": "Un pasludiniet to līdz zemes robežām."
			},
			5:{ // piekdiena
				...officium.psalmodijs[3][5],
				"atb1": "Kungs, lai nāk pār mani Tava žēlsirdība.",
				"atb2": "Tava pestīšana saskaņā ar Tavu solījumu."
			},
			6:{ // setdiena
				"ant1": "Lai viņi pateicas Kungam par Viņa žēlsirdību un Viņa brīnumdarbiem cilvēku bērnu labā!",
				"ps1": "psalms107I",
				"ant2": "Viņi redzēja Kunga darbus un Viņa brīnumus.",	
				"ps2": "psalms107II",
				"ant3": "To redzēs taisnīgie un priecāsies, un sapratīs Kunga žēlsirdības darbus.",
				"ps3": "psalms107III",
				"atb1": "Kungs, Tava žēlsirdība sniedzas līdz pat debesīm.",
				"atb2": "Un līdz pat mākoņiem – Tava patiesība."
			}
		},
		4:{//4/4nedēļa
			0:{ // svētdiena
				...officium.psalmodijs[4][0],
				"ant1": "Lūk, nāks Visaugstais Karalis ar lielu spēku glābt tautas, alleluja.",
				"ant2": "Priecājies un līksmojies, Jeruzalemes meita: lūk, tavs Karalis nāk pie tevis. Nebīsties, Siona, jo drīz nāks tava pestīšana.",
				"ant3": "Šķīstīsim savas sirdis Visaugstā Karaļa atnākšanai, lai mēs cienīgi varētu iziet Viņam pretim –  jo, lūk, Viņš nāks un nekavēsies.",
				"atb1": "Saucēja balss tuksnesī: “Gatavojiet Kunga ceļu!”",
				"atb2": "Dariet taisnas mūsu Dieva takas!"
			},
			1:{ // pirmdiena
				...officium.psalmodijs[4][1],
				"atb1": "Cik saldi manām aukslējām ir Tavi vārdi, Kungs.",
				"atb2": "Vairāk nekā medus manai mutei."
			},
			2:{ // otrdiena
				"ant1": "Kungs, mans sauciens lai nonāk pie Tevis; neapslēp no manis savu vaigu.",
				"ps1": "psalms102I",
				"ant2": "Ņem vērā, Kungs, trūcīgo ļaužu lūgšanu.",	
				"ps2": "psalms102II",
				"ant3": "Tu, Kungs, izveidoji zemi, un debesis ir Tavu roku darbs.",
				"ps3": "psalms102III",
				"atb1": "Ņemiet vērā, mani ļaudis, manu mācību.",
				"atb2": "Pievērsiet savas ausis manas mutes vārdiem."
			},
			3:{ // trešdiena
				"ant1": "Teic, mana dvēsele, Kungu un neaizmirsti visu to, ko Viņš tev ir devis!",
				"ps1": "psalms103I",
				"ant2": "Kā tēvs žēlo savus bērnus, tā apžēlojas Kungs par tiem, kas Viņu bijā.",	
				"ps2": "psalms103II",
				"ant3": "Teiciet Kungu, visi Viņa darbi!",
				"ps3": "psalms103III",
				"atb1": "Ļauj man, Kungs, izprast Tavu baušļu ceļu.",
				"atb2": "Un es apcerēšu Tavus brīnumdarbus."
			},
			4:{ // ceturtdiena
				"ant1": "Ne jau viņu delms tos izglāba, bet Tava labā roka un Tava vaiga gaisma.",
				"ps1": "psalms44I",
				"ant2": "Kungs nenovērsīs savu vaigu no tevis, ja tu atgriezīsies pie Viņa.",	
				"ps2": "psalms44II",
				"ant3": "Celies, Kungs, un neatmet mūs uz visiem laikiem!",
				"ps3": "psalms44III",
				"atb1": "Tavam vaigam, Kungs, liec atmirdzēt pār savu kalpu.",
				"atb2": "Un māci man Tavus noteikumus."
			},
			5:{ // piekdiena savs
				"ant1": "Mans Dievs, nenicini manu lūgumu, es esmu satraukts no grēcinieka spaidiem.",
				"ps1": "psalms55Ia", //atšķiras psalma sadalījums no 2.ned. 3dienas dienas vidus!
				"ant2": "Kungs mūs atbrīvos no ienaidnieka un laupītāja rokas.",	
				"ps2": "psalms55IIa", //atšķiras psalma sadalījums no 2.ned. 3dienas dienas vidus!
				"ant3": "Uztici savas rūpes Kungam, un Viņš tevi atbalstīs.",
				"ps3": "psalms55IIIa", //atšķiras psalma sadalījums no 2.ned. 3dienas dienas vidus!
				"atb1": "Mans dēls, pievērs uzmanību manai gudrībai.",
				"atb2": "Un pieliec savu ausi manai apdomībai."
			},
			6:{ // setdiena savs
				"ant1": "Kungs sasauca debesis un zemi, lai tiesātu savu tautu.",
				"ps1": "psalms50I",
				"ant2": "Piesauc mani bēdu dienā, un Es izglābšu tevi.",	
				"ps2": "psalms50II",
				"ant3": "Mani pagodinās slavas upuris.",
				"ps3": "psalms50III",
				"atb1": "Mēs nebeidzam lūgties par jums un prasīt Dievu.",
				"atb2": "Lai jūs nonāktu līdz pilnīgai Viņa gribas pazīšanai."
			}
		}
	},
	1: {
		0:{
			1:{
					"lasijumstitle": "Pravieša Isaja grāmatas sākums",
					"lasijumaRef": "1, 1-18",
					"lasijumsNos": "Rājiens tautai",
					"lasijumstext": "<p class='paragr'>Jesajas, Āmoca dēla, redzējums, ko viņš redzēja par Jūdu un Jeruzālemi Jūdas ķēniņu Uzijāhu, Jotāma, Āhāza un Hizkijas dienās.</p><p class='paragr'>Klausieties, debesis, un sadzirdi, zeme, jo Kungs runā! Par dēliem es gādāju, audzināju, bet tie man darīja ļaunu! Vērsis zina savu saimnieku un ēzelis, kur saimnieka sile, – bet Israēls nezina un mana tauta nejēdz!</p><p class='paragr'>Vai! grēcīgā tauta, ļaudis, kam smaga vaina, ļaundaru sēkla, izvirtušo dēli – Kungu tie atmetuši, Israēla Svēto nievājuši, muguru uzgriezuši!</p><p class='paragr'>Kādēļ gribat, ka jūs vēl sit? Kādēļ vēl pretojaties? Ik galva ir slima, ik sirds sasirgusi!</p><p class='paragr'>No kāju pēdām līdz galvai nav veselas vietas! Brūces un rētas, sasitumi un pušumi, neizspiesti un nepārsieti, ar eļļu nemiekšķēti!</p><p class='paragr'>Jūsu zeme izdeldēta, jūsu pilsētas ugunī nodedzinātas, zemes augļus jums acu priekšā apēd sveši – zeme izdeldēta un svešinieku nopostīta!</p><p class='paragr'>Pamesta Sionas meita kā būda vīnadārzā, kā patvertne gurķu laukā, kā aplenkta pilsēta!</p><p class='paragr'>Ja Pulku Kungs nebūtu ļāvis izbēgt kaut dažiem no mums, mēs būtu kā Sodoma, Gomorai līdzīgi!</p><p class='paragr'>Klausieties Kunga vārdus, Sodomas varenie! Sadzirdiet mūsu Dieva bauslību, Gomoras ļaudis!</p><p class='paragr'>“Kam man jūsu daudzie upuri,” saka Kungs, “man līdz sātam jūsu sadedzināmo upuru auni un nobaroto lopu treknums! Vēršu, jēru un āžu asinis es nekāroju!</p><p class='paragr'>Kad jūs nākat rādīties man – kas no jums to prasa, ka manu pagalmu mīdāt?!</p><p class='paragr'>Nenesiet vairs nevērtas dāvanas, man riebj jūsu kvēpināmais! Jaunu mēnesi, sabatu un sapulces es nevaru ciest – tās ir krāšņas un grēcīgas! Jūsu mēnešu sākumus un svētkus nīst mana dvēsele, man tie kļuvuši par nastu, esmu paguris nest!</p><p class='paragr'>Kad pletīsiet rokas, es savas acis no jums paslēpšu, pat ja bez mitas lūgsieties, es neklausīšos! Jūsu rokas asiņu pilnas – mazgājieties, šķīstieties, aizvāciet savus ļaunos darbus no manām acīm, beidziet darīt ļaunu, mācieties darīt labu, dzenieties pēc taisnības, lai apspiestais laimīgs, taisnīgi tiesājiet bāreni, aizstāviet atraitni!</p><p class='paragr'>Nu nāciet un norēķināsimies, saka Kungs, ja jūsu grēki būtu kā purpurs, tie būs balti kā sniegs, ja tie būtu karmīnsārti, tie balos kā vilna.</p>",
					"atbildesReference":"Is 1, 16.18.17",
					"vers1": "Mazgājieties, esiet tīri! Aizvāciet prom no manām acīm savu darbu ļaunumu.",
					"resp": "Kaut arī jūsu grēki būtu kā karmīns, tie kļūs balti kā sniegs.",
					"vers2": "Beidziet nekrietni rīkoties, mācieties darīt labu, meklējiet taisnību."
				},
			2:{
				"lasijumstitle": "No svētā Kirila no Jeruzalemes, bīskapa, katehēzēm",
				"lasijumaRef": "(Cat. 15, 1-3: PG 33, 870-874)" + ai('no latīņu val.'),
				"lasijumsNos": "Par Jēzus Kristus divām atnākšanām",
				"lasijumstext": "<p class='paragr'>Mēs pasludinām Kristus atnākšanu, ne tikai pirmo, bet arī otro, kas ir daudz krāšņāka par pirmo. Jo pirmā atklāja Viņa pacietību, bet otrajā Viņš nesīs dievišķās valstības diadēmu.</p><p class='paragr'>Jo mūsu Kungā Jēzū Kristū gandrīz viss ir divkāršs. Divas piedzimšanas: viena no Dieva pirms visiem mūžiem, otra no Jaunavas laiku piepildījumā; divas nonākšanas: viena nemanāma, kā lietus uz vilnas, otra redzama, kas vēl ir gaidāma.</p><p class='paragr'>Pirmajā atnākšanā Viņš bija autos ietīts un guldīts silē; otrajā Viņš ietērpsies gaismā kā drānās. Pirmajā Viņš pacieta krustu, nicinādams kaunu; otrajā Viņš atnāks godībā, eņģeļu karapulka ieskauts.</p><p class='paragr'>Tāpēc mēs neapmierināmies tikai ar pirmo atnākšanu, bet gaidām arī otro. Un, kā pirmajā atnākšanā sacījām: „Slavēts, kas nāk Kunga vārdā,” tā to pašu sacīsim arī otrajā, lai kopā ar eņģeļiem, sagaidot un pielūdzot Kungu, sauktu: „Slavēts, kas nāk Kunga vārdā!”</p><p class='paragr'>Pestītājs atnāks nevis tādēļ, lai atkal tiktu tiesāts, bet lai tiesātu tos, kuri Viņu nodeva tiesai. Viņš, kurš agrāk, tiesāts būdams, klusēja, atgādinās ļaundariem, kas uzdrošinājās pret Viņu pastrādāt briesmu darbus, piesizdami Viņu krustā, un sacīs: „To tu darīji, bet es klusēju.”</p><p class='paragr'>Toreiz Viņš saskaņā ar žēlsirdīgo pestīšanas nodomu atnāca, lai mācītu cilvēkus ar lēnprātīgu pārliecināšanu, bet tad viņiem, gribot vai negribot, būs jāpakļaujas Viņa valdīšanai.</p><p class='paragr'>Par abām šīm atnākšanām runā pravietis Malahijs: „Un pēkšņi savā templī atnāks Kungs, kuru jūs meklējat.” Lūk, pirmā atnākšana.</p><p class='paragr'>Savukārt par otro viņš saka: „Un Derības eņģelis, kuru jūs meklējat. Lūk, atnāks visvarenais Kungs. Bet kas izturēs Viņa atnākšanas dienu un kas pastāvēs, kad Viņš parādīsies? Jo Viņš nāk kā kausētāja uguns un kā veļas mazgātāju sārms; Viņš sēdēs, kausēdams un šķīstīdams.”</p><p class='paragr'>Arī Pāvils, rakstīdams Titam, norāda uz abām šīm atnākšanām ar šādiem vārdiem: „Dieva pestījošā žēlastība ir parādījusies visiem cilvēkiem, mācīdama mūs atteikties no bezdievības un pasaulīgām kārībām, lai mēs šajā pasaulē dzīvotu atturīgi, dievbijīgi un taisnīgi, gaidīdami svētlaimīgo cerību un mūsu lielā Dieva un Pestītāja Jēzus Kristus godības atklāšanos.” Vai redzi, kā viņš runā par pirmo atnākšanu, par kuru pateicas, un par otro, kuru mēs gaidām?</p><p class='paragr'>Tāpēc mums ir nodota šāda ticības apliecība, lai mēs ticētu Tam, kurš „uzkāpa debesīs, sēž pie Tēva labās rokas un atkal godībā atnāks tiesāt dzīvos un mirušos, un Viņa valdīšanai nebūs gala.”</p><p class='paragr'>Tātad mūsu Kungs Jēzus Kristus atnāks no debesīm. Viņš atnāks godībā šīs pasaules beigās, pēdējā dienā. Jo šī pasaule sasniegs savu noslēgumu, un radītā pasaule tiks atjaunota.</p>",
				"atbildesReference":"sal. Ps 49, 3; 80, 2; 24, 7.9",
				"responsorijs": "<p>\
					<span class='redbold'>℣. </span>Raugoties no tālienes, lūk, es redzu nākam Dieva spēku un mākoni, kas apklāj visu zemi.<br>\
					<span class='redbold'>℟. </span>Ejiet Viņam pretī un sakiet: „Saki mums, vai Tu esi Tas, kas valdīs pār Izraēļa tautu?”<br>\
					<span class='redbold'>℣. </span>Visi zemes iedzīvotāji un cilvēku bērni, gan bagātais, gan nabags.<br>\
					<span class='redbold'>℟. </span>Ejiet Viņam pretī un sakiet:<br>\
					<span class='redbold'>℣. </span>Tu, kas valdi pār Izraēli, uzlūko mūs, Tu, kas vadi Jāzepu kā avi,<br>\
					<span class='redbold'>℟. </span>Saki mums, vai Tu esi Tas?<br>\
					<span class='redbold'>℣. </span>Paceliet savus vārtus, jūs, valdnieki, un topiet augstākas, jūs, mūžsenās durvis, lai ieiet var godības Ķēniņš.<br>\
					<span class='redbold'>℟. </span>Kas valdīs pār Izraēļa tautu.<br>\
					<span class='redbold'>℣. </span>Raugoties no tālienes, lūk, es redzu nākam Dieva spēku un mākoni, kas apklāj visu zemi.<br>\
					<span class='redbold'>℟. </span>Ejiet Viņam pretī un sakiet: „Saki mums, vai Tu esi Tas, kas valdīs pār Izraēļa tautu?”</p>"
			}
		},
		1:{
			1:{
					"lasijumstitle": "No pravieša Isaja grāmatas",
					"lasijumaRef": "1, 21-27; 2, 1-5",
					"lasijumsNos": "Sionas tiesa un glābšana. Tautu sapulcināšana",
					"lasijumstext": "<p class='paragr'>Kā gan par netikli kļuvusi uzticīgā pilsēta, taisnības pilnā?! Tur nakšņoja taisnība, bet tagad – slepkavas! Tavs sudrabs kļuvis par sārņiem, tavs vīns ar ūdeni jaukts! Tavi augstmaņi ir dumpinieki un biedri zagļiem! Visi kukuļus mīl un dāvanām pakaļ skrien! Bāreni taisnīgi netiesā un atraitni nepārstāv strīdā!</p><p class='paragr'>Tādēļ Kungs, Pulku Kungs, Israēla Varenais, saka: “Ai! Es atgūšos no saviem naidniekiem, es atriebšos saviem naidniekiem! Es vērsīšu savu roku pret tevi, es tavus sārņus krāsnī pārkausēšu, nošķiršu nost visu svinu, es došu tev tādus tiesnešus kā iepriekš un padomdevējus kā sākumā, tad tevi sauks par taisnības pilsētu un uzticamo pilsētu!” Siona ar tiesu tiks izpirkta, un tie, kas atgriezīsies, – ar taisnību!</p><p class='paragr'>Šis ir Jesajas, Āmoca dēla, redzējums par Jūdu un Jeruzālemi.</p><p class='paragr'>Tā notiks nākamajās dienās – pār kalnu virsotnēm Kunga nama kalns sliesies, tas pacelsies pār augstienēm, un tecēs pie tā visas tautas, daudzas tautas nāks un teiks: “Iesim, kāpsim Kunga kalnā, uz Jēkaba Dieva namu, lai viņš mums māca savus ceļus, un mēs iesim viņa takās!” – jo no Sionas nāks bauslība un Kunga vārds no Jeruzālemes!</p><p class='paragr'>Viņš tiesās ļaudis, spriedīs par daudzām tautām, tad tie pārkals savus zobenus arklos un savus šķēpus ecēšās – tauta pret tautu vairs zobenu necels un karot vairs nemācīsies. Jēkaba nams! Nāc, iesim Kunga gaismā!</p>",
					"atbildesReference":"Mih 4, 2; Jņ 4, 25",
					"vers1": "Nāciet, kāpsim Kunga kalnā un Jēkaba Dieva namā!",
					"resp": "Viņš mums mācīs savus ceļus, un mēs staigāsim Viņa takās.",
					"vers2": "Nāks Mesija, kuru sauc par Kristu; kad Viņš nāks, Viņš mums visu pasludinās."
				},
			2:{
				"lasijumstitle": "No svētā bīskapa Kārļa Boromeja pastorālajām vēstulēm",
				"lasijumaRef": "(Acta Ecclesiæ Mediolanensis, t. 2, Lugduni, 1683, 916-917)" + ai(),
				"lasijumsNos": "Par Adventa laiku",
				"lasijumstext": "<p class='paragr'>Lūk, vismīļie, tik ļoti godinātais un svinīgais laiks, kā saka Svētais Gars, labvēlīgais laiks, pestīšanas, miera un izlīgšanas diena. Šo laiku senie patriarhi un pravieši tik dedzīgi ilgojās sagaidīt ar daudzām lūgšanām un nopūtām, taisnīgais Simeons to beidzot ieraudzīja ar neizsakāmu prieku, un Baznīca to vienmēr ir tik svinīgi godinājusi. Arī mums šis laiks jāpavada ar dievbijīgu sirdi, slavējot mūžīgo Tēvu un nemitīgi pateicoties Viņam par šajā noslēpumā parādīto žēlsirdību. Jo savā neizmērojamajā mīlestībā pret mums, grēciniekiem, Viņš sūtīja savu viendzimušo Dēlu, lai Tas mūs atbrīvotu no velna tirānijas un varas, aicinātu uz debesīm, ievestu debesu mājokļos, atklātu mums pašu patiesību, mācītu dzīvot taisnīgi, dāvātu mums tikumu sēklas, bagātinātu mūs ar savas žēlastības dārgumiem un visbeidzot savā Dēlā darītu mūs par saviem bērniem un mūžīgās dzīves mantiniekiem.</p><p class='paragr'>Ik gadu svinot šo noslēpumu, Baznīca mums atgādina, ka piemiņa par tik lielu mums parādīto mīlestību ir nemitīgi jāatjauno. Tā mums arī māca, ka Kristus atnākšana ir nesusi labumu ne tikai tiem, kuri dzīvoja Pestītāja laikā, bet ka tās spēks vēl aizvien tiek dāvāts mums visiem, ja ar svētās ticības un sakramentu palīdzību vēlamies saņemt žēlastību, kuru Viņš mums ir nopelnījis, un saskaņā ar to veidot savu dzīvi paklausībā Viņam.</p><p class='paragr'>Baznīca vēlas, lai mēs saprastu, ka, tāpat kā Kristus reiz miesā ienāca pasaulē, Viņš ir gatavs ik stundu un ik mirkli atkal nākt pie mums, ja vien mēs no savas puses novēršam šķēršļus, lai garīgi mājotu mūsu dvēselēs ar savu žēlastību pārpilnību.</p><p class='paragr'>Tāpēc Baznīca kā vismīlošākā māte, kas dedzīgi rūpējas par mūsu pestīšanu, šajā laikā ar himnām, dziedājumiem, citiem Svētā Gara iedvesmotiem vārdiem un ritiem māca mūs, kā ar pateicīgu sirdi pieņemt tik lielu labvēlību un bagātināties ar tās augļiem, lai mēs sagatavotu savu sirdi Kunga Kristus atnākšanai ar ne mazāku rūpību, kā tad, ja Viņš vēl tikai nāktu pasaulē. To pašu mums ar saviem vārdiem un piemēriem ir mācījuši arī Vecās Derības tēvi, lai mēs viņiem līdzinātos.</p>",
				"atbildesReference":"sal. Jl 2, 15; Is 62, 11; Jer 4, 5",
				"vers1": "Pūtiet tauri Sionā, sasauciet tautas, pasludiniet tautām un sakiet:",
				"resp": "Redzi, Dievs, mūsu Glābējs, nāks!",
				"vers2": "Pasludiniet un dariet to zināmu, stāstiet un sauciet!"
			}
		},
		2:{
			1:{
					"lasijumstitle": "No pravieša Isaja grāmatas",
					"lasijumaRef": "2, 6-22; 4, 2-6",
					"lasijumsNos": "Dieva tiesa",
					"lasijumstext": "<p class='paragr'>Tu atmeti savus ļaudis, Jēkaba namu, jo tos austrumi pārņēmuši, tie zīlē tāpat kā filistieši, svešinieku bērnu papilnam! Tiem zeme ir pilna sudraba, zelta, bez gala tur dārgumu, tiem zeme pilna ar zirgiem, bez gala tur ratu, pilna tiem zeme ar dievekļiem, tie klanās tiem, ko pašu rokām darinājuši, ko pašu pirkstiem taisījuši!</p><p class='paragr'>To priekšā līkst cilvēks un pieplok vīrs! Nepiedod viņiem! Lien klintī un putekļos slēpies no Kunga šausmām, no Viņa augstības goda!</p><p class='paragr'>Cilvēka acu lepnība nolīks, un vīra iedomība nonīks, vienīgi Kungs paaugstināsies tajā dienā! Tā būs Pulku Kunga diena pret visiem, kas lepni un iedomīgi, it visi, kas augstu kāpuši, – kritīs! Un pret visiem Lebanona ciedriem, augstajiem, slaikajiem, un pret visiem Bāšānas ozoliem, un pret visiem augstajiem kalniem, un pret visām dižajām augstienēm, un pret visiem augstajiem torņiem, un pret visiem stiprajiem mūriem, un pret visiem Taršīšas kuģiem, un pret visiem jaukajiem acu kārumiem!</p><p class='paragr'>Cilvēka lepnība nolīks, un vīra iedomība nonīks, vienīgi Kungs paaugstināsies tajā dienā! Ar dievekļiem tad būs cauri! Lien klinšu plaisās un zemes alās no Kunga šausmām, no Viņa augstības goda, kad Viņš celsies šausmināt zemi!</p><p class='paragr'>Tajā dienā cilvēki aizmetīs savus sudraba dievekļus, savus zelta dievekļus, ko bija taisījuši, lai zemotos žurkām un sikspārņiem! Lien akmeņu spraugās un klinšu aizās no Kunga šausmām, no Viņa augstības goda, kad Viņš celsies šausmināt zemi! Atstājieties no cilvēka, kam dvaša nāsīs, – jo kas gan viņš ir?!</p><p class='paragr'>Tajā dienā Kunga atvase būs rota, krāšņums un lepnums un zemes augļi – lepnums un krāšņums Izraēļa glābtajiem! Tie, kas būs atlikuši Sionā, palikuši Jeruzālemē, tiks saukti par Viņa svētajiem – katrs, kas pierakstīts dzīvot Jeruzālemē!</p><p class='paragr'>Kad Kungs nomazgās Sionas meitu netīrību un Jeruzālemes asinis noskalos ar tiesas garu un dedzinošas svelmes garu, tad Kungs radīs mākoni visapkārt Sionas vaļņiem, un pār visām tās sapulcēm – mākoni dienā un liesmainu uguns spozmi naktī – visu, kas godājams, apsegs, Viņš būs pajumte, kas dienā noēno karstumu, patvērums un slēptuve negaisā un lietū!</p>",
					"atbildesReference":"Is 2, 11; Mt 24, 30",
					"vers1": "Cilvēka acu lepnība nolīks, un vīra iedomība nonīks:",
					"resp": "Un vienīgi Kungs tiks paaugstināts tajā dienā.",
					"vers2": "Un viņi redzēs Cilvēka Dēlu nākam debesu mākoņos ar spēku un lielu godību."
				},
			2:{
				"lasijumstitle": "No svētā Gregora no Nazianzas, bīskapa, runām",
				"lasijumaRef": "(Or. 45, 9.22.26.28: PG 36, 634-635.654.658-659.662)" + ai(),
				"lasijumsNos": "Ak, brīnišķīgā apmaiņa",
				"lasijumstext": "<p class='paragr'>Pats Dieva Dēls, kas pastāv pirms visiem mūžiem, neredzamais, neaptveramais, bezmiesīgais, Iesākums no Iesākuma, Gaisma no Gaismas, dzīvības un nemirstības Avots, pirmtēla atveids, nemainīgais zīmogs, visā līdzīgais attēls, Tēva būtības izteiksme un Vārds, Viņš, es saku, nāk pie sava attēla, pieņem miesu miesas dēļ un savienojas ar saprātīgu dvēseli manas dvēseles dēļ, lai ar līdzīgo šķīstītu līdzīgo, un uzņemas visu cilvēcisko, izņemot grēku. Viņš tika ieņemts no Jaunavas, kuras dvēseli un miesu Gars jau iepriekš bija šķīstījis (jo pienācās godināt gan dzemdēšanu, gan augstāk vērtēt jaunavību). Viņš nāca pasaulē kā Dievs, kas pieņēmis cilvēka dabu, sevī vienodams divas savstarpēji pretējas lietas – miesu un garu, no kuriem viens dāvāja dievišķību, bet otrs to saņēma.</p><p class='paragr'>Viņš, kas citus dara bagātus, pats kļūst nabags, jo uzņemas manas miesas nabadzību, lai es iemantotu Viņa dievišķības bagātības. Viņš, kurā ir pilnība, sevi iztukšo, jo uz īsu laiku atsakās no savas godības, lai es kļūtu par Viņa pilnības līdzdalībnieku.</p><p class='paragr'>Kādas gan ir šīs labestības bagātības? Kāds gan ir šis noslēpums attiecībā uz mani? Es saņēmu Dieva attēlu, bet to nesaglabāju. Viņš pieņem manu miesu, lai attēlam dāvātu pestīšanu, bet miesai – nemirstību. Viņš no jauna stājas sadraudzībā ar mums, kas ir daudz brīnišķīgāka par iepriekšējo.</p><p class='paragr'>Caur Dieva pieņemto cilvēka dabu cilvēkam vajadzēja saņemt svētumu, lai Dievs, ar spēku uzvarējis tirānu, mūs atbrīvotu un caur Vidutāju, savu Dēlu, atvestu atpakaļ pie sevis. Dēls to visu īstenoja par godu Tēvam, kuram, kā redzams, Viņš visā pakļaujas.</p><p class='paragr'>Labais Gans, kas atdod savu dzīvību par avīm, devās meklēt nomaldījušos avi kalnos un pakalnos, kur tika nesti upuri. Viņš atrada nomaldījušos avi, pacēla to uz tiem pašiem pleciem, uz kuriem nesa krusta koku, un aizveda to atpakaļ uz debesu dzīvi.</p><p class='paragr'>Priekšā ejošajam gaismeklim seko visspožākā Gaisma, balsij – Vārds, līgavaiņa draugam – Līgavainis. Līgavaiņa draugs sagatavo Kungam izredzētu tautu un ar ūdeni to šķīstī, sagatavodams Garam.</p><p class='paragr'>Mums bija vajadzīgs Dievs, kas pieņemtu miesu un mirtu, lai mēs dzīvotu. Mēs nomirām kopā ar Viņu, lai tiktu šķīstīti; mēs augšāmcēlāmies kopā ar Viņu, jo kopā ar Viņu nomirām; mēs tikām pagodināti kopā ar Viņu, jo kopā ar Viņu augšāmcēlāmies.</p>",
				"atbildesReference":"sal. Gal 4, 4-5; Ef 2, 4; Rom 8, 3",
				"vers1": "Lūk, jau ir piepildījies laiks, kurā Dievs sūtīja savu Dēlu uz zemi, dzimušu no Jaunavas, pakļautu Likumam.",
				"resp": "Lai izpirktu tos, kas bija zem Likuma varas.",
				"vers2": "Savas lielās mīlestības dēļ, ar kuru Dievs mūs mīlēja, Viņš sūtīja savu Dēlu grēcīgas miesas izskatā."
			}
		},
		3:{
			1:{
					"lasijumstitle": "No pravieša Isaja grāmatas",
					"lasijumaRef": "5, 1-7",
					"lasijumsNos": "Pret Kunga vīnadārzu",
					"lasijumstext": "<p class='paragr'>Jel dziedāšu manam mīļajam mana mīļā dziesmu par viņa vīnadārzu!</p><p class='paragr'>Manam mīļajam bija vīnadārzs leknā kalngalā. Viņš to uzraka, akmeņus nolasīja, labiem vīnastādiem apstādīja, vidū uzslēja torni, izcirta vīnspaidu, gaidīja, ka ienāksies vīnogas, bet ienācās skābules!</p><p class='paragr'>Un tagad, Jeruzālemes iemītnieki un Jūdas vīri, spriediet tiesu starp mani un manu vīnadārzu! Ko vēl lai daru savam vīnadārzam, ko neesmu tam darījis?! Es taču cerēju, ka ienāksies vīnogas, bet ienācās skābules?!</p><p class='paragr'>Tagad nu ziniet, ko darīšu savam vīnadārzam! Es tam noņemšu žogu – lai izrij, noplēsīšu mūri – lai izmīda! Par postažu pataisīšu, vairs to ne griezīs, ne cirps, tur sliesies dzelkšņi un ērkšķi, un mākoņiem pavēlēšu nedot tam lietu!</p><p class='paragr'>Pulku Kunga vīnadārzs ir Israēla nams, un Jūdas vīri ir viņa prieka stādi, viņš gaidīja tiesu, un še – asinis, taisnību, un še – brēkšana!</p>",
					"atbildesReference":"Ps 80 (79), 14.15.3.16.15",
					"vers1": "Tavu vīnakoku izrakņā meža cūka un lauka zvēri to apgrauž. Redzi, Kungs, un uzmodini savu vareno spēku.",
					"resp": "Pasargā to, ko iedēstījusi Tava labā roka.",
					"vers2": "Kungs, debespulku Dievs, paskaties no debesīm, redzi un apmeklē šo vīnakoku."
				},
			2:{
				"lasijumstitle": "No svētā Bernarda, abata, sprediķiem",
				"lasijumaRef": "(Sermo 5 in Adventu Domini, 1-3: Opera omnia, Edit. cisterc. 4 [1966], 188-190)" + ai(),
				"lasijumsNos": "Dieva Vārds nāks pie mums",
				"lasijumstext": "<p class='paragr'>Mēs zinām, ka Kunga atnākšana ir trīskārša. Starp abām pārējām atnākšanām ir vēl viena – vidējā atnākšana. Abas pārējās ir redzamas, bet šī ir neredzama. Pirmajā atnākšanā Viņš parādījās virs zemes un dzīvoja starp cilvēkiem, kuri, kā Viņš pats liecina, Viņu gan redzēja, gan ienīda. Pēdējā atnākšanā „visa miesa redzēs mūsu Dieva pestīšanu” un „tie raudzīsies uz To, kuru pārdūruši.” Vidējā atnākšana ir apslēpta – tajā vienīgi izredzētie redz Viņu sevī, un viņu dvēseles tiek pestītas. Tātad pirmajā atnākšanā Viņš nāca miesā un nespēkā, vidējā – garā un spēkā, bet pēdējā – godībā un varenībā.</p><p class='paragr'>Šī vidējā atnākšana ir kā ceļš, pa kuru no pirmās atnākšanas nonākam līdz pēdējai. Pirmajā atnākšanā Kristus bija mūsu atpestīšana, pēdējā Viņš atklāsies kā mūsu dzīvība, bet vidējā Viņš ir mūsu atdusa un mierinājums.</p><p class='paragr'>Bet, lai kādam nešķistu, ka tas, ko sakām par šo vidējo atnākšanu, ir izdomāts, klausieties, ko Viņš pats saka: „Ja kas mani mīl, tas ievēros manus vārdus, un mans Tēvs viņu mīlēs, un mēs nāksim pie viņa.” Citviet es lasīju: „Kas bīstas Dieva, darīs labu,” tomēr, manuprāt, par to, kurš mīl, ir sacīts kas vairāk, proti, ka viņš ievēros Viņa vārdus. Kur tad tie ir jāglabā? Bez šaubām, sirdī, kā saka pravietis: „Savā sirdī es glabāju Tavus vārdus, lai negrēkotu pret Tevi.”</p><p class='paragr'>Šādi glabā Dieva vārdu, jo „svētīgi tie, kas to glabā.” Lai tas iespiežas tavas dvēseles dziļumos, lai tas caurstrāvo tavas jūtas un tavu dzīvesveidu. Ēd to, kas labs, un tava dvēsele priecāsies par bagātīgu mielastu. Neaizmirsti ēst savu maizi, lai tava sirds neizkalstu, bet tava dvēsele tiktu bagātīgi paēdināta.</p><p class='paragr'>Ja tu šādi glabāsi Dieva vārdu, nav šaubu, ka arī tas tevi pasargās. Pie tevis nāks Dēls kopā ar Tēvu, nāks lielais Pravietis, kurš atjaunos Jeruzalemi un visu darīs jaunu. Šī atnākšana panāks, ka „tāpat kā esam nesuši zemes cilvēka attēlu, tā nesīsim arī debesu Cilvēka attēlu.” Tāpat kā vecais Ādams bija caurstrāvojis un pārņēmis visu cilvēku, tā tagad lai visu cilvēku pārņem Kristus, kurš viņu visā pilnībā radīja, visā pilnībā atpestīja un visā pilnībā arī pagodinās.</p>",
				"atbildesReference":"sal. Ps 29 (28), 11; Is 40, 10",
				"vers1": "Lūk, Kungs nāks, nokāpdams spožumā, un Viņa spēks būs ar Viņu.",
				"resp": "Lai apmeklētu savu tautu mierā un dāvātu tai mūžīgo dzīvi.",
				"vers2": "Lūk, mūsu Kungs nāks ar spēku."
			}
		},
		4:{
			1:{
					"lasijumstitle": "No pravieša Isaja grāmatas",
					"lasijumaRef": "16, 1-5; 17, 4-8",
					"lasijumsNos": "Siona – moābiešu patvērums. Efraima atgriešanās",
					"lasijumstext": "<p class='paragr'>Sūtiet jērus zemes valdniekam, no Selas pa tuksnesi uz Sionas meitas kalnu! Kā putnēni lidinās no ligzdas izmesti, tādas būs Moāba meitas Arnonas braslos!</p><p class='paragr'>Dodiet padomu, palīdziet taču – liec savu ēnu kā nakti pusdienas vidū – slēp patriektos, bēguļus nenodod! Lai paliek pie tevis mani Moāba patriektie, esi tiem slēptuve no postītāja vaiga, tak jau uz galu iet apspiedējs, mitējas postītājs, šai zemē pagalam jau apspiedējs. Žēlastībā tiks celts tronis, un ar patiesību Dāvida teltī valdīs soģis, kas taisnīgi tiesā un žigls uz patiesību!</p><p class='paragr'>„Tajā dienā būs tā – izsīks Jēkaba godība, un izdils viņa miesas tauki! Tad būs itin kā pļāvējam, vācot vēl nenobriedušu labību un rokām izberžot graudus, itin kā vārpas lasot Refāiešu ielejā! Kad kratīs olīvkoku, tad atstās paliekam divas trīs olīvas pašā galotnē, četras piecas visaugstākajos zaros!” saka Kungs, Izraēļa Dievs.</p><p class='paragr'>Tajā dienā raudzīsies cilvēks uz savu Radītāju un viņa acis uz Izraēļa svētumu lūkosies! Vairs neskatīsies uz altāriem, kas paša rokām taisīti, uz to, kas paša pirkstiem darināts, nepavērsies – ne uz ašērām, ne uz saules stabiem!</p>",
					"atbildesReference":"Jer 33, 15.16; Is 16, 5",
					"vers1": "Es likšu, lai Dāvidam uzplaukst taisnības atvase, un viņš spriedīs tiesu un taisnību virs zemes.",
					"resp": "Un vārds, kādā to nosauks, ir šis: “Kungs, mūsu taisnība.”",
					"vers2": "Viņš nostiprinās troni žēlastībā un sēdēs uz tā patiesībā, tiesādams un meklēdams taisnību."
				},
			2:{
				"lasijumstitle": "No svētā Efrēma, diakona, komentāra par Diatesaronu",
				"lasijumaRef": "(Cap. 18, 15-17: SCh 121, 325-328)" + ai('no latīņu val.'),
				"lasijumsNos": "Esiet modri – Viņš nāks atkal",
				"lasijumstext": "<p class='paragr'>Lai atturētu mācekļus no jautājumiem par savas atnākšanas brīdi, Kristus sacīja: „Par to stundu neviens nezina, nedz eņģeļi, nedz Dēls. Jums nav jāzina laiki vai brīži.” Viņš to apslēpa, lai mēs būtu modri un ikviens no mums domātu, ka tas notiks viņa dzīves laikā. Jo, ja Viņš būtu atklājis, kurā laikā nāks, Viņa atnākšana zaudētu savu pievilcību un pēc tās vairs neilgtos tautas un paaudzes, kuru laikā Viņš parādīsies. Viņš sacīja, ka nāks, bet neteica, kad nāks, un tādēļ visas paaudzes visos laikmetos Viņu dedzīgi gaida.</p><p class='paragr'>Lai gan Kungs ir noteicis savas atnākšanas zīmes, to piepildīšanās laiks tomēr nav skaidri saprotams, jo šīs zīmes dažādos veidos ir parādījušās un pagājušas, turklāt tās vēl aizvien pastāv. Jo Viņa pēdējā atnākšana ir līdzīga pirmajai.</p><p class='paragr'>Tāpat kā taisnīgie un pravieši Viņu gaidīja, domādami, ka Viņš atklāsies viņu dienās, tā arī šodien ikviens ticīgais ilgojas Viņu sagaidīt savā dzīves laikā, jo Viņš nav atklājis savas atnākšanas dienu. Un galvenokārt tādēļ, lai neviens nedomātu, ka Viņš, kura varai un valdīšanai ir pakļauti skaitļi un laiki, pats būtu pakļauts liktenim un noteiktai stundai. Kā gan tas, ko Viņš pats ir noteicis, varētu būt apslēpts Viņam, kurš aprakstījis savas atnākšanas zīmes? Tādējādi ar šiem vārdiem Viņš piešķīra savām zīmēm īpašu nozīmi, lai no tās dienas visas nākamās paaudzes visos laikmetos domātu, ka Viņa atnākšana notiks viņu dzīves laikā.</p><p class='paragr'>Esiet modri, jo, kad miesa guļ, pār mums valda daba, un mūsu darbība notiek nevis pēc mūsu gribas, bet dabas dzinuļu spēka ietekmē. Kad pār dvēseli valda smags miegs, piemēram, mazdūšība vai skumjas, pār to valda ienaidnieks un caur to dara, ko tā nevēlas. Pār dabu valda spēks, bet pār dvēseli – ienaidnieks.</p><p class='paragr'>Tādēļ modrību, ko Kungs pavēlēja, Viņš noteica abām cilvēka daļām: miesai – lai tā sargātos no miegainības, dvēselei – lai tā sargātos no kūtruma un bailīguma, kā arī Raksti saka: „Mostieties, taisnīgie!” un „Es piecēlos un vēl aizvien esmu ar Tevi,” un vēl: „Nezaudējiet drosmi. Tādēļ, saņēmuši šo kalpojumu, mēs nezaudējam drosmi.”</p>",
				"atbildesReference":"Is 55, 3-4; Apd 28, 28",
				"vers1": "Es noslēgšu ar jums mūžīgu derību, Dāvidam apsolīto žēlsirdību:",
				"resp": "Redzi, Es viņu iecēlu par liecinieku tautām, par tautu vadoni un pavēlnieku.",
				"vers2": "Dievs pagāniem sūtījis pestīšanu un tie to dzirdēs."
			}
		},
		5:{
			1:{
				"lasijumstitle": "No pravieša Isaja grāmatas",
				"lasijumaRef": "19, 16-25",
				"lasijumsNos": "Ēģiptiešu un asīriešu atgriešanās nākotnē",
				"lasijumstext": "<p class='paragr'>Tajā dienā ēģiptieši būs kā sievas un trīcēs bailēs no Pulku Kunga rokas, ko Viņš pret tiem atvēzējis! Tad ēģiptieši baidīsies no Jūdas zemes – ikviens, kam Viņš liks to atcerēties, bīsies Pulku Kunga nodoma, ko Viņš par tiem lēmis.</p><p class='paragr'>Tajā dienā Ēģiptes zemē būs piecas pilsētas, kur runās Kanaānas mēlē un zvērēs Pulku Kungam, – Īrheresa būs viena no tām!</p><p class='paragr'>Tajā dienā Ēģiptes zemes vidū būs altāris Kungam un tā malā uzsliets piemiņas stabs Kungam! Tā būs zīme un liecība Pulku Kungam Ēģiptes zemē, kad brēks uz Kungu apspiedēju dēļ, un Viņš tiem sūtīs glābēju, tas ies strīdā un izglābs viņus! Kungs atklāsies ēģiptiešiem, un ēģiptieši todien pazīs Kungu, un tie kalpos ar upuriem un labības dāvanām un dos Kungam solījumus, un pildīs tos. Un Kungs sitīs Ēģipti – sitīs un dziedinās, un tie atgriezīsies pie Kunga, un Viņš tos uzklausīs un dziedēs.</p><p class='paragr'>Tajā dienā no Ēģiptes uz Asīriju ies lielceļš, un asīrieši nāks uz Ēģipti, un ēģiptieši uz Asīriju, un ēģiptieši kalpos Dievam kopā ar asīriešiem.</p><p class='paragr'>Tajā dienā Izraēlis būs trešais kopā ar Ēģipti un Asīriju par svētību zemei, ko Pulku Kungs svētījis, sacīdams: „Svētīta mana tauta Ēģipte un manu roku darbs Asīrija, un mans mantojums Izraēlis!”</p>",
				"atbildesReference":"Is 19, 21; Lk 13, 29",
				"vers1": "Tajā dienā ēģiptieši pazīs Kungu.",
				"resp": "Un pielūgs Viņu ar upuriem un dāvanām.",
				"vers2": "Un nāks no austrumiem un rietumiem, no ziemeļiem un dienvidiem un ieņems vietas Dieva valstībā."
			},
			2:{
				"lasijumstitle": "No svētā Anselma, bīskapa, grāmatas „Proslogion”",
				"lasijumaRef": "(Cap. 1: Opera omnia, Edit. Schmitt, Seccovii, 1938, 1, 97-100)" + ai('no latīņu val.'),
				"lasijumsNos": "Ilgas kontemplēt Dievu",
				"lasijumstext": "<p class='paragr'>Nāc nu, mazais cilvēk, uz brīdi atstāj savas nodarbes, uz īsu brīdi paslēpies no savu domu kņadas. Noliec malā nomācošās rūpes un atliec savus nogurdinošos darbus. Velti nedaudz laika Dievam un mazliet atpūties Viņā.</p><p class='paragr'>Ieej sava prāta istabā, izslēdz visu, izņemot Dievu un to, kas tev palīdz Viņu meklēt, un, aizvēris durvis, meklē Viņu. Saki tagad, visa mana sirds, saki Dievam: „Es meklēju Tavu vaigu; Tavu vaigu, Kungs, es meklēju.”</p><p class='paragr'>Tad nu Tu, Kungs, mans Dievs, māci manu sirdi, kur un kā Tevi meklēt, kur un kā Tevi atrast.</p><p class='paragr'>Kungs, ja Tu neesi šeit, kur lai es Tevi meklēju, kad Tu esi prom? Bet, ja Tu esi visur, kādēļ es Tevi neredzu klātesošu? Tu taču mājo nepieejamā gaismā. Kur ir šī nepieejamā gaisma un kā lai es tai tuvojos? Kas mani aizvedīs un ievedīs tajā, lai es Tevi tajā redzētu? Pēc kādām zīmēm, pēc kāda vaiga lai es Tevi meklēju? Es nekad neesmu Tevi redzējis, Kungs, mans Dievs, es nepazīstu Tavu vaigu.</p><p class='paragr'>Ko lai dara, visaugstais Kungs, ko lai dara šis Tavs tālumā esošais trimdinieks? Ko lai dara Tavs kalps, kas ilgojas pēc Tevis mīlestībā un ir aizraidīts tālu no Tava vaiga? Viņš alkst Tevi redzēt, bet Tavs vaigs ir tik tālu no viņa. Viņš vēlas Tev tuvoties, bet Tava mājvieta ir nepieejama. Viņš vēlas Tevi atrast, bet nezina Tavu mājvietu. Viņš tiecas Tevi meklēt, bet nepazīst Tavu vaigu.</p><p class='paragr'>Kungs, Tu esi mans Dievs un mans Kungs, bet es nekad neesmu Tevi redzējis. Tu mani radīji un atjaunoji, Tu man dāvāji visus manus labumus, bet es vēl aizvien Tevi nepazīstu. Es taču esmu radīts, lai Tevi redzētu, bet vēl neesmu paveicis to, kam esmu radīts.</p><p class='paragr'>Ak, Kungs, cik ilgi vēl? Cik ilgi, Kungs, Tu mūs aizmirsīsi, cik ilgi novērsīsi no mums savu vaigu? Kad Tu uzlūkosi un uzklausīsi mūs? Kad Tu apgaismosi mūsu acis un parādīsi mums savu vaigu? Kad Tu atkal mums sevi dāvāsi?</p><p class='paragr'>Uzlūko, Kungs, uzklausi, apgaismo mūs, atklāj mums sevi pašu. Atkal dāvā mums sevi, lai mums klātos labi, jo bez Tevis mums klājas tik slikti. Apžēlojies par mūsu pūlēm un centieniem tuvoties Tev, jo bez Tevis mēs neko nespējam.</p><p class='paragr'>Māci man Tevi meklēt un atklāj sevi tam, kas Tevi meklē, jo es nevaru Tevi meklēt, ja Tu mani nemāci, nedz Tevi atrast, ja Tu sevi neatklāj. Lai es Tevi meklēju ilgodamies, ilgojos meklēdams, atrodu mīlēdams un mīlu atrazdams.</p>",
				"atbildesReference":"Ps 80 (79), 19.20; 106 (105), 4",
				"vers1": "Mēs neatkāpsimies no Tevis. Tu uzturi mūs dzīvus, un mēs piesauksim Tavu vārdu.",
				"resp": "Rādi gaišu savu vaigu, un mēs būsim glābti.",
				"vers2": "Atceries mūs, Kungs, savā labvēlībā pret savu tautu, apmeklē mūs ar savu glābiņu."
			}
		},
		6:{
			1:{
					"lasijumstitle": "No pravieša Isaja grāmatas",
					"lasijumaRef": "21, 6-12",
					"lasijumsNos": "Sargs pasludina Babilonas krišanu",
					"lasijumstext": "<p class='paragr'>Tā man teica Kungs: “Ej noliec sargu, lai tas pastāsta, ko redzēs! Un redzēs jātniekus pa pāriem jājam gan uz ēzeļiem, gan uz kamieļiem – lai ieklausās vērīgi jo vērīgi!”</p><p class='paragr'>Kā lauva viņš sauca: sardzē, mans Kungs, es stāvu, vienmēr, caurām dienām, savā sarga vietā es nolikts caurām naktīm! Re, re, nāk jātnieki, pa pāriem jāj! – Un viņš atbildēja: “Kritusi, kritusi Bābele, un visi tās dievekļi guļ zemē satriekti!”</p><p class='paragr'>Tu – mana kultā un vētītā! Ko no Pulku Kunga, Israēla Dieva, dzirdēju, to tev stāstu!</p><p class='paragr'>Pravietojums par Dūmu (Edomu).</p><p class='paragr'>Uz mani no Seīra sauc: “Sargs, cik gara vēl nakts? Sargs, cik gara vēl nakts?” Sargs atteic: “Nāk rīts, bet vēl nakts! Ja gribat zināt, jautājiet vēl!”</p>",
					"atbildesReference":"Atkl 18, 2.4.5",
					"vers1": "Eņģelis iesaucās skaļā balsī: “Kritusi lielā Babilona!” Un es dzirdēju citu balsi no debesīm sakām:",
					"resp": "“Izejiet no tās, mana tauta, lai jūs nebūtu viņas grēku līdzdalībnieki.”",
					"vers2": "Viņas grēki ir sasnieguši debesis, un Kungs ir atcerējies viņas noziegumus."
				},
			2:{
				"lasijumstitle": "No svētā Cipriāna, bīskapa un mocekļa, traktāta “Par pacietības labumu”",
				"lasijumaRef": "(Nn. 13 et 15: CSEL 3, 406-408)" + ai(),
				"lasijumsNos": "Mēs ceram uz to, ko neredzam",
				"lasijumstext": "<p class='paragr'>Mūsu Kunga un Mācītāja pestījošais norādījums ir šāds: „Kas izturēs līdz galam, tas tiks izglābts.” Un vēl: „Ja jūs paliksiet manos vārdos, jūs patiesi būsiet mani mācekļi un iepazīsiet patiesību, un patiesība jūs darīs brīvus.”</p><p class='paragr'>Vismīļie brāļi, ir jāiztur un jāpastāv, lai mēs, saņēmuši cerību uz patiesību un brīvību, varētu sasniegt pašu patiesību un brīvību. Jo tas vien, ka esam kristieši, ir ticības un cerības jautājums, bet, lai cerība un ticība varētu nest savus augļus, ir nepieciešama pacietība.</p><p class='paragr'>Mēs taču tiecamies nevis pēc tagadējās, bet gan pēc nākamās godības, kā arī apustulis Pāvils mūs pamāca, sacīdams: „Cerībā mēs esam pestīti. Bet cerība uz to, kas ir redzams, nav cerība, jo kādēļ gan kāds cerētu uz to, ko jau redz? Bet, ja mēs ceram uz to, ko neredzam, tad pacietīgi to gaidām.” Gaidīšana un pacietība ir nepieciešamas, lai mēs pilnībā kļūtu par to, par ko esam sākuši kļūt, un saņemtu to, uz ko ceram un kam ticam, kad Dievs mums to dāvās.</p><p class='paragr'>Citviet tas pats apustulis pamāca taisnīgos, kuri dara labus darbus un ar dievišķā ieguldījuma augļiem krāj sev debesu dārgumus, lai arī viņi būtu pacietīgi, sacīdams: „Tātad, kamēr mums ir laiks, darīsim labu visiem, bet jo īpaši ticības saimes locekļiem. Labu darīdami, nepagursim, jo savā laikā mēs pļausim.”</p><p class='paragr'>Viņš mudina, lai neviens nepacietības dēļ nepagurtu labajos darbos, lai neviens, kārdinājumu novērsts no ceļa vai to uzvarēts, neapstātos pusceļā uz slavu un godību un lai iepriekš paveiktais neietu zudumā tādēļ, ka iesāktais netiek pabeigts.</p><p class='paragr'>Visbeidzot, runādams par mīlestību, apustulis ar to saista izturību un pacietību. Viņš saka: „Mīlestība ir augstsirdīga, mīlestība ir laipna, mīlestība neapskauž, neuzpūšas, neļaujas aizkaitinājumam, nedomā ļaunu, visu mīl, visam tic, uz visu cer, visu panes.” Tādējādi viņš parāda, ka mīlestība spēj nelokāmi pastāvēt, jo tā prot visu panest.</p><p class='paragr'>Un citviet viņš saka: „Paciešot mīlestībā viens otru, centieties uzturēt gara vienību ar miera saitēm.” Viņš parāda, ka nevar saglabāt nedz vienotību, nedz mieru, ja brāļi cits citu neatbalsta savstarpējā iecietībā un ar pacietību nesargā savstarpējās saskaņas saites.</p>",
				"atbildesReference":"sal. Hab 2, 3; Ebr 10, 37",
				"vers1": "Viņš parādīsies beigās un neapmānīs.",
				"resp": "Gaidi Viņu, jo Viņš ātri nāks un nekavēsies.",
				"vers2": "Vēl pēc neilga, pēc ļoti īsa brīža nāks Tas, kuram jānāk."
			}
		}
	},
	2: {
		0:{
			1:{
					"lasijumstitle": "No pravieša Isaja grāmatas",
					"lasijumaRef": "22, 8-23",
					"lasijumsNos": "Pret Jeruzalemes un Šebnas lepnību",
					"lasijumstext": "<p class='paragr'>Tad Jūdas pārsegu norāva, todien tu raudzījies pēc biezokņa nama ieročiem, Dāvida pilsēta plaisās, jūs redzējāt, cik to daudz, un palejas dīķa ūdeni vācāt! Jeruzālemes namus jūs skaitījāt – kuru namu vēl noplēst, lai nocietinātu mūri! Jūs ierīkojāt tvertni starp diviem mūriem vecajam dīķa ūdenim – bet uz To, kas tā darījis, jūs nelūkojāties, kas jau izsenis tā bija nolicis, uz To neskatījāties!</p><p class='paragr'>Kungs, Pulku Kungs, todien sasauca uz raudām un sērām, uz skūtiem pauriem un apjoztiem maisiem! Redzi, līksme un prieks – kauj vēršus, slaktē avis, ēd gaļu un dzer vīnu! Ēdīsim un dzersim, jo rīt mēs mirsim! Pulku Kungs man atdarīja ausis: „Šī vaina jums netiks piedota līdz pat nāvei!” teica Kungs, Pulku Kungs.</p><p class='paragr'>Tā teica Kungs, Pulku Kungs: „Ej, dodies pie galminieka, pie Šebnas, kas pārzina namu: kas tev še darāms, kas te ir tavs, ka tu sev kapu tur izcirti – sev augstumos kapu izcirti, sev klintī mājokli iegrebi!? Redzi, Kungs tevi mestin izmetīs, varoni! Blusināt tevi atblusos! Kamolā Viņš tevi ritināt saritinās kā rituli! – tad tiksi plašākā zemē: tur tu mirsi, tur tavi goda rati, tu, sava kunga nama āksts! Es tevi padzīšu no tavas vietas, no tava amata Viņš tevi aizraus!</p><p class='paragr'>Tā būs tajā dienā – es saukšu savu kalpu, Eljākīmu, Hilkijas dēlu, ieģērbšu viņu tavās drēbēs, apjozīšu viņam tavu jostu, viņam es došu tavu valdīšanu, un viņš būs tēvs tiem, kas mīt Jeruzālemē un Jūdas namā! Es likšu Dāvida nama atslēgu viņam plecos – ko viņš atslēgs, to neviens neaizslēgs, ko viņš aizslēgs, to neviens neatslēgs! Es iedzīšu viņu stingri kā vadzi, un viņš būs goda tronis sava tēva namam!”</p>",
					"atbildesReference":"Atkl 3, 7.8",
					"vers1": "Tā saka Svētais un Patiesais, kam ir Dāvida atslēga:",
					"resp": "Lūk, Es atvēru tavā priekšā durvis, kuras neviens nevar aizslēgt.",
					"vers2": "Tu uzglabāji manu mācību un nenoliedzi manu vārdu."
				},
			2:{
				"lasijumstitle": "No Cēzarejas Eizēbija, bīskapa, komentāra par Isaja grāmatu",
				"lasijumaRef": "(Cap. 40: PG 24, 366-367)" + ai('no latīņu val.'),
				"lasijumsNos": "Saucēja balss tuksnesī",
				"lasijumstext": "<p class='paragr'>„Saucēja balss tuksnesī: sagatavojiet Kunga ceļu, dariet taisnas mūsu Dieva takas!” Šie vārdi skaidri norāda, ka pravietojumā pasludinātajam jānotiek nevis Jeruzālemē, bet tuksnesī, proti, tur atklāsies Kunga godība un visi cilvēki iepazīs Dieva pestīšanu.</p><p class='paragr'>Tas vēsturiski un burtiski piepildījās, kad Jānis Kristītājs Jordānas tuksnesī sludināja Dieva pestījošo atnākšanu, kur arī kļuva redzama Dieva pestīšana. Jo tad Kristus un Viņa godība kļuva zināma visiem, kad pēc Viņa kristības atvērās debesis, Svētais Gars baloža veidā nolaidās un palika pār Viņu, un atskanēja Tēva balss, liecinot par Dēlu: „Šis ir mans mīļotais Dēls, klausiet Viņu!”</p><p class='paragr'>Tas tika sacīts tādēļ, ka Dievam bija jānāk tuksnesī, kas kopš seniem laikiem bija necaurejams un nepieejams. Jo pagānu tautas nepazina Dievu, un nevienam no Dieva taisnīgajiem un praviešiem nebija ļauts pie tām vērsties.</p><p class='paragr'>Tādēļ šī balss pavēl sagatavot ceļu Dieva Vārdam un nolīdzināt necaurejamo un nelīdzeno ceļu, lai mūsu Dievs, nākdams, varētu pa to iet. „Sagatavojiet Kunga ceļu!” – tā ir Evaņģēlija sludināšana un jaunais mierinājums, kura mērķis ir, lai visi cilvēki iepazītu Dieva pestīšanu.</p><p class='paragr'>„Kāp augstā kalnā, tu, kas nes labo vēsti Sionai! Spēcīgi pacel savu balsi, tu, kas nes labo vēsti Jeruzalemei!” Šie vārdi ļoti labi saskan ar iepriekš sacītā nozīmi, jo pēc tam, kad runāts par tuksnesī saucēja balsi, tie īstajā vietā piemin evaņģēlistus un pasludina Dieva atnākšanu pie cilvēkiem. Jo pravietojumam par Jāni Kristītāju atbilstoši seko evaņģēlistu pieminēšana.</p><p class='paragr'>Kas gan ir šī Siona, ja ne tā, kuru agrāk sauca par Jeruzalemi? Jo arī tā bija kalns, kā to apliecina Rakstu vārdi: „Šis ir Sionas kalns, kurā Tu mājoji,” un apustulis saka: „Jūs esat tuvojušies Sionas kalnam.” Vai gan ar to nav domāts apustuļu pulks, kas izraudzīts no senās apgraizītās tautas?</p><p class='paragr'>Jo šī ir Siona un Jeruzaleme, kas pieņēmusi Dieva pestīšanu un ir pacelta augstu uz Dieva kalna, proti, uz Viņa viendzimušā Vārda. Tai pavēlēts, uzkāpjot augstajā kalnā, pasludināt pestīšanas vārdu. Bet kas gan sludina Evaņģēliju, ja ne Evaņģēlija sludinātāju pulks? Ko nozīmē sludināt Evaņģēliju? Visiem cilvēkiem un vispirms Jūdas pilsētām pasludināt Kristus atnākšanu pasaulē.</p>",
				"atbildesReference":"sal. Mt 11, 11.9",
				"vers1": "Ir atnācis Kunga priekštecis, par kuru liecina:",
				"resp": "Starp tiem, kas dzimuši no sievietēm, neviens nav lielāks par Jāni Kristītāju.",
				"vers2": "Jo šis ir pravietis un pat vairāk nekā pravietis, par kuru Pestītājs saka."
			}
		},
		1:{
			1:{
					"lasijumstitle": "No pravieša Isaja grāmatas",
					"lasijumaRef": "24, 1-18",
					"lasijumsNos": "Kunga atklāšanās Viņa dienā",
					"lasijumstext": "<p class='paragr'>Redzi, Kungs nopostīs zemi un izdeldēs, izšķobīs tās vaigu un izkliedēs iemītniekus! Tā būs: kā tautai – tā priesteriem, kā vergam – tā viņa kungam, kā verdzenei – tā viņas kundzei, kā pircējam – tā pārdevējam, kā aizņēmējam – tā aizdevējam, kā parādniekam – tā parāda devējam! Deldēt zeme nu izdeldēta – laupīt izlaupīta, jo Kungs šos vārdus ir sacījis!</p><p class='paragr'>Zeme sēro un vīst, kaist un tvīkst zemes virsa, nīkst visi tautas augstākie!</p><p class='paragr'>Zemi sagānījuši tie, kas tur mīt, jo bauslību pārkāpuši, pret likumiem noziegušies, lauzuši mūžīgo derību! Tādēļ zemi aprīs lāsts un vaina – tās iemītniekus! Tādēļ tie, kas uz zemes mīt, tiks izkveldēti – pāri paliks vien daži!</p><p class='paragr'>Sēro jaunvīns, nīkuļo vīns, tagad nopūšas visi, kam bija priecīga sirds.</p><p class='paragr'>Bungas stājušas rībēt, mitējies gaviļu troksnis, stīgu skaņas ir cauri! Vīnu vairs nedzer ar dziesmām, stiprais tā dzērājiem – rūgts!</p><p class='paragr'>Satriekta juku pilsēta, visas mājas aizslēgtas ciet – neviens tur vairs neiet! Ielās klaigā pēc vīna, viss prieks nu projām, zemes līksme patriekta prom! Pilsētā postaža vien palikusi un vārti sagāzti drupās! Tā notiks pašā zemes viducī un tautu starpā – kā kratot olīvkoku, kā aplasot vīnastādu!</p><p class='paragr'>Nu tie sāk līksmē celt balsis – par Kunga varenību tie no rietumiem gavilē!</p><p class='paragr'>Tādēļ austrumos godājiet Kungu un jūras salās – Kunga, Izraēļa Dieva, vārdu! No zemes pamalēm mēs dzirdējām, kā Taisnīgajam dzied slavu.</p><p class='paragr'>Bet es saku: posts, posts un bēdas man! Krāptin tik krāpjas, krāpnieki krāpdamies krāpj! Briesmas, bedre un lamatas tev, zemes iemītniece! Tad būs tā – kas bēgs, izdzirdis briesmas, tas kritīs bedrē, un, kas izkāps no bedres, to gūstīs lamatās – jo debesu logi ir vaļā un zemes pamati trīc!</p>",
					"atbildesReference":"Is 24, 14.15; Ps 96 (95), 1",
					"vers1": "Viņi pacels savu balsi, viņi slavēs Kunga varenību.",
					"resp": "Austrumos pagodiniet Kungu.",
					"vers2": "Dziediet Kungam jaunu dziesmu, dziediet Kungam, visa zeme!"
				},
			2:{
				"lasijumstitle": "No svētā Jāņa no Krusta, priestera, traktāta “Par uzkāpšanu Karmela kalnā”",
				"lasijumaRef": "(Lib. 2, cap. 22)" + ai('no latīņu val.'),
				"lasijumsNos": "Kristū Dievs mums ir runājis",
				"lasijumstext": "<p class='paragr'>Galvenais iemesls, kādēļ Vecās Derības likuma laikā bija atļauts uzdot jautājumus Dievam un kādēļ praviešiem un priesteriem bija nepieciešams lūgt Dievam redzējumus un atklāsmes, bija tas, ka tolaik ticība vēl nebija nostiprināta un Evaņģēlija likums vēl nebija iedibināts. Tādēļ bija nepieciešams jautāt Dievam par dažādām lietām, un Dievs viņiem runāja gan vārdos, gan redzējumos un atklāsmēs, gan tēlos un līdzībās, gan vēl daudzos citos veidos. Jo viss, ko Viņš atbildēja, sacīja un atklāja, bija mūsu svētās ticības noslēpumi vai arī lietas, kas uz tiem attiecās vai uz tiem veda.</p><p class='paragr'>Bet tagad, kad ticība Kristum ir nostiprināta un Evaņģēlija likums ir pasludināts žēlastības laikmetā, vairs nav nepieciešams šādā veidā iztaujāt Dievu, nedz arī Viņam ir iemesls runāt tā, kā Viņš runāja toreiz. Jo, dāvādams mums savu Dēlu, kas ir Viņa vienīgais Vārds, Dievs šajā savā vienīgajā Vārdā mums ir pateicis un atklājis visu vienlaikus un vienā reizē, un Viņam vairs nav nekā, ko sacīt.</p><p class='paragr'>Tāda ir to Rakstu vārdu patiesā nozīme, ar kuriem svētais Pāvils cenšas pārliecināt ebrejus atteikties no agrākajiem Mozus likumā noteiktajiem veidiem, kā vērsties pie Dieva un sarunāties ar Viņu, un pievērst savu skatienu vienīgi Kristum, sacīdams: „Daudzkārt un dažādos veidos Dievs senāk ir runājis uz tēviem caur praviešiem, bet šajās pēdējās dienās Viņš mums ir runājis caur Dēlu.” Ar šiem vārdiem apustulis māca, ka Dievs caur savu Vārdu ir pateicis tik daudz un tik lielas lietas, ka vairs nav nekā, ko vēlēties, jo to, ko agrāk Viņš praviešiem atklāja pa daļām, tagad Viņš mums pilnībā ir pateicis savā Vārdā, dāvādams mums Viņu visā pilnībā, proti, savu Dēlu.</p><p class='paragr'>Tādēļ tas, kurš tagad vēlētos kaut ko iztaujāt no Dieva vai lūgt Viņam kādu redzējumu vai atklāsmi, šķietami aizvainotu Dievu, jo nebūtu pilnībā pievērsis savu skatienu Kristum, bet meklētu kaut ko citu vai jaunu ārpus Viņa.</p><p class='paragr'>Dievs viņam varētu atbildēt šādi: „Šis ir mans mīļotais Dēls, kas man ļoti patīk; klausiet Viņu!” Es jau visu esmu pateicis caur savu Vārdu; pievērs savu skatienu vienīgi Viņam, jo Viņā es tev jau visu esmu pateicis un visu atklājis. Turklāt Viņā tu atradīsi daudz vairāk, nekā spēj vēlēties vai lūgt.</p><p class='paragr'>Es jau kopā ar savu Svēto Garu nonācu pār Viņu Tabora kalnā un sacīju: „Šis ir mans mīļotais Dēls, kas man patīk; klausiet Viņu!” Tev nav iemesla meklēt jaunus mācības un atbilžu saņemšanas veidus. Jo, ja agrāk es runāju, tad tādēļ, lai apsolītu Kristu, bet, ja man kaut ko jautāja, tad šie jautājumi bija vērsti uz Kristus lūgšanu un gaidīšanu, jo Viņā bija atrodami visi labumi, kā to tagad apliecina visa evaņģēlistu un apustuļu mācība.</p>",
				"atbildesReference":"Mih 4, 2; Jņ 4, 25",
				"vers1": "Steigsies daudzas tautas un sacīs: “Nāciet, kāpsim Kunga kalnā!”",
				"resp": "Un Viņš mums mācīs savus ceļus, un mēs staigāsim Viņa takas.",
				"vers2": "Atnāks Mesija, kuru sauc Kristus. Kad Viņš atnāks, Viņš pasludinās mums visu."
			}
		},
		2:{
			1:{
					"lasijumstitle": "No pravieša Isaja grāmatas",
					"lasijumaRef": "24, 19 – 25, 5",
					"lasijumsNos": "Dieva valstība. Pateicība",
					"lasijumstext": "<p class='paragr'>Tajā dienā zeme bruktin bruks, plaisāt saplaisās zeme, līgot līgosies zeme! Kā dzērājs grīļosies zeme, šūposies kā saslieta pajumte – to nospiedīs tās pārkāpumu nasta, tā bruks un vairs necelsies! Tā notiks tajā dienā – Kungs piemeklēs debesu pulkus augstumos un zemes ķēniņus uz zemes! Tos visus sapulcēs kopā, iemetīs bedrē, ieslodzīs cietumā – un pēc ilga laika tos piemeklēs! Kaunā nobālēs mēness, negodā nosarks saule – jo Pulku Kungs valdīs kā ķēniņš Sionas kalnā un Jeruzalemē, un savu vecajo priekšā – godībā!</p><p class='paragr'>Kungs, Tu esi mans Dievs, es slavēšu Tevi, es godāšu Tavu vārdu, jo Tu dari brīnumus! Jau no senlaikiem Tavi nodomi ir patiesi un uzticami! Tu padarīji pilsētu par gruvešiem, nocietinātu pilsētu par drupu kaudzi, svešinieku pils vairs nav pilsēta, to nekad vairs neuzcels! Par to Tevi slavē stipras tautas, un varmācīgu tautu pilsētas bīstas Tevis. Tu esi bijis kā cietoksnis nabagam, cietoksnis trūkumcietējam nelaimē, patvērums negaisā, ēna karstumā, jo varmāku dvaša ir kā negaiss pret sienu! Kā karstumu izkaltušā zemē Tu apslāpē svešinieku troksni, un, kā karstums mazinās mākoņa ēnā, tā apklust varmāku dziesma!</p>",
					"atbildesReference":"Is 25, 1.4",
					"vers1": "Kungs, Tu esi mans Dievs; es Tevi cildināšu un slavēšu Tavu vārdu.",
					"resp": "Jo Tu darīji brīnumus.",
					"vers2": "Tu esi bijis kā cietoksnis nabagam, cietoksnis bēdulim nelaimē."
				},
			2:{
				"lasijumstitle": "No Vatikāna II koncila dogmatiskās konstitūcijas par Baznīcu “Lumen gentium”",
				"lasijumaRef": "(Nr. 48)",
				"lasijumsNos": "Par svētceļojošās Baznīcas eshatoloģisko raksturu",
				"lasijumstext": "<p class='paragr'>Baznīca, kurā mēs visi esam aicināti Jēzū Kristū un kurā, pateicoties Dieva žēlastībai, iegūstam svētumu, savu piepildījumu sasniegs vienīgi Debesu godībā, kad, laikiem piepildoties, viss tiks atjaunots un kad kopā ar cilvēci arī visa radība, kas ir cieši saistīta ar cilvēku un ar viņa starpniecību virzās uz savu mērķi, Kristū sasniegs savu galīgo pilnību.</p><p class='paragr'>Jo Kristus, pacelts no zemes, visus cilvēkus pievilka pie sevis. Augšāmcēlies no mirušajiem, Viņš sūtīja apustuļiem savu dzīvinošo Garu un ar Tā starpniecību nodibināja savu Mistisko Miesu, tas ir, Baznīcu, kā vispārēju pestīšanas sakramentu. Sēdēdams pie Tēva labās rokas, Viņš nemitīgi darbojas pasaulē, lai cilvēkus vadītu uz Baznīcu, ar tās palīdzību tos arvien ciešāk vienotu ar sevi un, uzturot tos ar savu Miesu un Asinīm, darītu līdzdalīgus savā dzīvē godībā.</p><p class='paragr'>Tādējādi šī apsolītā atjaunotne, kuru gaidām, ir jau iesākusies Kristū, tā attīstās līdz ar Svētā Gara nosūtīšanu un ar Gara starpniecību turpinās Baznīcā, kur mēs ticībā mācāmies saprast arī to, kāda ir mūsu laicīgās dzīves jēga, kamēr, cerot uz nākotnē gaidāmajiem labumiem, paveicam uzdevumu, ko Tēvs mums šajā pasaulē uzticējis, un tādējādi gādājam par savu pestīšanu.</p><p class='paragr'>Tātad mēs jau esam nonākuši līdz laiku beigām, pasaules atjaunotne ir neatgriezeniski nolemta un kaut kādā ziņā tiešām nojaušama jau tagad, jo Baznīcu jau šeit, virs zemes, rotā patiess svētums, kaut arī nepilnīgs.</p><p class='paragr'>Taču līdz laikam, kad būs jaunas debesis un jauna zeme, kur mājos taisnība, svētceļojošā Baznīca savos sakramentos un institūcijās ir piederīga šim laikam, nes pārejošās pasaules atveidu un dzīvo starp radībām, kuras arvien vēl nopūšas un cieš dzemdību sāpes, gaidot Dieva bērnu atklāšanos.</p>",
				"atbildesReference":"Flp 3, 20b-21; sal. Tit 2, 12-13",
				"vers1": "Mēs gaidām Pestītāju, Kungu Jēzu Kristu.",
				"resp": "Kas pārveidos mūsu vājo miesu līdzīgu savai apskaidrotajai miesai.",
				"vers2": "Dzīvosim apdomīgi, taisnīgi un dievbijīgi šajā laikā, gaidīdami svēto cerību un lielā Dieva godības atnākšanu."
			}
		},
		3:{
			1:{
					"lasijumstitle": "No pravieša Isaja grāmatas",
					"lasijumaRef": "25, 6 – 26, 6",
					"lasijumsNos": "Dieva mielasts. Atpestīto dziesma",
					"lasijumstext": "<p class='paragr'>Pulku Kungs šajā kalnā sarīkos visām tautām bagātīgu mielastu – mielastu ar izmeklētiem ēdieniem un nobriedušu, dzidru vīnu! Šajā kalnā Viņš saplēsīs apsegu, kas klājas pār visām tautām, apklāju, kas sedz visas ciltis! Uz mūžiem Viņš iznīcinās nāvi, Kungs Dievs noslaucīs asaras no visu vaigiem, visā zemē Viņš izdzēsīs savas tautas kaunu, jo Kungs ir runājis!</p><p class='paragr'>Tajā dienā sacīs: „Redzi, šis ir mūsu Dievs, uz Viņu mēs cerējām, un Viņš mūs glābj. Kungs ir Tas, uz kuru mēs cerējām, līksmosim un priecāsimies par Viņa pestīšanu! Jo Kunga roka dusēs pār šo kalnu.” Moābs tiks samīts uz vietas, kā mēslu bedrē samin salmus! Tas izpletīs savas rokas kā peldētājs peldot, bet viņa lepnība tiks pazemota līdz ar viņa roku pūliņiem. Tavus augstos nocietinājumu mūrus Viņš nogāzīs, sagraus tos līdz zemei, līdz pat putekļiem!</p><p class='paragr'>Šajā dienā Jūdas zemē dziedās šo dziesmu: „Stipra ir mūsu pilsēta, Viņš devis mums aizsardzībai mūrus un vaļņus! Atveriet vārtus, lai ienāk taisnīga tauta, kas sargā ticību! Kas ir nelokāms savā apņēmībā, to Tu sargāsi mierā, jo viņš paļaujas uz Tevi.</p><p class='paragr'>Paļaujieties uz Kungu mūžam, jo Kungs ir mūžīga klints! Viņš pazemojis tos, kas dzīvo augstumos, vareno pilsētu noliecis līdz pašai zemei, nometis pīšļos! Nu to samīdīs kājas – nabagu pēdas un trūkumcietēju soļi!”</p>",
					"atbildesReference":"Atkl 21, 3; Is 25, 8",
					"vers1": "Es dzirdēju skaļu balsi runājam no troņa: “Lūk, Dieva mājoklis pie cilvēkiem, un Viņš dzīvos pie tiem.",
					"resp": "Un tie būs Viņa tauta, un pats Dievs būs pie viņiem – viņu Dievs.",
					"vers2": "Kungs Dievs satrieks nāvi uz visiem laikiem un noslaucīs asaras no ikviena vaiga."
				},
			2:{
				"lasijumstitle": "No svētā Augustīna, bīskapa, psalmu skaidrojumiem",
				"lasijumaRef": "(In ps. 109, 1-3: CCL 40, 1601-1603)" + ai('no latīņu val.'),
				"lasijumsNos": "Dieva apsolījumi mums tiek doti caur Dēlu",
				"lasijumstext": "<p class='paragr'>Dievs ir noteicis laiku saviem apsolījumiem un laiku apsolītā piepildīšanai.</p><p class='paragr'>Apsolījumu laiks bija no praviešu laikiem līdz Jānim Kristītājam, bet no viņa laika līdz pat beigām ir apsolījumu piepildīšanās laiks.</p><p class='paragr'>Uzticīgs ir Dievs, kas sevi darījis par mūsu parādnieku, nevis kaut ko no mums saņemdams, bet tik daudz mums apsolīdams. Ar apsolījumu vien Viņam nepietika, Viņš vēlējās sevi saistīt arī rakstiski, it kā izsniegdams mums savu apsolījumu parādzīmi, lai, kad Viņš sāktu pildīt apsolīto, mēs rakstītajos apsolījumos varētu saskatīt to piepildīšanās secību. Tātad pravietojumu laiks, kā jau vairākkārt esam sacījuši, bija apsolījumu iepriekšējas pasludināšanas laiks.</p><p class='paragr'>Viņš apsolīja mūžīgo pestīšanu un svētlaimīgu dzīvi kopā ar eņģeļiem bez gala, neiznīcīgu mantojumu, mūžīgu godību, sava vaiga prieku, savas svētnīcas mājokli debesīs un pēc augšāmcelšanās no mirušajiem – vairs nekādu baiļu no nāves. Šis ir Viņa galīgais apsolījums, uz kuru vērstas visas mūsu ilgas un kuru sasnieguši mēs vairs neko nemeklēsim un neko vairāk neprasīsim. Taču arī to, kādā secībā nonāksim līdz šim galamērķim, Viņš nav noklusējis savos apsolījumos un pravietojumos.</p><p class='paragr'>Jo cilvēkiem Viņš apsolīja līdzdalību dievišķībā, mirstīgajiem – nemirstību, grēciniekiem – attaisnošanu, atstumtajiem – pagodināšanu.</p><p class='paragr'>Tomēr, brāļi, tā kā cilvēkiem šķita neticams tas, ko Dievs apsolīja, proti, ka no šīs mirstības, iznīcības, zemiskuma, nespēka, putekļiem un pelniem cilvēki kļūs līdzīgi Dieva eņģeļiem, Viņš ne tikai rakstiski apliecināja savus apsolījumus cilvēkiem, lai tie ticētu, bet arī iecēla savas uzticības Vidutāju – nevis kādu valdnieku, eņģeli vai erceņģeli, bet savu vienīgo Dēlu, lai caur pašu savu Dēlu mums gan parādītu, gan dāvātu ceļu, pa kuru Viņš mūs aizvedīs līdz apsolītajam galamērķim.</p><p class='paragr'>Jo Dievam nepietika ar to, ka Viņš savu Dēlu darītu par ceļa rādītāju. Viņš darīja pašu Dēlu par Ceļu, lai tu Viņa vadībā ietu pa ceļu, kuru Viņš iet un kas ir Viņš pats.</p><p class='paragr'>Tātad Dieva vienīgajam Dēlam bija jānāk pie cilvēkiem, jāpieņem cilvēka daba un, pateicoties pieņemtajai dabai, jākļūst par cilvēku, jāmirst, jāaugšāmceļas, jāuzkāpj debesīs, jāsēž pie Tēva labās rokas un tautās jāpiepilda apsolītais. Kad Viņš būs piepildījis savus apsolījumus tautās, Viņam būs jāpiepilda arī tas, ka Viņš atkal nāks, prasīs norēķinu par to, ko bija dāvājis, nošķirs dusmu traukus no žēlsirdības traukiem, bezdievīgajiem atmaksās to, ar ko bija tiem draudējis, bet taisnīgajiem dāvās to, ko bija apsolījis.</p><p class='paragr'>Tādēļ par to visu vajadzēja pravietot, to iepriekš pasludināt un darīt zināmu kā gaidāmu notikumu, lai Viņa pēkšņā atnākšana neizraisītu izbailes, bet Viņš tiktu gaidīts ticībā.</p>",
				"atbildesReference":"Mih 7, 19; Apd 10, 43",
				"vers1": "Mūsu Dievs atgriezīsies un iežēlosies par mums.",
				"resp": "Viņš samīs mūsu noziegumus un visus mūsu grēkus iemetīs jūras dziļumos.",
				"vers2": "Par Viņu liecina visi pravieši, ka ikviens, kas tic Viņam, saņem Viņa vārdā grēku piedošanu."
			}
		},
		4:{
			1:{
					"lasijumstitle": "No pravieša Isaja grāmatas",
					"lasijumaRef": "26, 7-21",
					"lasijumsNos": "Taisnīgo dziesma. Augšāmcelšanās apsolījums",
					"lasijumstext": "<p class='paragr'>Taisnīgā taka ir līdzena, Tu nolīdzini taisnīgā ceļu! Arī ejot pa Tavu spriedumu ceļu, Kungs, mēs ceram uz Tevi, mūsu dvēsele ilgojas pēc Tava vārda un Tavas piemiņas. Mana dvēsele ilgojas pēc Tevis naktī, un mans gars dziļi manī Tevi meklē, jo, kad Tavi spriedumi atklājas virs zemes, pasaules iedzīvotāji mācās taisnību.</p><p class='paragr'>Kaut arī ļaundarim tiek parādīta žēlsirdība, viņš nemācās taisnību, taisnības zemē viņš rīkojas netaisnīgi un neredz Kunga varenību! Kungs, Tava roka ir pacelta, bet viņi to neredz. Lai viņi ierauga Tavu dedzību par savu tautu un paliek kaunā, lai Tavu ienaidnieku uguns aprij viņus pašus!</p><p class='paragr'>Kungs, Tu dāvāsi mums mieru, jo visus mūsu darbus Tu esi paveicis mūsu labā. Kungs, mūsu Dievs, pār mums ir valdījuši arī citi kungi, bet vienīgi Tev mēs uzticamies un pieminam Tavu vārdu! Mirušie vairs neatdzīvosies, mirušo ēnas vairs necelsies, jo Tu viņus sodīji un iznīcināji, Tu izdeldēji visu viņu piemiņu! Tu vairoji tautu, Kungs, Tu vairoji tautu un tiki pagodināts, Tu paplašināji visas zemes robežas!</p><p class='paragr'>Kungs, nelaimē viņi meklēja Tevi, viņi izlēja savas lūgšanas, kad Tu viņus pārmācīji. Kā sieviete, kurai tuvojas dzemdību laiks, lokās un kliedz sāpēs, tādi mēs bijām Tava vaiga priekšā, Kungs! Mēs ieņēmām bērnu, cietām dzemdību sāpes, bet dzemdējām vienīgi vēju. Mēs nenesām zemei pestīšanu, un pasaulē nepiedzima jauni iemītnieki!</p><p class='paragr'>Tavi mirušie atdzīvosies, mani nogalinātie augšāmcelsies! Mostieties un gavilējiet, jūs, kas mītat pīšļos, jo Tava rasa ir gaismas rasa, un zeme atkal cels gaismā savus mirušos!</p><p class='paragr'>Ej, mana tauta, ieej savās istabās un aizver aiz sevis durvis, paslēpies uz īsu brīdi, līdz pāries dusmas. Jo, redzi, Kungs nāk no sava mājokļa, lai sodītu zemes iemītniekus par viņu vainu. Tad zeme atklās uz tās izlietās asinis un vairs neslēps savus nogalinātos.</p>",
					"atbildesReference":"sal. Is 26, 19; Dan 12, 2",
					"vers1": "Mostieties un slavējiet jūs, kas guļat putekļos.",
					"resp": "Jo Kunga rasa ir gaismas rasa.",
					"vers2": "Daudzi no tiem, kas guļ zemes putekļos, uzmodīsies."
				},
			2:{
				"lasijumstitle": "No svētā Pētera Hrizologa, bīskapa, sprediķiem",
				"lasijumaRef": "(Sermo 147: PL 52, 594-595)" + ai('no latīņu val.'),
				"lasijumsNos": "Mīlestība ilgojas redzēt Dievu",
				"lasijumstext": "<p class='paragr'>Redzēdams, ka bailes satricina pasauli, Dievs tūlīt sāk darboties, lai mīlestībā to atgrieztu pie sevis, ar žēlastību aicinātu, mīlestībā paturētu un ar maigumu sev piesaistītu.</p><p class='paragr'>Tādēļ Dievs ar soda plūdiem šķīstī ļaunumā dziļi iegrimušo zemi un aicina Noasu kļūt par jaunas pasaules tēvu. Viņš to iedrošina ar laipniem vārdiem, ļauj tam paļauties uz savu tuvību, tēvišķi pamāca par tagadni un ar savu žēlastību mierina par nākotni. Viņš vairs nepavēl, bet, pats piedaloties darbā, kopā ar Noasu vienā šķirstā ietver visas nākamās pasaules aizmetni, lai sadraudzības mīlestība kliedētu verdziskās bailes un kopīgā mīlestībā tiktu saglabāts tas, kas kopīgiem spēkiem bija izglābts.</p><p class='paragr'>Tādēļ Dievs aicina Ābrahamu no pagānu vidus, piešķir viņam diženāku vārdu, dara viņu par ticības tēvu, pavada ceļā, sargā svešinieku vidū, apvelta ar bagātībām, godina ar uzvarām, saista ar apsolījumiem, pasargā no netaisnības, iepriecina ar savu viesmīlību un brīnumainā kārtā dāvā pēcnācēju, uz kuru vairs nebija cerību, lai Ābrahams, saņēmis tik daudz labumu un dievišķās mīlestības salduma pievilkts, mācītos Dievu mīlēt, nevis no Viņa baidīties, un godinātu Viņu mīlestībā, nevis bailēs.</p><p class='paragr'>Tādēļ Dievs mierina bēgošo Jēkabu sapnī, izaicina viņu uz cīņu, kad tas atgriežas, un cieši satver viņu cīkstoņa apskāvienā, lai Jēkabs mīlētu To, kurš viņu aicinājis uz cīņu, nevis baidītos no Viņa.</p><p class='paragr'>Tādēļ Dievs tēva balsī aicina Mozu, uzrunā viņu ar tēvišķu mīlestību un aicina kļūt par savas tautas atbrīvotāju.</p><p class='paragr'>Bet, kad ar visu iepriekš minēto Dievs bija iededzis cilvēku sirdīs dievišķās mīlestības liesmu un Dieva mīlestības reibums bija pārņēmis visas viņu maņas, cilvēki ar mīlestības ievainotu sirdi sāka ilgoties redzēt Dievu paši savām miesas acīm.</p><p class='paragr'>Kā gan ierobežotais cilvēka skatiens varētu aptvert Dievu, kuru nespēj aptvert visa pasaule? Taču mīlestības likums neraugās, kas notiks, kam būtu jānotiek un kas ir iespējams. Mīlestība nevadās pēc spriedumiem, nepakļaujas prāta apsvērumiem un nepazīst robežu. Mīlestību nemierina apziņa, ka kaut kas nav iespējams, un tā nerod atvieglojumu apziņā, ka kaut kas ir grūti sasniedzams.</p><p class='paragr'>Ja mīlestība nesasniedz to, pēc kā ilgojas, tā pazudina mīlētāju. Tādēļ tā dodas turp, kurp to ved, nevis turp, kurp tai vajadzētu doties. Mīlestība dzemdē kāri, uzliesmo kvēlē un savā dedzībā tiecas pat pēc tā, kas nav atļauts. Un ko vēl lai saka?</p><p class='paragr'>Mīlestība nespēj iztikt, neredzot to, ko mīl. Tādēļ visi svētie uzskatīja par mazvērtīgiem visus savus nopelnus, ja vien viņi nevarēja redzēt Kungu.</p><p class='paragr'>Tādēļ mīlestībai, kas ilgojas redzēt Dievu, kaut arī tai trūkst apdomības, tomēr piemīt dievbijīga dedzība.</p><p class='paragr'>Tādēļ Mozus uzdrošinās sacīt: „Ja esmu atradis žēlastību Tavā priekšā, parādi man savu vaigu.”</p><p class='paragr'>Tādēļ arī kāds cits saka: „Parādi savu vaigu.” Visbeidzot, šī paša iemesla dēļ arī pagāni darināja sev dievekļus, lai pat savos maldos savām acīm varētu redzēt to, ko viņi pielūdza.</p><p class='paragr'></p>",
				"atbildesReference":"sal. Is 66, 13; 1 Ķēn 11, 36; Is 66, 14; 46, 13",
				"vers1": "“Kā māte mierina savus bērnus, tā Es jūs mierināšu,” saka Kungs, “un no Jeruzalemes – pilsētas, ko Es izvēlējos, nāks jums palīdzība.”",
				"resp": "Un jūs to redzēsiet, un jūsu sirds priecāsies.",
				"vers2": "Es došu Sionai glābiņu, un Izraēlim – savu godību."
			}
		},
		5:{
			1:{
				"lasijumstitle": "No pravieša Isaja grāmatas",
				"lasijumaRef": "27, 1-13",
				"lasijumsNos": "Kunga vīnadārzs atkal tiek kopts",
				"lasijumstext": "<p class='paragr'>Tajā dienā Kungs ar savu smago, lielo un stipro zobenu piemeklēs leviatānu, žiglo čūsku, leviatānu, līkumaino čūsku, un nonāvēs jūras nezvēru!</p><p class='paragr'>Tajā dienā dziediet par jauko vīnadārzu! Es, Kungs, to sargāju, ik brīdi to laistu, lai neviens tam nenodarītu pāri, es to sargāju dienu un nakti.</p><p class='paragr'>Manī nav dusmu! Ja tur sadīgtu dadži un ērkšķi, es dotos pret tiem cīņā un tos visus sadedzinātu, ja vien tie nemeklētu patvērumu pie manis, lai noslēgtu mieru ar mani, lai noslēgtu mieru ar mani!</p><p class='paragr'>Nākamajās dienās Jēkabs laidīs saknes, Izraēlis ziedēs un plauks, un visa zeme pildīsies augļiem! Vai Kungs viņu sita tā, kā sita tos, kas viņu sita? Vai viņš tika nokauts tāpat kā tie, kas viņu kāva? Ar mēru Tu viņu sodīji, viņu padzīdams, Tu viņu aizdzini ar savu bargo vēju dienā, kad pūta austrumvējš!</p><p class='paragr'>Tādēļ Jēkaba vaina tiks piedota, un viņa grēka dzēšanas auglis būs šāds: visus altāra akmeņus viņš sadrupinās kā kaļķakmeņus, un vairs netiks uzslietas ašēras un saules stabi!</p><p class='paragr'>Nocietinātā pilsēta nu ir vientuļa, mājvieta atstāta un pamesta kā tuksnesis. Tur ganās teļi, tur tie atguļas un apgrauž zarus! Kad zari nokalst, tos nolauž, un sievietes nāk tos dedzināt. Jo šī ir tauta bez saprašanas, tādēļ tās Radītājs to nežēlos, un Tas, kurš to veidojis, nebūs tai žēlsirdīgs!</p><p class='paragr'>Tā būs tajā dienā – Kungs izkuls vārpas no Eifratas līdz Ēģiptes strautam, un jūs tiksiet sapulcināti pa vienam vien, Izraēļa dēli!</p><p class='paragr'>Tā būs tajā dienā – atskanēs varena raga skaņa, tad atgriezīsies Asīrijas zemē zudušie un Ēģiptes zemē izklīdinātie un pielūgs Kungu svētajā kalnā Jeruzalemē!</p>",
				"atbildesReference":"sal. Mt 24, 31; Is 27, 13",
				"vers1": "Kungs izsūtīs savus eņģeļus ar varenu bazūnes skaņu.",
				"resp": "Un eņģeļi sapulcinās Viņa izredzētos no četriem vējiem, no vienas debesu malas līdz otrai.",
				"vers2": "Un tie nāks un pielūgs Kungu svētajā kalnā Jeruzalemē."
			},
			2:{
				"lasijumstitle": "No svētā Ireneja, bīskapa, traktāta „Pret herēzijām”",
				"lasijumaRef": "(Lib. 5, 19, 1; 20, 2; 21, 1: SCh 153, 248-250. 260-264)" + ai('no latīņu val.'),
				"lasijumsNos": "Par Ievu un Mariju",
				"lasijumstext": "<p class='paragr'>Kungs redzamā veidā nāca savā radībā, un Viņu nesa paša radība, kuru Viņš pats uztur. Ar savu paklausību pie krusta koka Viņš izlaboja nepaklausību pie paradīzes koka. Maldināšanu, kurai bija padevusies jaunava Ieva, jau būdama saderināta ar vīru, atcēla patiesība, ko eņģelis kā Labo vēsti pasludināja Jaunavai Marijai, kura jau bija saistīta ar vīru.</p><p class='paragr'>Jo, tāpat kā Ieva ar eņģeļa vārdiem tika pievilta, lai bēgtu no Dieva, pārkāpdama Viņa vārdu, tā Marija ar eņģeļa vārdiem saņēma Labo vēsti, lai nestu Dievu, paklausīdama Viņa vārdam. Un, tāpat kā Ieva tika pamudināta nepaklausīt Dievam, tā Marija tika pārliecināta paklausīt Dievam, lai Jaunava Marija kļūtu par jaunavas Ievas aizstāvi.</p><p class='paragr'>Tātad Kristus visu apvienoja sevī, kļūdams par visa Galvu. Viņš pieteica karu mūsu ienaidniekam, satrieca to, kurš iesākumā Ādamā mūs bija sagūstījis, un samina tā galvu, kā lasām Radīšanas grāmatā, kur Dievs saka čūskai: „Es celšu ienaidu starp tevi un sievieti, starp tavu dzimumu un viņas dzimumu; viņš samīs tev galvu, bet tu iekodīsi viņam papēdī.”</p><p class='paragr'>Jau toreiz tika pasludināts, ka čūskas galvu samīs Tas, kuram bija jāpiedzimst no Jaunavas sievietes Ādama līdzībā. Viņš ir tas pēcnācējs, par kuru apustulis vēstulē galatiešiem saka, ka darbu likums tika dots, līdz nāktu pēcnācējs, kuram bija dots apsolījums.</p><p class='paragr'>Vēl skaidrāk apustulis to izsaka tajā pašā vēstulē, sacīdams: „Kad piepildījās laiks, Dievs sūtīja savu Dēlu, dzimušu no sievietes.” Jo ienaidnieks nebūtu taisnīgi uzvarēts, ja Tas, kurš viņu uzvarēja, nebūtu no sievietes dzimis cilvēks. Tieši caur sievieti ienaidnieks iesākumā ieguva varu pār cilvēku, nostādamies pret viņu.</p><p class='paragr'>Tādēļ arī Kungs sevi sauc par Cilvēka Dēlu, sevī apvienodams to pirmo cilvēku, no kura tika veidota sieviete, lai, tāpat kā caur uzvarēto cilvēku mūsu cilvēce nonāca nāvē, tā caur cilvēku, kurš guva uzvaru, mēs atkal paceltos dzīvībā.</p>",
				"atbildesReference":"sal. Lk 1, 26.27.30.31.32",
				"vers1": "Eņģelis Gabriēls tika sūtīts pie Jaunavas Marijas, kas bija saderināta ar Jāzepu, lai paziņotu viņai vēsti; un Jaunava izbijās no gaismas. “Nebīsties, Marija, jo Tu esi atradusi žēlastību pie Kunga!”",
				"resp": "Redzi, Tu ieņemsi un dzemdēsi, un Viņu sauks par Visaugstā Dēlu.",
				"vers2": "Kungs Dievs dos Viņam Viņa tēva Dāvida troni, un Viņš valdīs pār Jēkaba namu mūžīgi."
			}
		},
		6:{
			1:{
					"lasijumstitle": "No pravieša Isaja grāmatas",
					"lasijumaRef": "29, 1-8",
					"lasijumsNos": "Dieva tiesa pār Jeruzalemi",
					"lasijumstext": "<p class='paragr'>Bēdas tev, Ariēla, Ariēla, pilsēta, kurā apmetās Dāvids! Lieciet gadu pie gada, lai aizrit svētki pēc svētkiem! Es apspiedīšu Ariēlu, tur celsies vaidi un gaudas, tā kļūs man par Dieva lauvu! Es apmetīšos tev visapkārt, aplenkšu tevi ar torņiem un celšu ap tevi aplenkuma vaļņus!</p><p class='paragr'>Tu tiksi pazemota un runāsi no zemes, tikko dzirdami no pīšļiem skanēs tavi vārdi. Tava balss nāks no zemes kā rēga balss, no pīšļiem atskanēs tavi čuksti. Svešinieku pulks būs kā sīki putekļi, varmāku pulks – kā vēja nestas pelavas.</p><p class='paragr'>Bet tas notiks pēkšņi – Pulku Kungs tevi piemeklēs ar pērkonu, zemestrīci un varenu dārdoņu, ar viesuli, vētru un aprijošas uguns liesmām! Kā sapnis, kā nakts redzējums būs visu to tautu pulks, kas cīnās pret Ariēlu, kas uzbrūk tās nocietinājumiem un to apspiež. Kā izsalkušais sapņo, ka ēd, bet pamostas tukšā dūšā, kā izslāpušais sapņo, ka dzer, bet pamostas noguris un joprojām izslāpis, tā būs ar visu to tautu pulku, kas cīnīsies pret Sionas kalnu!</p>",
					"atbildesReference":"Is 54, 4; 29, 5.6.7",
					"vers1": "Nebīsties, Jeruzaleme, jo tu nepaliksi kaunā.",
					"resp": "Kad debespulku Kungs tevi apmeklēs.",
					"vers2": "Un visu tautu pulks, kas karo pret tevi, būs kā sapnis nakts parādībā."
				},
			2:{
				"lasijumstitle": "No svētīgā Īzaka, Stellas klostera abata, sprediķiem",
				"lasijumaRef": "(Sermo 51: PL 194, 1862-1863.1865)" + ai('no latīņu val.'),
				"lasijumsNos": "Par Mariju un Baznīcu",
				"lasijumstext": "<p class='paragr'>Dieva Dēls ir pirmdzimtais daudzu brāļu vidū. Lai gan pēc savas dabas Viņš ir viendzimušais, ar savu žēlastību Viņš ir vienojis ar sevi daudzus, lai tie ar Viņu būtu viens. Jo tiem, kas Viņu uzņem, Viņš ir devis varu kļūt par Dieva bērniem.</p><p class='paragr'>Tātad, kļūdams par Cilvēka Dēlu, Viņš daudzus darīja par Dieva bērniem. Būdams vienīgais Dēls, ar savu mīlestību un spēku Viņš ir vienojis ar sevi daudzus: lai gan pēc miesīgās dzimšanas viņi ir daudzi, dievišķajā atdzimšanā viņi ar Viņu ir viens.</p><p class='paragr'>Kristus visā savā pilnībā – Galva un Miesa – ir viens un vienīgs. Debesīs Viņš ir viena Dieva vienīgais Dēls, bet virs zemes – vienas mātes vienīgais Dēls; un tomēr ir daudzi dēli un viens Dēls. Tāpat kā Galva un Miesas locekļi ir viens Dēls un daudzi dēli, tā arī Marija un Baznīca ir viena māte un daudzas mātes, viena jaunava un daudzas jaunavas.</p><p class='paragr'>Abas ir mātes, abas ir jaunavas; abas ieņem no viena un tā paša Gara bez miesīgas iekāres, abas bez grēka dzemdē bērnus Dievam Tēvam. Viena, pati būdama bez grēka, dzemdēja Miesai Galvu, otra, saņēmusi visu grēku piedošanu, dzemdēja Galvai Miesu. Abas ir Kristus mātes, tomēr neviena bez otras nevar dzemdēt Kristu visā Viņa pilnībā.</p><p class='paragr'>Tādēļ Dieva iedvesmotajos Rakstos tas, kas vispārīgi sacīts par jaunavu un māti Baznīcu, īpaši attiecināms uz Jaunavu Mariju, savukārt tas, kas īpaši sacīts par Jaunavu un Māti Mariju, pamatoti vispārīgā nozīmē attiecināms uz jaunavu un māti Baznīcu. Un, kad tiek runāts par vienu no tām, sacītais gandrīz vienlīdz attiecināms uz abām.</p><p class='paragr'>Arī katra ticīgā dvēsele savā veidā ir Dieva Vārda līgava, Kristus māte, meita un māsa, jaunava un auglīga māte. Tātad pati Dieva Gudrība, kas ir Tēva Vārds, to vispārīgi saka par Baznīcu, īpaši par Mariju un atsevišķi par katru ticīgo dvēseli.</p><p class='paragr'>Tādēļ tālāk ir sacīts: „Un es mājošu Kunga mantojumā.” Jo Kunga mantojums vispārīgā nozīmē ir Baznīca, īpašā nozīmē – Marija, bet atsevišķi – katra ticīgā dvēsele. Marijas klēpī Kristus mājoja deviņus mēnešus, Baznīcas ticībā Viņš mājos līdz pasaules beigām, bet ticīgās dvēseles atziņā un mīlestībā – uz mūžu mūžiem.</p>",
				"atbildesReference":"Lev 26, 11-12; 2 Kor 6, 16",
				"vers1": "Es uzsliešu savu telti jūsu vidū, un mana dvēsele no jums nenovērsīsies.",
				"resp": "Es staigāšu jūsu vidū un Es būšu jūsu Dievs, un jūs būsiet mana tauta.",
				"vers2": "Jūs esat dzīvā Dieva svētnīca, kā Dievs to saka."
			}
		}
	},
	3: {// nav 4 un 5
		0:{
			1:{
					"lasijumstitle": "No pravieša Isaja grāmatas",
					"lasijumaRef": "29, 13-24",
					"lasijumsNos": "Kunga spriedums",
					"lasijumstext": "<p class='paragr'>Tā saka Kungs: “Tādēļ ka šī tauta man tuvojas tikai ar muti un godā mani tikai ar lūpām, bet sirds tiem tālu no manis, un bijība pret mani tiem tikai samācīts cilvēku bauslis, tādēļ, redzi, es šai tautā vēl darīšu brīnumu brīnumus, ies gudro gudrība postā, un prāts no saprātīgajiem slēpsies!”</p><p class='paragr'>Vai! tiem, kas savus nodomus slēpj no Kunga jo dziļi, tumsā to darbi, un viņi saka: “Kurš mūs ieraudzīs, kurš mūs pazīs!”</p><p class='paragr'>Jūs, visa sagrozītāji! Vai tad māls uzskatāms par tā veidotāju, vai tad darinājums par savu darinātāju saka: viņš mani nav taisījis! Vai veidotais saka par savu veidotāju: viņš nekā nesaprot!?</p><p class='paragr'>Vēl tikai mirklis – un Lebanons kļūs par auglīgu dārzu, bet auglīgu dārzu turēs par mežu! Tajā dienā kurlie dzirdēs grāmatas vārdus, no dziļas krēslas un tumsības raudzīsies aklo acis!</p><p class='paragr'>Nelaimīgie priekā piepulcēsies Kungam, un nabaga ļaudis līksmos par Israēla Svēto – varmākas būs prom, vairs nebūs izsmējēju, iznīdēti būs visi, kas dara netaisnību, kas cilvēku apgrēcina ar vārdiem, kas uzglūn vārtos tam, kas spriež tiesu, un ar niekiem novērš taisno!</p><p class='paragr'>Tādēļ Kungs, kas izpirka Ābrahāmu, tā saka Jēkaba namam: “Tagad Jēkabs vairs nebūs kaunā, nu viņa vaigs vairs nenobālēs! Kad viņš un viņa pēcnācēji ieraudzīs manu roku darbus pie sevis, tie svētīs manu vārdu, tie svētīs Jēkaba Svēto un bīsies Israēla Dieva. Tad maldu gari zināsies saprašanu un kurnētāji pieņems mācību!”</p>",
					"atbildesReference":"Is 29, 18.19; sal. Mt 11, 4.5",
					"vers1": "Tajā dienā arī kurlie dzirdēs grāmatas vārdus un aklo acis raudzīsies ārā no krēslas un tumsas.",
					"resp": "Un visnabadzīgākie starp ļaudīm gavilēs Izraēļa Svētajā.",
					"vers2": "Aizgājuši ziņojiet Jānim, ko jūs dzirdat un redzat: aklie top redzīgi, klibie staigā, kurlie dzird, nabagiem tiek sludināts Evaņģēlijs."
				},
			2:{
				"lasijumstitle": "No svētā Augustīna, bīskapa, sprediķiem",
				"lasijumaRef": "(Sermo 293, 3: PL 38, 1328-1329)" + ai('no latīņu val.'),
				"lasijumsNos": "Jānis ir balss, Kristus – Vārds",
				"lasijumstext": "<p class='paragr'>Jānis ir balss, bet Kungs iesākumā bija Vārds. Jānis ir balss, kas skan noteiktu laiku, bet Kristus ir mūžīgais Vārds, kas bija iesākumā.</p><p class='paragr'>Atņem vārdam tā nozīmi – kas gan paliek no balss? Ja tajā nav jēgas, tā ir tikai tukša skaņa. Balss bez vārda sasniedz ausi, bet neceļ sirdi.</p><p class='paragr'>Apdomāsim, kā mūsu sirdī rodas izpratne. Kad pārdomāju, ko gribu sacīt, vārds jau ir manā sirdī; bet, vēlēdamies tevi uzrunāt, es meklēju veidu, kā tas, kas jau ir manā sirdī, nonāktu arī tavā sirdī.</p><p class='paragr'>Meklēdams veidu, kā vārds, kas jau ir manā sirdī, varētu sasniegt tevi un iemājot tavā sirdī, es izmantoju balsi un ar tās palīdzību tevi uzrunāju. Balss skaņa ļauj tev uztvert vārda nozīmi, un, kad tā tev ir darījusi saprotamu vārda nozīmi, pati skaņa izgaist, bet vārds, ko skaņa tev ir nodevusi, jau ir tavā sirdī, neatstājot arī manējo.</p><p class='paragr'>Vai tev nešķiet, ka pati skaņa, nodevusi tev vārdu, it kā saka: „Viņam vajag augt, bet man – mazināties.” Balss skaņa ir atskanējusi, lai izpildītu savu uzdevumu, un nu tā ir apklususi, sacīdama: „Mans prieks ir pilnīgs.” Paturēsim vārdu un nezaudēsim to, ko esam uztvēruši savā sirdī.</p><p class='paragr'>Vai vēlies pārliecināties, ka balss izgaist, bet Vārda dievišķība paliek? Kur tagad ir Jāņa kristība? Viņš kristīja un aizgāja. Bet Kristus kristība joprojām tiek sniegta. Mēs visi ticam Kristum un ceram uz pestīšanu Kristū – tieši to pasludināja balss.</p><p class='paragr'>Tā kā balsi ir grūti atšķirt no vārda, arī pats Jānis tika uzskatīts par Kristu. Balss tika uzskatīta par Vārdu, bet balss to noliedza, lai nenodarītu pāri Vārdam. „Es neesmu Kristus, neesmu Elijs, neesmu pravietis.” „Kas tad tu esi?” viņam jautāja. „Es esmu saucēja balss tuksnesī: sagatavojiet Kunga ceļu.” Saucēja balss tuksnesī ir balss, kas pārtrauc klusumu. „Sagatavojiet Kunga ceļu,” it kā viņš sacītu: es saucu, lai Viņu ievestu jūsu sirdīs, bet Viņš neienāks tajās, ja jūs nesagatavosiet Viņam ceļu.</p><p class='paragr'>Ko gan nozīmē „sagatavojiet ceļu”, ja ne – pienācīgi lūdzieties? Ko nozīmē „sagatavojiet ceļu”, ja ne – esiet pazemīgi savās domās? Mācieties pazemību no paša Jāņa. Kad viņu uzskata par Kristu, viņš noliedz, ka būtu tas, par ko viņu uzskata, un neizmanto citu maldus savai godināšanai.</p><p class='paragr'>Ja viņš būtu sacījis, ka ir Kristus, viņam viegli noticētu tie, kuri tam jau ticēja, vēl pirms viņš būtu to sacījis.</p><p class='paragr'>Taču viņš to nesacīja: viņš apzinājās, kas ir, nošķīra sevi no Kristus un pazemojās. Viņš zināja, kur rodama viņa pestīšana, apzinājās, ka ir tikai gaismeklis, un baidījās, ka lepnības vējš to varētu nodzēst.</p>",
				"atbildesReference":"Jņ 3, 30; 1, 15.27; Mk 1, 8",
				"vers1": "Viņam jāaug, bet man jākļūst mazākam. Tas, kurš nāks pēc manis, bija pirms manis.",
				"resp": "Viņam es neesmu cienīgs atraisīt sandaļu siksnas.",
				"vers2": "Es jūs kristīju ar ūdeni, bet Viņš jūs kristīs ar Svēto Garu."
			}
		},
		1:{
			1:{
					"lasijumstitle": "No pravieša Isaja grāmatas",
					"lasijumaRef": "30, 18-26",
					"lasijumsNos": "Gaidāmās svētlaimes apsolījums",
					"lasijumstext": "<p class='paragr'>Kungs gaida, lai jūs apžēlotu, tādēļ Viņš ceļas, lai būtu jums žēlsirdīgs, jo Kungs ir taisnīgas tiesas Dievs. Svētīgi visi, kas cer uz Viņu!</p><p class='paragr'>Sionas tauta, kas mājo Jeruzalemē, tev vairs nebūs jāraud! Viņš noteikti apžēlosies par tevi, kad tu sauksi pēc palīdzības. Tiklīdz Viņš tevi sadzirdēs, tūdaļ atbildēs.</p><p class='paragr'>Kungs jums dos ciešanu maizi un apspiestības ūdeni, bet tavs Skolotājs vairs neslēpsies, un tu savām acīm redzēsi savu Skolotāju. Kad tu novirzīsies pa labi vai pa kreisi, tavas ausis dzirdēs aiz muguras balsi sakām: „Šis ir ceļš, ejiet pa to!”</p><p class='paragr'>Tad tu apgānīsi savus ar sudrabu pārklātos tēlus un ar zeltu rotātos elku tēlus, tu tos aizmetīsi kā nešķīstību un sacīsi tiem: „Prom!”</p><p class='paragr'>Viņš dos lietu sēklai, ko būsi iesējis zemē, un maize no zemes augļiem būs bagātīga un sātīga. Tajā dienā tavi ganāmpulki ganīsies plašās ganībās. Vērši un ēzeļi, kas apstrādā zemi, ēdīs barības maisījumu, kas vētīts ar liekšķeri un vētījamo dakšu.</p><p class='paragr'>Uz katra augsta kalna un katra pakalna plūdīs ūdens straumes lielās kaujas dienā, kad sagāzīsies torņi.</p><p class='paragr'>Mēness gaisma būs kā saules gaisma, bet saules gaisma būs septiņreiz spožāka, kā septiņu dienu gaisma, dienā, kad Kungs pārsies savas tautas brūces un dziedēs ievainojumus, ko pats tai bija nodarījis.</p>",
					"atbildesReference":"sal. Is 30, 26. 18; Ps 28 (27), 14",
					"vers1": "Tajā dienā Kungs pārsies savas tautas brūces, un tiesas Dievs dziedēs tai cirtienus, ko bija sitis.",
					"resp": "Svētīgi visi, kas gaida Viņu.",
					"vers2": "Gaidi uz Kungu un esi drosmīgs, esi stiprs savā sirdī un paļaujies uz Kungu."
				},
			2:{
				"lasijumstitle": "No Vilhelma, svētā Teodorika klostera abata, traktāta „Par Dieva kontemplāciju”",
				"lasijumaRef": "(Nn. 9-11: SCh 61, 90-96)" + ai(),
				"lasijumsNos": "Viņš pirmais mūs iemīlēja",
				"lasijumstext": "<p class='paragr'>Patiesi, Tu vienīgais esi Kungs. Tava valdīšana pār mums nozīmē mūsu pestīšanu, un mūsu kalpošana Tev nav nekas cits kā Tevis dāvātās pestīšanas saņemšana.</p><p class='paragr'>Kāda gan ir Tava pestīšana, ak, Kungs, no kura nāk pestīšana un kura svētība ir pār Tavu tautu, ja ne tas, ka no Tevis saņemam dāvanu mīlēt Tevi un būt Tevis mīlētiem?</p><p class='paragr'>Tādēļ, Kungs, Tu vēlējies, lai Tavas labās rokas Dēls, Cilvēks, kuru Tu sev esi stiprinājis, tiktu saukts par Jēzu, tas ir, Pestītāju, jo Viņš atpestīs savu tautu no tās grēkiem, un nav neviena cita, kurā būtu pestīšana. Viņš mums mācīja mīlēt Viņu pašu, pirmais mūs mīlēdams līdz pat krusta nāvei. Ar savu mīlestību Viņš modināja mūsos mīlestību pret Viņu, kas pirmais mūs mīlēja līdz galam.</p><p class='paragr'>Patiesi, tā tas ir: Tu pirmais mūs mīlēji, lai mēs Tevi mīlētu. Ne tādēļ, ka Tev būtu vajadzīga mūsu mīlestība, bet tādēļ, ka mēs nevarētu būt tādi, kādiem Tu mūs esi radījis, ja Tevi nemīlētu.</p><p class='paragr'>Tādēļ daudzkārt un dažādos veidos senāk runājis uz tēviem caur praviešiem, šajās pēdējās dienās Tu esi runājis uz mums caur Dēlu, caur savu Vārdu, ar kuru tika radītas debesis un ar kura mutes dvašu – viss to pulks.</p><p class='paragr'>Runādams uz mums caur savu Dēlu, Tu atklāji, cik ļoti un kādā veidā esi mūs mīlējis. Tu nesaudzēji savu Dēlu, bet atdevi Viņu par mums visiem. Arī Viņš mūs mīlēja un atdeva pats sevi par mums. Kungs, tas ir Tavs Vārds mums, Tavs visvarenais Vārds, kas laikā, kad visu apņēma dziļš klusums, proti, dziļi maldi, nāca no ķēnišķīgā troņa kā nelokāms maldu uzvarētājs un lēnprātīgs mīlestības vēstnesis.</p><p class='paragr'>Viss, ko Viņš darīja un sacīja virs zemes, līdz pat apvainojumiem, apspļaudīšanai un sitieniem, līdz pat krustam un kapam, nebija nekas cits kā Tava runāšana uz mums caur Dēlu, ar savu mīlestību rosinot un modinot mūsos mīlestību pret Tevi.</p><p class='paragr'>Jo Tu, Dievs, dvēseļu Radītāj, zināji, ka cilvēku dvēselēs šo mīlestību nevar uzspiest, bet tā ir jāmodina. Turklāt, kur ir piespiešana, tur nav brīvības, un, kur nav brīvības, tur nav arī taisnības.</p><p class='paragr'>Tādēļ Tu vēlējies, lai mēs Tevi mīlētu, jo mēs nevarētu taisnīgi tikt pestīti, ja Tevi nemīlētu, nedz arī spētu Tevi mīlēt, ja šī mīlestība nenāktu no Tevis. Tādēļ, Kungs, kā saka Tavas mīlestības apustulis un kā arī mēs jau sacījām, Tu pirmais mūs iemīlēji un pirmais mīli visus, kas Tevi mīl.</p><p class='paragr'>Bet mēs Tevi mīlam ar mīlestību, ko Tu pats esi ielicis mūsos. Tava mīlestība ir Tava labestība, Tu, vislabais un augstākais Labums, – Svētais Gars, kas iziet no Tēva un Dēla. Jau no radīšanas sākuma Viņš lidinās pār ūdeņiem, proti, pār cilvēku svārstīgajiem prātiem, dāvādams sevi visiem un visus pievilkdams pie sevis. Ar savu iedvesmu un dvašu, novēršot kaitīgo un gādājot par derīgo, Viņš vieno Dievu ar mums un mūs ar Dievu.</p>",
				"atbildesReference":"Is 54, 10.13; 48, 17",
				"vers1": "Mana žēlsirdība neatkāpsies no tevis, un mana miera derība netiks lauzta.",
				"resp": "Visi tavi bērni būs Kunga mācekļi, un liels būs tavu bērnu miers.",
				"vers2": "Es esmu Kungs, tavs Dievs, kurš māca tev to, kas derīgs, un vada tevi pa ceļu, pa kuru tev jāiet."
			}
		},
		2:{
			1:{
					"lasijumstitle": "No pravieša Isaja grāmatas",
					"lasijumaRef": "30, 27-33; 31, 4-9",
					"lasijumsNos": "Jeruzalemes glābšana no asīriešiem",
					"lasijumstext": "<p class='paragr'>Redzi, Kunga vārds nāk no tālienes, Viņa dusmas kvēlo un varena ir to dārdoņa. Viņa lūpas ir sašutuma pilnas, un Viņa mēle ir kā aprijoša uguns. Viņa dvaša ir kā pārplūdusi upe, kas sniedzas līdz kaklam, lai sijātu tautas pazušanas sietā un liktu tautu žokļos maldu iemauktus.</p><p class='paragr'>Tad jums skanēs dziesma kā naktī, kad svin svētkus, un jūsu sirdis līksmos kā tiem, kas stabules skaņu pavadībā dodas uz Kunga kalnu, pie Izraēļa klints.</p><p class='paragr'>Kungs liks atskanēt savas balss varenībai un parādīs savas rokas biedējošo spēku dusmu kvēlē un aprijošas uguns liesmās, viesulī, lietusgāzē un krusā. No Kunga balss izbīsies Asīrija, kad Viņš to sitīs ar rīksti. Katru pārmācības rīkstes sitienu, ko Kungs tai dos, pavadīs bungu un cītaru skaņas, un ar varenu spēku Viņš cīnīsies pret asīriešiem.</p><p class='paragr'>Jo Tofetas ugunskurs jau sen ir sagatavots, dziļš un plats, ar daudz uguns un malkas. Kunga dvaša kā sēra straume to aizdedzinās.</p><p class='paragr'>Jo Kungs man sacīja: „Kā lauva vai jauns lauva rēc pār savu laupījumu un, kaut arī pret to sapulcējas vesels ganu pulks, nebīstas no viņu kliedzieniem un neiztrūkstas no viņu daudzuma, tā Pulku Kungs nonāks, lai cīnītos uz Sionas kalna un tā pakalna. Kā putni, kas lidinās, tā Pulku Kungs sargās Jeruzalemi, sargās un atbrīvos, saudzēs un izglābs.”</p><p class='paragr'>Atgriezieties pie Tā, no kura jūs tik tālu esat atkrituši, Izraēļa dēli! Jo tajā dienā ikviens atmetīs savus sudraba un zelta elkus, ko jūs savām rokām esat darinājuši sev par grēku.</p><p class='paragr'>Asīrija kritīs no zobena, kas nav cilvēka zobens, un zobens, kas nav cilvēka zobens, to aprīs. Tā bēgs no zobena, un tās jaunekļi tiks pakļauti klaušām. Tās spēks izbailēs izzudīs, un tās valdnieki drebēs, ieraugot karogu, saka Kungs, kura uguns deg Sionā un kura krāsns ir Jeruzalemē.</p>",
					"atbildesReference":"Is 31, 4.5; 30, 29",
					"vers1": "Debespulku Kungs nolaidīsies uz Sionas kalnu:",
					"resp": "Kā putniņi, kas lidinās, tā Kungs sargās Jeruzalemi, saudzēdams un glābdams.",
					"vers2": "Jums būs dziesma kā svētu svinību naktī, un līksma sirds."
				},
			2:{
				"lasijumstitle": "No grāmatas „Sekošana Kristum”",
				"lasijumaRef": "(Lib. 2, cap. 2-3)" + ai(),
				"lasijumsNos": "Par pazemību un mieru",
				"lasijumstext": "<p class='paragr'>Nepiešķir lielu nozīmi tam, kurš ir tavā pusē un kurš pret tevi, bet centies un rūpējies, lai Dievs būtu ar tevi visā, ko tu dari.</p><p class='paragr'>Saglabā tīru sirdsapziņu, un Dievs tevi aizstāvēs.</p><p class='paragr'>Tam, kuram Dievs vēlas palīdzēt, neviena cilvēka ļaunums nespēs kaitēt.</p><p class='paragr'>Ja tu proti klusēt un paciest, tu neapšaubāmi pieredzēsi Kunga palīdzību.</p><p class='paragr'>Viņš zina, kad un kā tevi atbrīvot, tādēļ tev jāuztic sevi Viņam.</p><p class='paragr'>Dievs ir tas, kas palīdz un atbrīvo no ikviena apkaunojuma.</p><p class='paragr'>Lai saglabātu arvien lielāku pazemību, bieži vien ir ļoti noderīgi, ka citi zina mūsu trūkumus un tos mums norāda.</p><p class='paragr'>Kad cilvēks savu trūkumu dēļ pazemojas, viņš viegli nomierina citus un bez grūtībām izlīgst ar tiem, kas uz viņu dusmojas.</p><p class='paragr'>Pazemīgo Dievs sargā un atbrīvo, pazemīgo Viņš mīl un mierina; pie pazemīgā Viņš noliecas, pazemīgajam bagātīgi dāvā žēlastību un pēc pazemojuma viņu paceļ godībā.</p><p class='paragr'>Pazemīgajam Viņš atklāj savus noslēpumus, maigi pievelk viņu sev un aicina pie sevis.</p><p class='paragr'>Pazemīgais arī pēc piedzīvota pazemojuma saglabā mieru, jo viņa balsts ir Dievs, nevis pasaule.</p><p class='paragr'>Neuzskati, ka esi guvis kādus panākumus garīgajā dzīvē, ja vēl neapzinies, ka esi zemāks par visiem pārējiem.</p><p class='paragr'>Vispirms pats saglabā mieru, tad varēsi nest mieru arī citiem.</p><p class='paragr'>Miermīlīgs cilvēks ir noderīgāks par izglītotu cilvēku.</p><p class='paragr'>Cilvēks, kas pakļauts savām kaislībām, pat labo pārvērš ļaunā un viegli notic ļaunajam.</p><p class='paragr'>Labs un miermīlīgs cilvēks visu vērš par labu.</p><p class='paragr'>Kas patiesi dzīvo mierā, nevienu netur aizdomās. Bet neapmierinātu un nemierīgu cilvēku moka dažādas aizdomas: viņš nedz pats rod mieru, nedz ļauj citiem dzīvot mierā.</p><p class='paragr'>Viņš bieži saka to, ko nevajadzētu sacīt, un nedara to, ko viņam visvairāk vajadzētu darīt.</p><p class='paragr'>Viņš ievēro, kas jādara citiem, bet atstāj novārtā savus pienākumus.</p><p class='paragr'>Tādēļ vispirms dedzīgi rūpējies par sevi, un tad varēsi pamatoti rūpēties arī par savu tuvāko.</p><p class='paragr'>Tu labi proti attaisnot un izskaistināt savu rīcību, bet nevēlies pieņemt citu attaisnojumus.</p><p class='paragr'>Taisnīgāk būtu apsūdzēt pašam sevi un attaisnot savu brāli.</p><p class='paragr'>Ja vēlies, lai citi tevi pacieš, paciet arī tu citus.</p>",
				"atbildesReference":"Ps 26 (25), 9-10; Zah 7, 9",
				"vers1": "Lēnprātīgos Kungs vadīs taisnībā, pazemīgajiem mācīs savus ceļus.",
				"resp": "Žēlsirdība un patiesība ir visi Kunga ceļi tiem, kas Viņa liecības sargā.",
				"vers2": "Spriediet taisnīgu tiesu, un ikviens lai ir žēlsirdīgs un līdzcietīgs pret savu brāli!"
			}
		},
		3:{
			1:{
					"lasijumstitle": "No pravieša Isaja grāmatas",
					"lasijumaRef": "31, 1-3; 32, 1-8",
					"lasijumsNos": "Patiesās taisnības valstība",
					"lasijumstext": "<p class='paragr'>Bēdas tiem, kas dodas uz Ēģipti pēc palīdzības un paļaujas uz zirgiem! Viņi paļaujas uz kara ratiem, jo to ir daudz, un uz jātniekiem, jo tie ir ļoti stipri. Bet uz Izraēļa Svēto viņi neraugās un Kungu nemeklē! Taču arī Viņš ir gudrs, Viņš nesīs nelaimi un neatsauks savus vārdus. Viņš celsies pret ļaundaru namu un pret tiem, kas palīdz netaisnības darītājiem.</p><p class='paragr'>Ēģiptieši ir cilvēki, nevis Dievs, un viņu zirgi ir miesa, nevis gars. Kad Kungs izstieps savu roku, paklups tas, kurš sniedz palīdzību, un kritīs tas, kurš to saņem, – visi kopā ies bojā.</p><p class='paragr'>Redzi, ķēniņš valdīs taisnībā, un valdnieki spriedīs taisnīgu tiesu. Ikviens no viņiem būs kā patvērums no vēja un pajumte no negaisa, kā ūdens straumes izslāpušā zemē un kā varenas klints ēna izkaltušā zemē.</p><p class='paragr'>Redzīgo acis neaptumšosies, un dzirdīgo ausis uzmanīgi klausīsies. Neprātīgo sirdis iegūs izpratni, un stostīgo mēles runās raiti un skaidri. Muļķi vairs nesauks par cildenu, un krāpnieku vairs neuzskatīs par cienījamu.</p><p class='paragr'>Jo muļķis runā muļķības, un viņa sirds perina ļaunumu, lai darītu bezdievīgus darbus un runātu melus pret Kungu, lai atstātu izsalkušo bez ēdiena un atņemtu izslāpušajam dzērienu.</p><p class='paragr'>Krāpnieka paņēmieni ir ļauni, viņš kaļ viltīgus plānus, lai ar melīgiem vārdiem pazudinātu nabagus, pat ja trūcīgais aizstāv savu taisnību. Bet cildens cilvēks dod cildenus padomus un tiecas pēc cildeniem darbiem.</p>",
					"atbildesReference":"Is 32, 3.4; Jer 23, 5",
					"vers1": "Redzīgo acis neaptumšos, un dzirdīgo ausis uzmanīgi ieklausīsies.",
					"resp": "Un nesaprātīgo sirds iegūs atziņu.",
					"vers2": "Es uzmodināšu Dāvidam taisnīgu Atvasi. Viņš valdīs kā ķēniņš un būs gudrs."
				},
			2:{
				"lasijumstitle": "No svētā Ireneja, bīskapa, traktāta „Pret herēzijām”",
				"lasijumaRef": "(Lib. 4, 20, 4-5: SCh 100, 634-640)" + ai('no latīņu val.'),
				"lasijumsNos": "Kristum atnākot, cilvēki redzēs Dievu",
				"lasijumstext": "<p class='paragr'>Ir viens vienīgs Dievs, kas ar savu Vārdu un Gudrību visu radījis un sakārtojis.</p><p class='paragr'>Viņa Vārds ir mūsu Kungs Jēzus Kristus, kas pēdējos laikos kļuva par cilvēku starp cilvēkiem, lai savienotu beigas ar iesākumu, tas ir, cilvēku ar Dievu.</p><p class='paragr'>Tādēļ pravieši, no šī paša Vārda saņēmuši pravietošanas dāvanu, sludināja Viņa atnākšanu miesā, ar kuru saskaņā ar Tēva gribu īstenojās Dieva un cilvēka vienotība un kopība. Jau no iesākuma Dieva Vārds vēstīja, ka cilvēki redzēs Dievu, ka Viņš dzīvos kopā ar tiem virs zemes, sarunāsies ar tiem un būs klātesošs paša radītajam cilvēkam, to glābdams un ļaudams tam sevi iepazīt, ka Viņš atbrīvos mūs no visu to rokām, kas mūs ienīst, tas ir, no ikviena nepaklausības gara, un ļaus mums kalpot Viņam svētumā un taisnībā visas mūsu dzīves dienas, lai cilvēks, uzņēmis Dieva Garu, kļūtu par godu Tēvam.</p><p class='paragr'>Tātad pravieši jau iepriekš vēstīja, ka cilvēki redzēs Dievu, kā arī pats Kungs saka: “Svētīgi sirdsšķīstie, jo viņi redzēs Dievu.”</p><p class='paragr'>Tomēr Viņa varenībā un neizsakāmajā godībā neviens nevar redzēt Dievu un palikt dzīvs, jo Tēvs ir neaptverams. Taču savas mīlestības, labvēlības pret cilvēkiem un visvarenības dēļ Viņš tiem, kas Viņu mīl, dāvā pat iespēju redzēt Dievu. To sludināja arī pravieši: “Kas cilvēkiem nav iespējams, tas ir iespējams Dievam.”</p><p class='paragr'>Cilvēks pats saviem spēkiem nevar redzēt Dievu, bet Dievs pēc savas gribas ļauj sevi redzēt tiem, kam Viņš vēlas, kad vēlas un kā vēlas. Jo Dievam viss ir iespējams. Senāk Viņš ļāva sevi redzēt caur Garu pravietiskā veidā, caur Dēlu – pieņemot cilvēkus par saviem bērniem, bet debesu valstībā Viņš ļaus sevi redzēt kā Tēvu. Gars sagatavo cilvēku Dieva Dēla uzņemšanai, Dēls ved cilvēku pie Tēva, bet Tēvs dāvā neiznīcību mūžīgajai dzīvei, ko ikviens iegūst, redzot Dievu.</p><p class='paragr'>Jo, tāpat kā tie, kas redz gaismu, atrodas gaismā un saņem tās spožumu, tā arī tie, kas redz Dievu, ir Dievā un saņem Viņa spožumu. Dieva spožums dara dzīvu, tādēļ tie, kas redz Dievu, iegūst dzīvību.</p>",
				"atbildesReference":"At 18, 18; Lk 20, 13; sal. Jņ 6, 14",
				"vers1": "Es celšu viņiem pravieti un likšu savus vārdus viņa mutē.",
				"resp": "Un viņš tiem sacīs visu, ko Es viņam pavēlēšu.",
				"vers2": "Es sūtīšu savu mīļoto Dēlu. Tas patiesi ir pravietis, kam jāatnāk uz pasauli."
			}
		},
		4:{//nav
			1:{
					"lasijumstitle": "",
					"lasijumaRef": "",
					"lasijumsNos": "",
					"lasijumstext": "<p class='paragr'></p>",
					"atbildesReference":"",
					"vers1": "",
					"resp": "",
					"vers2": ""
				},
			2:{
				"lasijumstitle": "",
				"lasijumaRef": "" + ai(),
				"lasijumsNos": "",
				"lasijumstext": "<p class='paragr'></p>",
				"atbildesReference":"",
				"vers1": "",
				"resp": "",
				"vers2": ""
			}
		},
		5:{//nav
			1:{
				"lasijumstitle": "",
				"lasijumaRef": "",
				"lasijumsNos": "",
				"lasijumstext": "<p class='paragr'></p>",
				"atbildesReference":"",
				"vers1": "",
				"resp": "",
				"vers2": ""
			},
			2:{
				"lasijumstitle": "",
				"lasijumaRef": "" + ai(),
				"lasijumsNos": "",
				"lasijumstext": "<p class='paragr'></p>",
				"atbildesReference":"",
				"vers1": "",
				"resp": "",
				"vers2": ""
			}
		},
		6:{//vairs nevar būt
		}
	},
	"advents": {// sākot ar 17.decembri
	17: {
        "atb1": "Kungs Jēkabam pasludina savu vārdu.",
        "atb2": "Izraēlim – savus likumus un lēmumus.",
        1: {
            "lasijumstitle": "No pravieša Isaja grāmatas",
            "lasijumaRef": "Is 45, 1-13",
            "lasijumsNos": "Izraēļa glābšana caur Kīru",
            "lasijumstext": "<p class='paragr'>Tā saka Kungs par savu svaidīto Kīru: „Es esmu satvēris viņa labo roku, lai pakļautu viņam tautas, liktu ķēniņiem bēgt un atvērtu viņa priekšā durvis, un vārti netiks aizvērti.</p><p class='paragr'>Es iešu tev pa priekšu un nolīdzināšu kalnus, sadragāšu vara vārtus un salauzīšu dzelzs aizbīdņus.</p><p class='paragr'>Es došu tev apslēptus dārgumus un paslēptas bagātības, lai tu zinātu, ka Es esmu Kungs, Izraēļa Dievs, kas tevi saucis vārdā.</p><p class='paragr'>Mana kalpa Jēkaba un mana izredzētā Izraēļa dēļ Es tevi saucu vārdā un izraudzījos tevi, kaut arī tu Mani nepazini. Es esmu Kungs, un nav neviena cita, ārpus Manis nav cita Dieva. Es tevi apjozu, kaut arī tu Mani nepazini, lai no saules lēkta līdz tās rietam visi zinātu, ka ārpus Manis nav neviena cita. Es esmu Kungs, un nav cita. Es veidoju gaismu un radu tumsu, Es dāvāju mieru un radu nelaimi. Es, Kungs, to visu daru.</p><p class='paragr'>Rasojiet, debesis, no augšienes, un mākoņi lai lej taisnību! Lai atveras zeme un izdīgst pestīšana, un līdz ar to uzplaukst taisnība. Es, Kungs, to esmu radījis.”</p><p class='paragr'>Bēdas tam, kas strīdas ar savu Radītāju, pats būdams tikai māla trauka lauska! Vai gan māls sacīs savam podniekam: „Ko tu dari?” vai arī: „Tavam darinājumam nav roku?”</p><p class='paragr'>Bēdas tam, kas saka tēvam: „Ko tu radi?” un sievietei: „Ko tu dzemdēsi?”</p><p class='paragr'>Tā saka Kungs, Izraēļa Svētais un tā Radītājs: „Vai jūs Mani iztaujāsiet par manu bērnu nākotni un dosiet Man norādījumus par manu roku darbu?</p><p class='paragr'>Es radīju zemi un cilvēku uz tās, manas rokas izpleta debesis, un Es pavēlēju visiem to pulkiem.</p><p class='paragr'>Es viņu esmu cēlis taisnībā un nolīdzināšu visus viņa ceļus. Viņš uzcels manu pilsētu un atbrīvos manus gūstekņus bez maksas un bez atlīdzības,” saka Pulku Kungs.</p>",
            "atbildesReference": "sal. Is 45, 8; sal. 16, 1",
            "vers1": "Norasojiet, debesis, no augšas Taisnīgo, un mākoņi ar lietu lai to nosūta!",
            "resp": "Lai atveras zeme un dāvā Pestītāju!",
            "vers2": " Kungs, sūti Jēru, pasaules valdnieku, no tuksneša Klints uz Sionas meitas kalnu."
        },
        2: {
            "lasijumstitle": "No svētā Leona Lielā, pāvesta, vēstulēm",
            "lasijumaRef": "(Ep. 31, 2-3: PL 54, 791-793)" + ai('no latīņu val.'),
            "lasijumsNos": "Mūsu izlīgšanas noslēpums",
            "lasijumstext": "<p class='paragr'>Nav nekādas nozīmes apgalvot, ka mūsu Kungs, Vissvētākās Jaunavas Marijas Dēls, ir patiess un pilnīgs cilvēks, ja netic, ka Viņš pieder tai cilvēku dzimtai, par kuru vēstīts Evaņģēlijā.</p><p class='paragr'>Matejs saka: Jēzus Kristus, Dāvida dēla, Ābrahama dēla, ciltsrakstu grāmata. Tālāk viņš izseko Kristus cilvēciskās izcelsmes gaitai, uzskaitot paaudzes līdz pat Jāzepam, ar kuru bija saderināta Kunga Māte.</p><p class='paragr'>Savukārt Lūkass, uzskaitīdams paaudzes pretējā secībā, atgriežas līdz pašam cilvēku cilts aizsācējam, lai parādītu, ka pirmajam Ādamam un pēdējam Ādamam ir viena un tā pati daba.</p><p class='paragr'>Protams, lai mācītu un attaisnotu cilvēkus, Dieva Dēls savā visvarenībā varēja parādīties tāpat, kā Viņš miesīgā veidolā bija parādījies patriarhiem un praviešiem, kad Viņš iesaistījās cīņā vai sarunājās ar tiem, pieņēma viņu viesmīlību un pat baudīja Viņam piedāvāto ēdienu.</p><p class='paragr'>Tomēr šīs parādīšanās bija tikai norādes uz Kristu kā cilvēku. Šīs noslēpumainās zīmes vēstīja, ka Viņš pieņems patiesu cilvēcisko dabu no savu senču dzimtas.</p><p class='paragr'>Tādēļ mūsu izlīgšanas noslēpumu, kas bija paredzēts jau pirms mūžīgiem laikiem, nevarēja īstenot neviens no šiem priekšattēliem, jo Svētais Gars vēl nebija nācis pār Jaunavu un Visaugstā spēks vēl nebija viņu apēnojis, lai viņas neaptraipītajā klēpī, kur Gudrība sev uzcēla mājokli, Vārds kļūtu miesa un, Dieva un kalpa veidolam vienojoties vienā Personā, laika Radītājs piedzimtu laikā un Tas, caur kuru viss ir radīts, pats piedzimtu radības vidū.</p><p class='paragr'>Jo, ja jaunais cilvēks, nācis grēcīgās miesas līdzībā, nebūtu uzņēmies mūsu vecās dabas vājumu un ja Viņš, būdams vienbūtīgs ar Tēvu, nebūtu vēlējies būt vienādas būtības arī ar Māti un, vienīgais būdams brīvs no grēka, nebūtu savienojis ar sevi mūsu dabu, visa cilvēce joprojām atrastos verdzībā zem velna jūga. Arī mēs nevarētu gūt labumu no Viņa uzvaras, ja tā būtu izcīnīta ārpus mūsu dabas.</p><p class='paragr'>No šīs brīnišķīgās līdzdalības cilvēciskajā dabā mums ir atspīdējis atdzimšanas sakraments, lai tajā pašā Garā, caur kuru Kristus tika ieņemts un piedzima, arī mēs no jauna piedzimtu garīgajai dzīvei.</p><p class='paragr'>Tādēļ evaņģēlists par ticīgajiem saka: “Viņi ir dzimuši ne no asinīm, ne no miesas gribas, ne no vīra gribas, bet no Dieva.”</p>",
            "atbildesReference": "sal. Is 11, 10; Lk 1, 32.33",
            "vers1": "Redzi, Jesses atvase nonāks lejā, lai glābtu tautas. Viņu piesauks pagāni.",
            "resp": "Un Viņa vārds būs godības pilns.",
            "vers2": "Kungs Dievs dos Viņam Viņa tēva Dāvida troni, un Viņš valdīs pār Jēkaba namu mūžīgi."
        }
    },
    18: {
        "atb1": "Paceliet savas galvas un skatieties.",
        "atb2": "Jo jūsu pestīšana tuvojas.",
        1: {
            "lasijumstitle": "No pravieša Isaja grāmatas",
            "lasijumaRef": "Is 46, 1-13",
            "lasijumsNos": "Kungs pretstatā Babilonas elkiem",
            "lasijumstext": "<p class='paragr'>Bēls ir kritis, Nebo ir saļimis! Viņu tēli ir uzkrauti zvēriem un lopiem, jūsu elku tēli kļuvuši par nastu nogurušajiem dzīvniekiem.</p><p class='paragr'>Tie visi saļimuši un krituši, tie nespēj glābt savu nastu un paši dosies gūstā.</p><p class='paragr'>Klausieties Mani, Jēkaba nams un visi, kas vēl atlikuši no Izraēļa nama, jūs, kurus Es nesu jau no mātes klēpja un auklēju kopš dzimšanas!</p><p class='paragr'>Līdz pat jūsu vecumam Es palikšu tas pats, un līdz pat jūsu sirmumam Es jūs nesīšu. Es jūs radīju un Es jūs nesīšu, Es jūs nesīšu un izglābšu.</p><p class='paragr'>Kam jūs Mani pielīdzināsiet, ar ko salīdzināsiet un samērosiet, lai mēs būtu līdzīgi?</p><p class='paragr'>Ir ļaudis, kas izber zeltu no maisiņa un sver sudrabu svaros, nolīgst zeltkali, lai tas izgatavotu dievu, un tad krīt ceļos un pielūdz to.</p><p class='paragr'>Viņi ceļ to uz pleciem, nes un novieto tam paredzētajā vietā. Tur tas stāv un no savas vietas nekustas. Pat ja kāds to piesauc, tas neatbild un nespēj viņu izglābt no nelaimes.</p><p class='paragr'>Atcerieties to un kaunieties! Ņemiet to pie sirds, jūs, nepaklausīgie!</p><p class='paragr'>Atcerieties, kas noticis jau senlaikos, jo Es esmu Dievs, un nav cita Dieva, un neviens nav Man līdzīgs.</p><p class='paragr'>Jau no iesākuma Es pasludinu, kas notiks beigās, un kopš senlaikiem vēstīju par to, kas vēl nav noticis, sacīdams: „Mans nodoms piepildīsies, un visu, ko vēlos, Es izdarīšu.”</p><p class='paragr'>Es aicinu no austrumiem plēsīgu putnu un no tālas zemes vīru, kas īstenos manu nodomu. Es to esmu sacījis un likšu tam notikt, Es to esmu nolēmis un to izdarīšu.</p><p class='paragr'>Klausieties Mani, jūs, cietsirdīgie, kas esat tālu no taisnības!</p><p class='paragr'>Es esmu tuvinājis savu taisnību, tā vairs nav tālu, un mana pestīšana nekavēsies. Es dāvāšu Sionai pestīšanu un Izraēlim savu godību.</p>",
            "atbildesReference": "Is 46, 12.13",
            "vers1": "Uzklausiet mani, jūs, stūrgalvīgie, kas esat tālu no taisnības!",
            "resp": "Es dāvāšu Sionai pestīšanu un Izraēlim savu godību.",
            "vers2": "Es likšu, lai mana taisnība tuvojas, tā nav tālu, un mana glābšana nevilcināsies."
        },
        2: {
            "lasijumstitle": "No vēstules Diognetam",
            "lasijumaRef": "(Cap. 8, 5 – 9, 6: Funk 1, 325-327)" + ai('no latīņu val.'),
            "lasijumsNos": "Dievs atklāja savu mīlestību caur Dēlu",
            "lasijumstext": "<p class='paragr'>Neviens cilvēks nebija ne redzējis Dievu, ne darījis Viņu zināmu, bet Viņš pats sevi atklāja. Viņš sevi atklāja caur ticību, kurai vienīgajai ir dots redzēt Dievu. Jo Dievs, visa Kungs un Radītājs, kas visu radījis un ikvienu lietu sakārtojis tai atbilstošā kārtībā, ne vien mīlēja cilvēkus, bet bija arī pacietīgs. Viņš vienmēr tāds ir bijis, ir un būs – labvēlīgs un labs, brīvs no dusmām un patiess, un vienīgi Viņš ir labs. Iecerējis savā prātā kaut ko lielu un neizsakāmu, Viņš tajā dalījās vienīgi ar savu Dēlu.</p><p class='paragr'>Kamēr Viņš savu gudro nodomu glabāja noslēpumā, šķita, ka Viņš mūs atstājis novārtā un par mums nerūpējas. Bet, kad Viņš caur savu mīļoto Dēlu atklāja un darīja zināmu to, kas jau no iesākuma bija sagatavots, Viņš mums reizē dāvāja visu – iespēju baudīt Viņa labdarību, Viņu redzēt un iepazīt. Kurš gan no mums jebkad būtu to gaidījis?</p><p class='paragr'>Tātad, visu jau iepriekš nolēmis kopā ar savu Dēlu, Viņš agrāk ļāva mums pēc pašu gribas ļauties nesakārtotām tieksmēm, baudām un iekārēm, kas mūs noveda no pareizā ceļa. Ne tādēļ, ka Viņš jebkādā veidā priecātos par mūsu grēkiem, bet gan tādēļ, ka Viņš tos pacieta. Viņš neatzina par labu tā laika netaisnību, bet gatavoja tagadējo taisnības laiku, lai pēc tam, kad mūsu pašu darbi bija pierādījuši, ka neesam dzīvības cienīgi, Dievs savā labvēlībā darītu mūs tās cienīgus. Un, kad bijām parādījuši, ka paši saviem spēkiem nespējam ieiet Dieva valstībā, Viņš savā spēkā mums dāvāja šo iespēju.</p><p class='paragr'>Kad mūsu netaisnība bija sasniegusi savu pilno mēru un kļuva pilnīgi skaidrs, ka tās alga būs sods un nāve, pienāca laiks, ko Dievs bija noteicis savas labvēlības un varenības atklāšanai (ak, cik neizmērojama ir Dieva labvēlība pret cilvēkiem un Viņa mīlestība!). Viņš mūs neienīda, neatstūma un neatriebās mums, bet pacietīgi mūs panesa un pacieta, savā žēlsirdībā pats uzņēmās mūsu grēkus un atdeva savu Dēlu par mūsu izpirkšanas maksu – Svēto par netaisnīgajiem, no ļaunuma brīvo par ļaunajiem, Taisnīgo par netaisnīgajiem, neiznīcīgo par iznīcīgajiem, nemirstīgo par mirstīgajiem. Kas gan cits varēja apsegt mūsu grēkus, ja ne Viņa taisnība? Kurā gan citā mēs, netaisnīgie un bezdievīgie, varējām tikt attaisnoti, ja ne vienīgi Dieva Dēlā?</p><p class='paragr'>Ak, saldā apmaiņa! Ak, neizdibināmais Dieva nodoms! Ak, negaidītās žēlastības dāvanas! Daudzu netaisnība tiek apslēpta vienā Taisnīgajā, bet viena Taisnīgā taisnība attaisno daudzus netaisnīgos!</p>",
            "atbildesReference": "Apd 4, 12; Is 9, 6",
            "vers1": "Nevienā citā nav pestīšanas.",
            "resp": "Jo cilvēkiem zem debesīm nav dots neviens cits vārds, caur kuru mēs varētu kļūt pestīti.",
            "vers2": "Viņš tiks saukts vārdā: “Brīnišķais Padomdevējs, Varenais Dievs, Mūžības Tēvs, Miera Valdnieks.”"
        }
    },
	19: {
        "atb1": "Savu žēlsirdību mums rādi, Kungs.",
        "atb2": "Un dāvā mums savu pestīšanu!",
        1: {
            "lasijumstitle": "No pravieša Isaja grāmatas",
            "lasijumaRef": "47, 1.3b-15",
            "lasijumsNos": "Raudu dziesma par Babilonu",
            "lasijumstext": "<p class='paragr'>Zemē, pīšļos sēdi, jaunava, Bābeles meita, sēdi zemē, ne tronī, kaldiešu meita! Tevi vairs nesauks par mīļo un maigo!</p><p class='paragr'>Es nu atriebšos un cilvēka netaupīšu! Mūsu Izpircējs, Pulku Kungs ir viņa vārds, Israēla Svētais!</p><p class='paragr'>“Mīti klusumā un dzīvo tumsā, kaldiešu meita, tevi vairs nesauks par valstību kundzi!</p><p class='paragr'>Es noskaitos uz savu tautu, es sagānīju savu mantojumu – es to atdevu tavās rokās, bet tu tiem žēlsirdību neizrādīji: pat vecam tu uzkrāvi savu smago jūgu! Tu sacīji: uz mūžiem es būšu kundze, uz visiem laikiem! – Tas tev vis prātā nebija – savu galu tu neapdomāji!</p><p class='paragr'>Nu klausies, baudkārā, kas drošībā mīti, kas savā prātā domā: es tik un nevienas citas, es atraitnēs nesēdēšu, es bezbērne nebūšu!</p><p class='paragr'>Nu abas lietas tev tiks vienā dienā – tu būsi bezbērne un atraitne! Tās nāks pār tevi, kaut tev daudz burvestību, kaut tava vārdošana ir stipra!</p><p class='paragr'>Paļaudamās uz savu ļaunumu, tu saki: neviens mani neredz! – Bet tava gudrība un zināšana tevi pievīlušas, kaut savā sirdī teici: es tik, un nevienas citas! –</p><p class='paragr'>Pār tevi nāks ļaunums, pret to tu vārdus nezini, tev uzkritīs nelaime, to novērst tu nevarēsi – piepeši pār tevi nāks posts, ko tu pat nenojaut!</p><p class='paragr'>Ņemies ar savu vārdošanu un daudzajām burvestībām, ar kurām jau kopš jaunības esi ņēmusies, varbūt tev paveiksies, varbūt vēl kādu iebaidīsi!</p><p class='paragr'>Tevi nogurdinājuši daudzie padomnieki, lai tad nāk un glābj tevi debesu vērotāji, tie, kas lūkojas zvaigznēs, tie, kas ik mēnesi izzina, kam jānāk pār tevi!</p><p class='paragr'>Re, tie ir kā salmi, ko uguns aizdegusi, tie nevar glābt paši sevi no liesmu mutes – nav ogļu, kur sildīties, nav uguns, pie kā pasēdēt! Tādi pret tevi būs tie, ar ko tu noņēmies, kas ar tevi jau kopš jaunības pinušies – katrs uz savu pusi tie klīst, nav, kas tevi glābj!”</p>",
            "atbildesReference": "Is 49, 13; 47, 4",
            "vers1": "Gavilējiet, debesis, un priecājies, zeme, skaniet gavilēs, kalni!",
            "resp": "Jo Kungs ir apžēlojies par saviem nabagiem.",
            "vers2": "Mūsu Izpircējs, Viņa vārds ir debespulku Kungs, Izraēļa Svētais."
        },
        2: {
            "lasijumstitle": "No svētā Ireneja, bīskapa, traktāta „Pret herēzijām”",
            "lasijumaRef": "(Lib. 3, 20, 2-3: SCh 34, 342-344)" + ai('no latīņu val.'),
            "lasijumsNos": "Pestīšanas Iemiesošanās plāns",
            "lasijumstext": "<p class='paragr'>Dievs ir cilvēka godība, savukārt cilvēks ir Dieva darbības, visas Viņa gudrības un spēka mājvieta.</p><p class='paragr'>Tāpat kā ārsta prasme atklājas slimniekos, tā arī Dievs atklājas cilvēkos. Tādēļ arī Pāvils saka: „Dievs visus ieslēdza neticībā, lai par visiem apžēlotos.” To viņš saka par cilvēku, kurš bija nepaklausīgs Dievam un zaudēja nemirstību, bet pēc tam saņēma žēlsirdību, caur Dieva Dēlu kļūdams par Dieva bērnu.</p><p class='paragr'>Ja cilvēks bez augstprātības un lielīšanās atzīst radīto lietu un to Radītāja patieso godību – visvarenā Dieva godību, kurš visam devis esamību –, un paliek mīlestībā pret Viņu, paklausībā un pateicībā, tad viņš saņems no Viņa vēl lielāku godību un, arvien pilnveidojoties, kļūs līdzīgs Tam, kurš par viņu nomira.</p><p class='paragr'>Jo arī Kristus pats nāca „grēcīgās miesas līdzībā”, lai notiesātu grēku un izdzītu to no miesas kā jau notiesātu, bet cilvēku mudinātu kļūt Viņam līdzīgu, darot viņu par Dieva atdarinātāju, ievadot viņu Tēva noteiktajā kārtībā, lai viņš varētu redzēt Dievu, un dāvājot viņam spēju uzņemt Tēvu. Dieva Vārds iemājoja cilvēkā un kļuva par Cilvēka Dēlu, lai saskaņā ar Tēva gribu pieradinātu cilvēku uzņemt Dievu un Dievu – mājot cilvēkā.</p><p class='paragr'>Tādēļ pats Kungs deva mūsu pestīšanas zīmi – no Jaunavas dzimušo Emanuēlu, jo pats Kungs bija Tas, kurš viņus glāba, tā kā viņi paši nespēja sevi izglābt. Tāpēc arī Pāvils, runādams par cilvēka nespēku, saka: „Es zinu, ka manā miesā nemājo labais,” norādīdams, ka mūsu pestīšanas labums nāk nevis no mums pašiem, bet no Dieva. Un vēl viņš saka: „Es, nelaimīgais cilvēks! Kas mani atbrīvos no šīs nāvei pakļautās miesas?” Pēc tam viņš norāda, no kurienes nāk atbrīvošana – no mūsu Kunga Jēzus Kristus žēlastības.</p><p class='paragr'>To pašu saka arī Isajs: „Stipriniet gurdenās rokas un vājos ceļus, iedrošiniet mazdūšīgos: esiet stipri, nebīstieties! Lūk, mūsu Dievs! Viņš spriedīs tiesu un atmaksās, Viņš pats nāks un mūs izglābs.” Jo pestīšanu mēs iegūstam nevis paši saviem spēkiem, bet ar Dieva palīdzību.</p>",
            "atbildesReference": "sal. Jer 31, 10; 4, 5",
            "vers1": "Klausieties Kunga vārdu, tautas, un sludiniet to līdz zemes malām!",
            "resp": "Un tālajām salām sakiet: “Mūsu Glabējs nāk!”",
            "vers2": "Pasludiniet un dariet to zināmu, stāstiet un skaļi sauciet!"
        }
    },
	20: {
        "atb1": "Saucēja balss tuksnesī: “Gatavojiet Kunga ceļu!”",
		"atb2": "Dariet taisnas mūsu Dieva takas!",
        1:{
			"lasijumstitle": "No pravieša Isaja grāmatas",
			"lasijumaRef": "48, 1-11",
			"lasijumsNos": "Vienīgi Dievs ir Kungs pār nākotni",
			"lasijumstext": "<p class='paragr'>Klausieties šo, Jēkaba nams, kas saukti Israēla vārdā, kas no Jūdas ūdeņiem nākuši, kas zvēr Kunga vārdā un piesauc Israēla Dievu – ne ar patiesību un ne ar taisnību!</p><p class='paragr'>Jo tie sevi dēvē svētās pilsētas vārdā un balstās uz Israēla Dievu – Pulku Kungs ir viņa vārds!</p><p class='paragr'>“Jau kopš senatnes es to esmu teicis, no manas mutes tas nācis, es esmu to daudzinājis – piepeši es darīju to, un tas notika!</p><p class='paragr'>Tā kā jau zināju, ka esi tiepīgs, ka tev kakls kā dzelzs dzīsla un piere no vara, es jau kopš senatnes tev stāstīju, jau iepriekš liku, lai pasaka tev, ka tu neteiktu: mans elks to paveica, mans tēls un mans lējums to pavēlēja! –</p><p class='paragr'>Tu dzirdēji, vēroji šo visu, bet nu negribi to atzīt?! – Tagad es tev pasludinu ko jaunu, apslēptas lietas, ko tu nezināji!</p><p class='paragr'>Nupat tas darīts, neba sen, gandrīz vai šodien – bet jūs to nebijāt dzirdējuši un nevarat sacīt: re, es jau to zināju! –</p><p class='paragr'>Ne tu dzirdēji, ne tu zināji, jau sen tavas ausis ir ciet, es zinu – krāptin tu krāpies, kopš klēpja jau noziedzies – tā saka par tevi!</p><p class='paragr'>Sava vārda dēļ es gausinu dusmas, savas slavas dēļ es ciešos ar tevi, lai man nav tevi jāiznīdē!</p><p class='paragr'>Redzi, es šķīstīju tevi, bet ne kā sudrabu, es tevi kausēdams pārbaudīju ciešanu krāsnī! Pats sevis, pats sevis dēļ es to darīju, jo kādēļ man sagānīties, – savu godu es citam nedošu!</p>",
			"atbildesReference":"Is 48, 10.11; 54, 8",
			"vers1": "Es tevi pārbaudīju ciešanu krāsnī. Pats sevis, pats sevis dēļ Es to darīju, lai netiktu zaimots:",
			"resp": "Un savu godību Es citam nedošu.",
			"vers2": "Dusmu mirklī uz īsu brīdi Es apslēpu no tevis savu vaigu, bet mūžīgā žēlsirdībā Es apžēlojos par tevi."
		},
		2:{
			"lasijumstitle": "No svētā Bernarda, abata, homīlijām Jaunavas Mātes godam",
			"lasijumaRef": "(Hom. 4, 8-9: Opera omnia, Edit. Cisterc. 4 [1996], 53-54)" + ai('no latīņu val.'),
			"lasijumsNos": "Visa pasaule gaida Marijas atbildi",
			"lasijumstext": "<p class='paragr'>Tu esi dzirdējusi, Jaunava, ka ieņemsi un dzemdēsi Dēlu; Tu esi dzirdējusi, ka tas notiks ne no vīrieša, bet no Svētā Gara. Eņģelis gaida atbildi, jo viņam ir laiks atgriezties pie Dieva, kas viņu sūtījis. Arī mēs, ak, Valdniece, gaidām tavu žēlsirdības vārdu, jo mūs smagi nomāc pazudināšanas spriedums.</p><p class='paragr'>Un, lūk, Tev tiek piedāvāta mūsu pestīšanas maksa. Mēs tūlīt tiksim atbrīvoti, ja Tu piekritīsi. Mūžīgajā Dieva Vārdā mēs visi esam radīti, un, lūk, mēs mirstam. Tava īsā atbilde mūs atjaunos, lai mēs atkal tiktu atgriezti dzīvībā.</p><p class='paragr'>To no Tevis, ak, mīlošā Jaunava, asarās lūdz Ādams ar saviem nelaimīgajiem pēcnācējiem, kas izraidīti no paradīzes. To lūdz Abrahams, to lūdz Dāvids. To dedzīgi lūdz arī pārējie svētie tēvi, tavi senči, kuri paši mīt nāves ēnas zemē. To gaida visa pasaule, nometusies ceļos tavā priekšā.</p><p class='paragr'>Un ne bez pamata, jo no Tava vārda ir atkarīgs nelaimīgo mierinājums, gūstekņu atpirkšana, notiesāto atbrīvošana un, visbeidzot, visu Ādama bērnu, visas Tavas cilts pestīšana.</p><p class='paragr'>Steidzies atbildēt, Jaunava! Nekavējoties atbildi eņģelim vai, pareizāk sakot, ar eņģeļa starpniecību pašam Kungam. Atbildi ar vārdu un uzņem Vārdu; izrunā savu vārdu un ieņem dievišķo Vārdu; izsaki gaistošu vārdu un apskauj mūžīgo Vārdu.</p><p class='paragr'>Kāpēc Tu vilcinies? Kāpēc Tu baidies? Tici, apliecini un uzņem! Lai pazemība kļūst drosmīga un kautrība rod paļāvību. Tagad jaunavīgā vienkāršība nekādā ziņā nedrīkst aizmirst apdomību. Vienīgi šajā lietā, apdomīgā Jaunava, nebaidies būt pārdroša, jo, lai gan kautrība klusumā ir tīkama, tagad vēl nepieciešamāk ir izteikt dievbijības pilnu vārdu.</p><p class='paragr'>Atver, svētīgā Jaunava, savu sirdi ticībai, savas lūpas ticības apliecinājumam un savu klēpi Radītājam. Lūk, Tas, pēc kura ilgojas visas tautas, stāv ārā un klauvē pie durvīm. Ak, ja nu Tavas vilcināšanās dēļ Viņš paietu garām un Tev atkal ar sāpēm nāktos meklēt To, kuru mīl Tava dvēsele! Celies, steidzies, atver! Celies ticībā, steidzies dedzīgā dievbijībā, atver ar ticības apliecinājumu. Un viņa saka: „Lūk, es esmu Kunga kalpone, lai man notiek pēc tava vārda.”</p>",
			"atbildesReference":"sal. Lk 1, 31.42",
			"vers1": "Jaunava Marija, pieņem vārdu, ko Kungs Tev sūtījis caur eņģeli: Tu ieņemsi un dzemdēsi Dievu, kas ir reizē arī cilvēks.",
			"resp": "Lai Tu tiktu saukta svētīta starp visām sievietēm.",
			"vers2": "Tu tiešām dzemdēsi Dēlu, un Tava jaunavība netiks apdraudēta: Tu ieņemsi savās miesās un būsi Māte, vienmēr šķīsta."
		}
    },
	21: {
        "atb1": "Kungs, mūsu Dievs, atgriez mūs.",
        "atb2": "Un parādi mums savu vaigu, un mēs tiksim izglābti.",
        1: {
			"lasijumstitle": "No pravieša Isaja grāmatas",
            "lasijumaRef": "48, 12-21; 49, 9b-13",
            "lasijumsNos": "Jaunā izceļošana",
            "lasijumstext": "<p class='paragr'>Tā saka Kungs: “Klausies mani, Jēkab, un tu, Israēl, ko es esmu aicinājis: es esmu tas – es esmu pirmais, es esmu pēdējais!</p><p class='paragr'>Mana roka tā bija, kas lika pamatus zemei, mana labā roka izpleta debesis, es uzsaucu to pulkiem, un tie sastājās!</p><p class='paragr'>Pulcējieties visi un klausieties, kurš cits ko tādu jau teicis? Bet Kungs mīl šo, viņš Bābelei darīs, ko gribēs, un viņa elkonis – kaldiešiem!</p><p class='paragr'>Es! – es runāju un viņu saucu, es atvedu viņu, lai viņam sokas gaitas!</p><p class='paragr'>Nāciet pie manis, klausieties šo – nemūžam es neesmu runājis paslepen, kad tas notika, es jau tur biju – un tagad Kungs Dievs sūta mani un savu Garu!”</p><p class='paragr'>Tā saka Kungs, tavs Izpircējs, Israēla Svētais: “Es esmu Kungs, tavs Dievs, kas tevi māca, lai tev sokas, kas ved tevi pa ceļu, kur jāiet!</p><p class='paragr'>Kaut tu būtu klausījis maniem baušļiem, tad tavs miers būtu kā upe un tava taisnība kā jūras viļņi, tavu pēcnācēju būtu kā smilšu un pēcteču, kas no taviem gurniem nāk, kā smilšu graudu – viņu vārds netiktu iznīdēts un iznīcināts manā priekšā!”</p><p class='paragr'>Prom no Bābeles! Bēdz no Kaldejas! Ar gavilēm stāsti un vēstī, lai aiziet līdz zemes malām, saki: Kungs izpircis savu kalpu Jēkabu!</p><p class='paragr'>Tiem tuksnesī aizvestiem neslāpa, no klints viņš tiem ūdeni plūdināja, viņš pāršķēla klinti, un izšļācās ūdens!</p><p class='paragr'>“Pie visiem ceļiem tie ganīsies, uz visām kalnu korēm tiem būs ganības! Tie necietīs izsalkumu un slāpes, tiem necirtīs svelmains vējš un saule, jo viņu žēlotājs tos vadīs, pie ūdens avotiem aizvedīs!</p><p class='paragr'>Visus kalnus es padarīšu par ceļiem, un manas takas pa augšieni vīsies!</p><p class='paragr'>Redzi, šie no tālienes nāks, redzi, citi no ziemeļiem un jūras puses un tie – no Sīnīmas zemes!”</p><p class='paragr'>Gavilējiet, debesis, līksmo zeme, kalni, izlauzieties gavilēs, jo Kungs mierinājis savu tautu un savus apspiestos apžēlojis!</p>",
            "atbildesReference": "sal. Is 49, 13; Ps 72 (71), 7",
            "vers1": "Gavilējiet, debesis, un priecājies, zeme, skaniet gavilēs, kalni, jo mūsu Kungs nāk.",
            "resp": "Un Viņš apžēlosies par saviem nabagiem.",
            "vers2": "Viņa dienās uzplauks taisnība un miera pārpilnība."
        },
        2: {
            "lasijumstitle": "No svētā Ambrozija, bīskapa, Lūkasa evaņģēlija skaidrojuma",
            "lasijumaRef": "(Lib. 2, 19.22-23.26-27: CCL 14, 39-42)" + ai('no latīņu val.'),
            "lasijumsNos": "Par Vissvētākās Jaunavas Marijas apmeklējumu",
            "lasijumstext": "<p class='paragr'>Eņģelis, atklādams apslēptos noslēpumus, vēstīja Jaunavai Marijai, ka jau gados veca un neauglīga sieviete ir ieņēmusi bērnu, lai ar šo piemēru stiprinātu ticību un apliecinātu, ka Dievam ir iespējams viss, ko Viņš vēlas.</p><p class='paragr'>To dzirdējusi, Marija devās uz kalnieni nevis tādēļ, ka neticētu Dieva vēstījumam, nebūtu pārliecināta par eņģeļa sacīto vai šaubītos par minēto piemēru, bet gan priecādamās par apsolījumu, vēlēdamās dievbijīgi izpildīt savu pienākumu un prieka mudināta steigtos.</p><p class='paragr'>Kur gan citur viņai, jau Dieva piepildītai, būtu steigšus doties, ja ne uz augstumiem? Svētā Gara žēlastība nepazīst vilcināšanos. Tūlīt atklājas arī Marijas ierašanās un Kunga klātbūtnes nestās svētības, jo „tiklīdz Elizabete izdzirdēja Marijas sveicienu, bērns no prieka salēcās viņas klēpī, un Elizabete tika piepildīta ar Svēto Garu.”</p><p class='paragr'>Ievēro atšķirību un katra vārda īpašo nozīmi. Elizabete pirmā dzirdēja balsi, bet Jānis pirmais sajuta žēlastību. Viņa dzirdēja saskaņā ar dabas kārtību, bet bērns līksmoja noslēpuma spēkā. Viņa sajuta Marijas, bet bērns – Kunga atnākšanu; sieviete sajuta sievietes, bet bērns – bērna klātbūtni. Mātes runā par žēlastību, bet bērni darbojas viņu klēpī un sāk īstenot dievbijības noslēpumu, sekmēdami savu māšu garīgo izaugsmi. Divkārša brīnuma spēkā mātes pravieto savu bērnu garā.</p><p class='paragr'>Bērns līksmoja, māte tika piepildīta ar Svēto Garu. Taču māte netika piepildīta pirms dēla, bet dēls, Svētā Gara piepildīts, piepildīja arī māti. Jānis līksmoja, līksmoja arī Marijas gars. Jānim līksmojot, Elizabete tiek piepildīta ar Svēto Garu, bet par Mariju mēs lasām nevis to, ka viņa tiek piepildīta ar Garu, bet gan to, ka viņas gars līksmo, jo Neaptveramais neaptveramā veidā darbojās savā Mātē. Elizabete tika piepildīta ar Garu pēc bērna ieņemšanas, bet Marija jau pirms ieņemšanas. Elizabete saka: „Svētīga tu, kas esi ticējusi.”</p><p class='paragr'>Bet svētīgi esat arī jūs, kas dzirdējāt un ticējāt, jo ikviena dvēsele, kas tic, ieņem un dzemdē Dieva Vārdu un iepazīst Viņa darbus.</p><p class='paragr'>Lai ikvienā no mums mājo Marijas dvēsele, kas augsti teic Kungu, lai ikvienā mājo Marijas gars, kas līksmo Dievā! Ja pēc miesas Kristum ir tikai viena Māte, tad ticībā Kristus ir visu ticīgo auglis. Ikviena dvēsele uzņem Dieva Vārdu, ja vien tā, būdama neaptraipīta un brīva no netikumiem, ar nevainojamu tikumību sargā savu šķīstību.</p><p class='paragr'>Ikviena dvēsele, kas spēj tāda būt, augsti teic Kungu, tāpat kā Marijas dvēsele augsti teica Kungu un viņas gars līksmoja Dievā, savā Pestītājā.</p><p class='paragr'>Jo Kungs tiek augsti teikts, kā arī citviet esat lasījuši: „Augsti teiciet Kungu kopā ar mani,” nevis tāpēc, ka cilvēka balss varētu kaut ko pievienot Kunga diženumam, bet gan tāpēc, ka Viņa diženums atklājas mūsos. Kristus ir Dieva attēls, tādēļ, ja dvēsele dara kaut ko taisnīgu un dievbijīgu, tā pagodina Dieva attēlu, pēc kura līdzības pati ir radīta, un, to pagodinot, pati kļūst cildenāka, zināmā mērā kļūstot līdzdalīga Viņa diženumā.</p>",
            "atbildesReference": "sal. Lk 1, 45-46; Ps 66 (65), 16",
            "vers1": "Svētīga esi Tu, kas ieticēji, ka piepildīsies tas, ko Kungs tev ir sacījis. Un Marija sacīja:",
            "resp": "Augsti slavē Kungu mana dvēsele.",
            "vers2": "Nāciet un klausieties, un es stāstīšu, ko Dievs ir veicis manas dvēseles labā."
        }
    },
	22: {
        "atb1": "Tautas, klausieties Kunga vārdu!",
        "atb2": "Un pasludiniet to līdz zemes robežām.",
        1: {
            "lasijumstitle": "No pravieša Isaja grāmatas",
            "lasijumaRef": "49, 14 – 50, 1",
            "lasijumsNos": "Sionas atjaunošana",
            "lasijumstext": "<p class='paragr'>Siona saka: „Kungs pametis mani, mans Kungs mani aizmirsis!”</p><p class='paragr'>„Vai sieva var aizmirst to, ko zīdījusi, neapžēloties par savu miesīgu bērnu? Pat ja tā aizmirstu, es tevi neaizmirsīšu! Redzi, sev delnās tavu vārdu es esmu iegriezis, tavi mūri ir manā priekšā vienmēr! Jau steidz tie, kas tevi uzcels, – tavi postītāji un nīdētāji aizies no tevis! Pacel acis un raugies visapkārt – tie visi jau sapulcējušies un nāk pie tevis!”</p><p class='paragr'>„Es esmu dzīvs,” saka Kungs, „tos visus tu apliki sev kā rotu, apjozi sev kā līgava! Tavas drupas un tavs izpostījums, un tava izdeldētā zeme kļūs par šauru tiem, kas tur mīt, un tavi nīdētāji būs tālu no tevis! Tavas ausis vēl dzirdēs tavus atņemtos dēlus sakām: ‘Par šauru šī vieta, dod plašumu, kur dzīvot!’ Un tu savā sirdī teiksi: ‘Kurš man dzemdējis šos? Jo es biju bez bērniem un padzīta, patriekta trimdā, un kurš šos uzaudzināja? Redzi, es biju palikusi viena, no kurienes šie?’”</p><p class='paragr'>Tā saka Kungs Dievs: „Redzi, pār tautām es stiepšu savu roku, pār tautām celšu savu karogu, un tie nesīs sev pie krūtīm tavus dēlus un tavas meitas nēsās uz pleciem! Ķēniņi tevi auklēs, un viņu kundzes zīdīs tevi, tie zemosies tev ar seju līdz zemei un tavu kāju putekļus laizīs – tad tu zināsi, ka es esmu Kungs, nepaliks kaunā tie, kas gaida uz mani!”</p><p class='paragr'>Vai spēkavīram var atņemt guvumu, vai varmākas gūstekņi var paglābties?</p><p class='paragr'>Jo tā saka Kungs: „Pat spēkavīra gūstekņi tiks svabadi, pat varmākas gūtie paglābsies – es pats šķiršu strīdu ar tiem, kas strīdas pret tevi, es izglābšu tavus dēlus! Tavus apspiedējus es ēdināšu ar viņu pašu miesu, dzirdīšu pašu asinīm kā ar vīnu – tad visi dzīvie zinās, ka es, Kungs, esmu tavs Glābējs, ka Jēkaba Varenais ir tavs izpircējs!”</p><p class='paragr'>Tā saka Kungs: „Kur ir jūsu mātes šķiršanās raksts, ka es to būtu padzinis? Un kurš ir pircējs, kam es būtu jūs pārdevis? Redzi, savu vainu dēļ jūs pārdoti, jūsu pārkāpumu dēļ padzīta jūsu māte!”</p>",
            "atbildesReference": "Is 49, 15; sal. Ps 27 (26), 10",
            "vers1": "Vai tad sieviete var aizmirst savu zīdaini, tā ka neiežēlotos par savu miesīgo dēlu?",
            "resp": "Un pat ja māte to aizmirstu, Es tomēr tevi neaizmirsīšu, saka Kungs.",
            "vers2": "Mans tēvs un mana māte mani ir atstājuši, bet Tu, Kungs, mani pieņēmi."
        },
        2: {
            "lasijumstitle": "No svētā Bedas Godājamā, priestera, skaidrojuma par Lūkasa evaņģēliju",
            "lasijumaRef": "(Lib. 1, 46-55: CCL 120, 37-39)" + ai('no latīņu val.'),
            "lasijumsNos": "Magnificat – Augsti slavē",
            "lasijumstext": "<p class='paragr'>Un Marija sacīja: „Augsti slavē Kungu mana dvēsele, un mans gars gavilē Dievā, manā Pestītājā.”</p><p class='paragr'>Kungs, viņa saka, mani ir paaugstinājis ar tik lielu un nedzirdētu dāvanu, ka to nav iespējams izteikt vārdos un pat sirds dziļumos to tik tikko var aptvert. Tādēļ visus savas dvēseles spēkus veltu pateicībai un slavēšanai un visu savu dzīvi, visu, ko jūtu un izprotu, ar prieku veltu Viņa bezgalīgā diženuma apcerei. Jo mans gars līksmo par Jēzus, tas ir, Pestītāja, mūžīgo dievišķību, bet savās miesās es nesu to pašu Jēzu, kuru esmu ieņēmusi laikā.</p><p class='paragr'>„Jo lielas lietas man ir darījis Varenais, un svēts ir Viņa vārds.”</p><p class='paragr'>Šie vārdi atsaucas uz dziedājuma sākumu, kur sacīts: „Augsti slavē Kungu mana dvēsele.” Jo vienīgi tā dvēsele, kurai Kungs ir vēlējies darīt lielas lietas, spēj Viņu cienīgi slavēt un, mudinot tos, kuriem ir tādas pašas ilgas un apņemšanās, sacīt: „Augsti teiciet Kungu kopā ar mani un kopīgi slavēsim Viņa vārdu.”</p><p class='paragr'>Jo tas, kurš ir iepazinis Kungu, bet tomēr atsakās Viņu augsti slavēt un cildināt Viņa vārdu, cik vien viņš spēj, „tiks saukts par vismazāko debesu valstībā.” Viņa vārds tiek saukts par svētu, jo Viņš ar savu nepārspējamo varenību pārsniedz ikvienu radību un ir nesalīdzināmi pārāks par visu, ko Viņš ir radījis.</p><p class='paragr'>„Viņš uzņēma savu kalpu Izraēli, atcerēdamies savu žēlsirdību.”</p><p class='paragr'>Marija skaisti nosauc Izraēli par Kunga kalpu, kuru Viņš ir pieņēmis, lai to atpestītu, proti, par paklausīgu un pazemīgu bērnu, kā saka Osejs: „Kad Izraēlis bija bērns, es viņu iemīlēju.”</p><p class='paragr'>Jo tas, kurš nevēlas pazemoties, nevar tikt izglābts, nedz arī kopā ar pravieti sacīt: „Lūk, Dievs man palīdz, un Kungs ir manas dvēseles aizstāvis.” Bet „ikviens, kas pazemosies kā mazs bērns, ir lielākais debesu valstībā.”</p><p class='paragr'>„Kā Viņš bija solījis mūsu tēviem, Abrahamam un viņa dzimumam mūžīgi.”</p><p class='paragr'>Ar Abrahama dzimumu šeit domāti nevis miesīgie, bet garīgie pēcnācēji, proti, ne tikai tie, kas no viņa cēlušies pēc miesas, bet arī tie, kas sekojuši viņa ticības pēdās, neatkarīgi no tā, vai viņi ir apgraizīti vai neapgraizīti. Jo arī pats Abrahams ticēja, vēl būdams neapgraizīts, un tas viņam tika pieskaitīts par taisnību.</p><p class='paragr'>Tātad Pestītāja atnākšana uz mūžiem ir apsolīta Abrahamam un viņa pēcnācējiem, tas ir, apsolījuma bērniem, kuriem sacīts: „Ja jūs piederat Kristum, tad jūs esat Abrahama pēcnācēji un mantinieki saskaņā ar apsolījumu.”</p><p class='paragr'>Zīmīgi, ka gan Kunga, gan Jāņa dzimšanu jau iepriekš pravieto viņu mātes, lai, tāpat kā grēks aizsākās ar sievietēm, arī labais aizsāktos ar sievietēm un dzīvība, kas tika zaudēta, vienai sievietei tiekot pieviltai, tiktu atdota pasaulei, divām sievietēm dedzīgi sacenšoties tās pasludināšanā.</p>",
            "atbildesReference": "Lk 1, 48-50",
            "vers1": "Mani svētīgu teiks visas paaudzes.",
            "resp": "Jo lielas lietas man ir darījis Varenais, un svēts ir Viņa vārds.",
            "vers2": "Un Viņa žēlsirdība paliek uz paaudžu paaudzēm tiem, kas Viņa bīstas."
        }
    },
	23: {
        "atb1": "Kungs, lai nāk pār mani Tava žēlsirdība.",
        "atb2": "Tava pestīšana saskaņā ar Tavu solījumu.",
        1: {
            "lasijumstitle": "No pravieša Isaja grāmatas",
            "lasijumaRef": "51, 1-11",
            "lasijumsNos": "Pestīšana tiek apsolīta Ābrahama dēliem",
            "lasijumstext": "<p class='paragr'>„Klausieties mani, kas dzenaties pēc taisnības, kas meklējat Kungu! Lūkojieties uz klinti, no kuras esat izcirsti, uz bedri, no kuras esat izrakti! Uzlūkojiet savu tēvu Abrahamu un Sāru, kas jūs dzemdējusi! Viņš bija viens, kad es viņu aicināju, un es viņu svētīju un vairoju.”</p><p class='paragr'>Jo Kungs mierinās Sionu, Viņš mierinās tās drupas, tās tuksnesi pārvērtīs par Ēdeni un kailatni par Kunga dārzu – tur būs līksme un prieks, pateicība un dziesmas!</p><p class='paragr'>„Klausies mani, mana tauta, atver ausis, mana cilts! Jo no manis nāks bauslība, un savu tiesu es iedibināšu par gaismu tautām. Mana taisnība ir tuvu, mana pestīšana jau klāt, mana roka tiesās tautas, piekrastes zemes gaida uz mani un cer uz manu roku! Celiet savas acis uz debesīm un raugieties lejup uz zemi – debesis izgaisīs kā dūmi, zeme nodils kā drēbes, tās iemītnieki izmirs kā knišļi, bet mana pestīšana būs mūžīga un mana taisnība nezudīs!</p><p class='paragr'>Uzklausiet mani, kas pazīstat taisnību, jūs, tauta, kam mana bauslība ir sirdī! Nebīstieties ļaužu nievu, neiztrūkstieties viņu paļu! Kā drēbes viņus saēdīs kodes, kā vilnu viņus sagrauzīs cirmeņi, jo mana taisnība paliks mūžam un mana pestīšana – audžu audzēs!”</p><p class='paragr'>Mosties, mosties, tērpies spēkā, Kunga roka! Mosties kā senajās dienās, aizgājušajās audzēs! Vai ne tu biji tā, kas sakapāja Rahabu un nodūra pūķi? Vai ne tu nosusināji jūru, vareno dzīļu ūdeņus, un jūras dziļumos izveidoji ceļu, pa kuru iziet izpirktajiem?</p><p class='paragr'>Kunga izpirktie atgriezīsies, ar gavilēm steigs uz Sionu, mūžīgs prieks vainagos viņu galvas, tos pārņems līksme un prieks, bēdas un skumjas izgaisīs!</p>",
            "atbildesReference": "sal. Is 51, 4.5; 35, 10",
            "vers1": "Klausies manī, tu, mana tauta, atdari ausis, mana cilts!",
            "resp": "Mans Taisnīgais ir tuvu, mans Pestītājs ir izgājis.",
            "vers2": "Un tagad Kunga atpestītie atgriezīsies un nāks uz Sionu ar slavas dziesmām."
        },
        2: {
            "lasijumstitle": "No svētā Hipolīta, priestera, traktāta „Pret Noēta herēziju”",
            "lasijumaRef": "(Cap. 9-12: PG 10, 815-819)" + ai('no latīņu val.'),
            "lasijumsNos": "Apslēptā noslēpuma atklāšana",
            "lasijumstext": "<p class='paragr'>Brāļi, ir tikai viens Dievs, un mēs Viņu iepazīstam vienīgi no Svētajiem Rakstiem. Tādēļ zināsim visu, ko dievišķie Raksti vēstī, un iepazīsim visu, ko tie māca. Ticēsim Tēvam tā, kā Viņš vēlas, lai mēs ticētu; godināsim Dēlu tā, kā Viņš vēlas, lai Dēls tiktu godināts; un pieņemsim Svēto Garu tā, kā Viņš vēlas to mums dāvāt. Izpratīsim visu nevis pēc savas gribas vai sava prāta, nedz arī sagrozot to, ko Dievs mums ir devis, bet gan tā, kā Viņš pats ir vēlējies mūs mācīt ar Svētajiem Rakstiem.</p><p class='paragr'>Dievs, būdams viens un bez nekā, kas būtu tikpat mūžīgs kā Viņš, vēlējās radīt pasauli. Ar savu domu, gribu un vārdu Viņš radīja pasauli, un tā tūdaļ tapa tāda, kādu Viņš to vēlējās, un Viņš to pilnveidoja saskaņā ar savu gribu. Tādēļ mums pietiek zināt, ka nekas nav tikpat mūžīgs kā Dievs. Ārpus Viņa nekā nebija; Viņš bija viens, tomēr sevī ietvēra daudzumu. Jo Viņš nebija bez prāta, gudrības, spēka un nodoma. Viss bija Viņā, un Viņš pats bija viss. Kad un kā Viņš vēlējās, Viņš paša noteiktajā laikā atklāja savu Vārdu, caur kuru visu bija radījis.</p><p class='paragr'>Šo Vārdu, kas mājoja Viņā un bija neredzams radītajai pasaulei, Dievs darīja redzamu, vispirms ļaudams atskanēt savai balsij. Dzemdinādams Gaismu no Gaismas, Viņš atklāja radībai tās Kungu – savu Prātu. To, kurš iepriekš bija redzams vienīgi pašam Dievam, bet pasaulei bija neredzams, Viņš darīja redzamu, lai pasaule, ieraugot To, kurš tai atklājies, varētu tikt atpestīta.</p><p class='paragr'>Šis Vārds ir Dieva Prāts, kas, nākdams pasaulē, atklājās kā Dieva Kalps. Viss ir radīts caur Viņu, bet Viņš vienīgais ir no Tēva.</p><p class='paragr'>Viņš deva Likumu un praviešus un lika tiem runāt Svētajā Garā, lai tie, saņēmuši Tēva spēka iedvesmu, pasludinātu Tēva nodomu un gribu.</p><p class='paragr'>Tā Vārds tika atklāts, kā saka svētais Jānis. Viņš īsumā atkārto praviešu sacīto, apliecinādams, ka šis ir Vārds, caur kuru viss ir radīts. Viņš saka: „Iesākumā bija Vārds, un Vārds bija pie Dieva, un Vārds bija Dievs. Viss ir radies caur Viņu, un bez Viņa nekas nav radies.” Un tālāk viņš saka: „Pasaule caur Viņu ir radusies, bet pasaule Viņu nepazina. Viņš nāca pie savējiem, bet savējie Viņu neuzņēma.”</p>",
            "atbildesReference": "sal. Is 9, 6.7; Lk 1, 32; Jņ 1, 4",
            "vers1": "Mums piedzims bērniņš, un Viņu sauks par Vareno Dievu.",
            "resp": "Viņš sēdēs sava tēva Dāvida tronī un valdīs, un vara būs uz Viņa pleciem.",
            "vers2": "Viņā bija dzīvība, un dzīvība bija cilvēku gaisma."
        }
    },
	24: {
        "atb1": "Kungs Jēkabam pasludina savu vārdu.",
        "atb2": "Izraēlim – savus likumus un lēmumus.",
        1: {
            "lasijumstitle": "No pravieša Isaja grāmatas",
            "lasijumaRef": "51, 17 – 52, 2. 7-10",
            "lasijumsNos": "Prieka vēsts Jeruzalemei",
            "lasijumstext": "<p class='paragr'>Mosties, mosties, Jeruzaleme, celies, kas no Kunga rokas dzērusi Viņa dusmu kausu, līdz mielēm izdzērusi reibuma kausu! No visiem dēliem, ko tā dzemdējusi, nav neviena, kas to vadītu, no visiem dēliem, ko tā uzaudzinājusi, nav neviena, kas to paņemtu pie rokas! Divkārša nelaime tevi piemeklējusi – kas gan tevi mierinās? Posts un drupas, bads un zobens – kā lai tevi mierinu? Tavi dēli bez spēka guļ katras ielas galā kā stirnas tīklā, Kunga dusmu pārņemti, tava Dieva norāti!</p><p class='paragr'>Tādēļ klausies, tu, apspiestā, kas esi piedzērusies, bet ne no vīna! Tā saka tavs Kungs, tavs Dievs, kas aizstāv savu tautu: „Redzi, es esmu paņēmis no tavas rokas reibuma kausu, savu dusmu kausu – tev vairs nebūs no tā jādzer! Es likšu to tavu apspiedēju rokās, kuri tev sacīja: „Noliecies, lai mēs ietu tev pāri!” Un tu pielieci savu muguru pie zemes, lai tā viņiem būtu kā ceļš, pa kuru staigāt.”</p><p class='paragr'>Mosties, mosties, tērpies savā spēkā, Siona! Velc savas krāšņās drēbes, Jeruzaleme, svētā pilsēta! Tevī vairs neienāks neapgraizītie un nešķīstie! Nopurini pīšļus, celies, gūstekne Jeruzaleme! Atbrīvo savu kaklu no saitēm, gūstekne, Sionas meita!</p><p class='paragr'>Cik skaisti kalnos ir labās vēsts nesēja soļi! Viņš sludina mieru, vēstī labo, sludina pestīšanu un saka Sionai: „Tavs Dievs valda!” Tavu sargu balsis jau skan, tie visi gavilē, jo paši savām acīm redz, kā Kungs atgriežas Sionā!</p><p class='paragr'>Gavilējiet visas kopā, Jeruzalemes drupas, jo Kungs ir mierinājis savu tautu, atpircis Jeruzalemi! Kungs ir atsedzis savu svēto roku visu tautu acu priekšā, un visas zemes malas redzēs mūsu Dieva pestīšanu!</p><p class='paragr'></p>",
            "atbildesReference": "sal. Izc 19, 10.11; At 7, 15; Dan 9, 24",
            "vers1": "“Šķīstieties, Izraēļa dēli,” saka Kungs, “jo rītdien Kungs nokāps.”",
            "resp": "Un noņems visas slimības.",
            "vers2": "Rītdien tiks izdeldēta zemes netaisnība, un pasaules Glābējs valdīs pār mums."
        },
        2: {
            "lasijumstitle": "No svētā Augustīna, bīskapa, sprediķiem",
            "lasijumaRef": "(Sermo 185: PL 38, 997-999)" + ai('no latīņu val.'),
            "lasijumsNos": "Patiesība ir uzdīgusi no zemes, un taisnība paskatījusies no debesīm",
            "lasijumstext": "<p class='paragr'>Mosties, cilvēk, tevis dēļ Dievs ir kļuvis cilvēks! „Celies, kas guli, piecelies no mirušajiem, un Kristus tevi apgaismos.” Tevis dēļ, es atkārtoju, Dievs ir kļuvis cilvēks.</p><p class='paragr'>Tu paliktu miris uz mūžiem, ja Viņš nebūtu piedzimis laikā. Tu nekad netiktu atbrīvots no grēcīgās miesas, ja Viņš nebūtu pieņēmis grēcīgās miesas līdzību. Tevi uz mūžiem pārņemtu posts, ja tev netiktu parādīta šī žēlsirdība. Tu neatgūtu dzīvību, ja Viņš nebūtu dalījies tavā nāvē. Tu iznīktu, ja Viņš nenāktu tev palīgā. Tu ietu pazušanā, ja Viņš nebūtu atnācis.</p><p class='paragr'>Tādēļ ar prieku svinēsim mūsu pestīšanas un atpirkšanas atnākšanu. Svinēsim svētku dienu, kurā lielā un mūžīgā Diena no lielās un mūžīgās Dienas ir ienākusi šajā mūsu tik īsajā un pārejošajā dienā.</p><p class='paragr'>Viņš „mums ir kļuvis par taisnību, svētdarīšanu un atpirkšanu, lai, kā ir rakstīts, kas lepojas, tas lepojas Kungā.”</p><p class='paragr'>Tātad „patiesība ir uzdīgusi no zemes”, jo Kristus, kurš sacīja: „Es esmu patiesība,” ir piedzimis no Jaunavas. „Un taisnība paskatījusies no debesīm,” jo cilvēks, kas tic Viņam, kurš ir piedzimis, tiek attaisnots nevis pats no sevis, bet gan no Dieva.</p><p class='paragr'>„Patiesība ir uzdīgusi no zemes,” jo „Vārds kļuva miesa. Un taisnība paskatījusies no debesīm,” jo „ikviens labs devums un ikviena pilnīga dāvana nāk no augšienes.”</p><p class='paragr'>„Patiesība ir uzdīgusi no zemes” – miesa no Marijas. „Un taisnība paskatījusies no debesīm,” jo „cilvēks neko nevar saņemt, ja tas viņam nav dots no debesīm.”</p><p class='paragr'>„Ticībā attaisnoti, būsim mierā ar Dievu,” jo „taisnība un miers ir skūpstījušies.” Tas notiek „caur mūsu Kungu Jēzu Kristu,” jo „patiesība ir uzdīgusi no zemes. Caur Viņu mums ir arī pieeja šai žēlastībai, kurā mēs pastāvam, un mēs lepojamies cerībā uz Dieva godību.” Nav sacīts „uz mūsu godību”, bet gan „uz Dieva godību”, jo taisnība nav nākusi no mums, bet gan „paskatījusies no debesīm.” Tādēļ „kas lepojas”, lai lepojas nevis ar sevi, bet „Kungā.”</p><p class='paragr'>Tādēļ arī Kungam, kurš piedzima no Jaunavas, atskanēja eņģeļu slavas dziesma: „Gods Dievam augstumos, un miers virs zemes labas gribas cilvēkiem.”</p><p class='paragr'>No kurienes gan miers virs zemes, ja ne no tā, ka „patiesība ir uzdīgusi no zemes”, proti, Kristus ir piedzimis miesā? Un „Viņš ir mūsu miers, kas abus darījis par vienu,” lai mēs būtu labas gribas cilvēki, kurus cieši vieno vienotības saites.</p><p class='paragr'>Tādēļ priecāsimies par šo žēlastību, lai mūsu lepošanās būtu mūsu sirdsapziņas liecība, ka lepojamies nevis ar sevi, bet gan Kungā. Tādēļ arī ir sacīts: „Tu esi mana godība un pacel manu galvu.” Jo kāda gan vēl lielāka Dieva žēlastība varēja mums atspīdēt par to, ka Viņš savu viendzimušo Dēlu darīja par Cilvēka Dēlu, lai savukārt cilvēka dēlu darītu par Dieva dēlu?</p><p class='paragr'>Meklē nopelnu, meklē iemeslu, meklē taisnību un raugies, vai atradīsi ko citu kā vienīgi žēlastību.</p>",
            "atbildesReference": "Is 11, 1.5.2",
            "vers1": "Izaugs atvase no Jesses celma, un no viņa saknes uzplauks zieds.",
            "resp": "Un taisnība būs saite ap viņa gurniem un uzticība – josta viņa viduklim.",
            "vers2": "Un pār viņu dusēs Kunga Gars: gudrības un saprāta gars, padoma un stipruma gars."
        }
    }
	}
}