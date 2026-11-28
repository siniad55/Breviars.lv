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
				"atb1": "Skatieties un paceliet savas galvas.",
				"atb2": "Jo jūsu pestīšana tuvojas."
			},
			1:{ // pirmdiena
				...officium.psalmodijs[1][1],
				"ant1": "Kungs, savas žēlsirdības dēļ atpestī mani.",
				"ant2": "Kungs ir patvērums nabagiem ciešanu laikā.",	
				"ant3": "Es pasludināšu Tavu slavu Sionas meitas vārtos.",
				"atb1": "Savu žēlsirdību mums rādi, Kungs.",
				"atb2": "Un dāvā mums savu pestīšanu!"
			},
			2:{ // otrdiena
				"ant1": "Kungs tiesās nabagus pēc taisnības.",
				"ps1": "psalms10I",
				"ant2": "Tu, Kungs, redzi ciešanas un bēdas.",	
				"ps2": "psalms10II",
				"ant3": "Kunga vārdi ir tīri, kā ugunī pārbaudīts sudrabs.",
				"ps3": "psalms12",
				"atb1": "Lēnprātīgos Kungs vadīs taisnībā.",
				"atb2": "Pazemīgajiem mācīs savus ceļus."
			},
			3:{ // trešdiena
				"ant1": "Es mīlu Tevi, Kungs, mans spēks!",
				"ps1": "psalms18I",
				"ant2": "Kungs izglāba mani, jo Viņš mīlēja mani.",	
				"ps2": "psalms18II",
				"ant3": "Tu, Kungs, aizdedz manu lāpu; Tu apgaismosi manu tumsu.",
				"ps3": "psalms18III",
				"atb1": "Visi brīnījās par žēlastības vārdiem.",
				"atb2": "Kas nāca no Viņa mutes."
			},
			4:{ // ceturtdiena
				"ant1": "Kunga vārds ir vairogs visiem, kas uz Viņu paļaujas.",
				"ps1": "psalms18IV",
				"ant2": "Mani atbalstīja, Kungs, Tava labā roka.",	
				"ps2": "psalms18V",
				"ant3": "Lai dzīvo Kungs, lai cildināts ir Dievs, mans Pestītājs!",
				"ps3": "psalms18VI",
				"atb1": "Atver, Kungs, manas acis.",
				"atb2": "Un es redzēšu Tava Likuma brīnumdarbus."
			},
			5:{ // piekdiena
				"ant1": "Kungs, celies man palīdzēt.",
				"ps1": "psalms35I",
				"ant2": "Iztiesā manu lietu; aizstāvi, jo Tu, Kungs, esi spēcīgs.",	
				"ps2": "psalms35II",
				"ant3": "Mana mēle visu dienu paudīs Tavu taisnību.",
				"ps3": "psalms35III",
				"atb1": "Mans dēls, iegaumē manus vārdus.",
				"atb2": "Ievēro manus baušļus, un tu dzīvosi."
			},
			6:{ // setdiena
				"ant1": "Kas pazemosies kā bērns, tas ir lielākais Debesu valstībā.",
				"ps1": "psalms131",
				"ant2": "Mans Dievs, savas sirds vienkāršībā es visu upurēju ar prieku.",	
				"ps2": "psalms132I",
				"ant3": "Kungs deva Dāvidam patiesu zvērestu: “Es nostiprināšu tavu valstību uz mūžiem.”",
				"ps3": "psalms132II",
				"atb1": "Nāciet un skatieties Kunga darbus.",
				"atb2": "Kādas apbrīnojamas lietas Viņš ir darījis virs zemes."
			}
		},
		2:{//2/4nedēļa
			0:{ // svētdiena
				"ant1": "Kungs, mans Dievs, Tu esi ietērpies godībā un krāšņumā, ieģērbies gaismā kā tērpā<span class='alleluja'>, alleluja</span>.",
				"ps1": "psalms104I",
				"ant2": "Kungs lika izaugt labībai no tīruma, un vīnam, kas ielīksmo cilvēka sirdi<span class='alleluja'>, alleluja</span>.",
				"ps2": "psalms104II",
				"ant3": "Dievs redzēja visu, ko bija radījis, un tas bija ļoti labs<span class='alleluja'>, alleluja</span>.",
				"ps3": "psalms104III",
				"atb1": "Svētīgas ir jūsu acis, jo tās redz.",
				"atb2": "Un jūsu ausis, jo tās dzird."
			},
			1:{ // pirmdiena
				"ant1": "Pievērs man savu ausi, Kungs, steidzies mani izglābt.",
				"ps1": "psalms31I",
				"ant2": "Tavs vaigs lai gaiši atmirdz pār Tavu kalpu, Kungs<span class='Lieldienas'>, alleluja</span>.",	
				"ps2": "psalms31II",
				"ant3": "Lai ir slavēts Kungs, jo Viņš man brīnišķīgi parādīja savu žēlsirdību<span class='Lieldienas'>, alleluja</span>.",
				"ps3": "psalms31III",
				"atb1": "Savā patiesībā, Kungs, mani vadi un māci.",
				"atb2": "Jo Tu esi Dievs, mans glābējs."
			},
			2:{ // otrdiena
				"ant1": "Uztici Kungam savu ceļu, un Viņš pats rīkosies<span class='Lieldienas'>, alleluja</span>.",
				"ps1": "psalms37I",
				"ant2": "Novērsies no ļauna un dari labu; taisnīgos Kungs stiprina<span class='Lieldienas'>, alleluja</span>.",	
				"ps2": "psalms37II",
				"ant3": "Gaidi Kungu un ievēro Viņa ceļu<span class='Lieldienas'>, alleluja</span>.",
				"ps3": "psalms37III",
				"atb1": "Māci man labestību, gudrību un zināšanu.",
				"atb2": "Jo es uzticos Taviem baušļiem."
			},
			3:{ // trešdiena
				"ant1": "Mēs paši sevī vaimanājam, gaidīdami mūsu miesas atpestīšanu.",
				"ps1": "psalms39I",
				"ant2": "Kungs, uzklausi manu lūgšanu; sadzirdi manu saucienu.",
				"ps2": "psalms39II",
				"ant3": "Es vienmēr paļaujos uz Dieva žēlsirdību<span class='Lieldienas'>, alleluja</span>.",
				"ps3": "psalms52",
				"atb1": "Mana dvēsele paļaujas uz Viņa vārdu.",
				"atb2": "Mana dvēsele cer uz Kungu."
			},
			4:{ // ceturtdiena
				"ant1": "Tu izglābi mūs, Kungs, un Tavu vārdu mēs slavēsim uz mūžiem<span class='Lieldienas'>, alleluja</span>.",
				"ps1": "psalms44I",
				"ant2": "Iežēlojies, Kungs, un savu mantojumu nepamet kaunā.",	
				"ps2": "psalms44II",
				"ant3": "Celies, Kungs, un savas žēlsirdības dēļ mūs atpestī<span class='Lieldienas'>, alleluja</span>!",
				"ps3": "psalms44III",
				"atb1": "Kungs, pie kā lai mēs ejam?",
				"atb2": "Tev ir mūžīgās dzīves vārdi."
			},
			5:{ // piekdiena
				"ant1": "Kungs, nepārmāci mani savās dusmās.",
				"ps1": "psalms38I",
				"ant2": "Kungs, Tavā priekšā ir visas manas ilgas<span class='Lieldienas'>, alleluja</span>.",	
				"ps2": "psalms38II",
				"ant3": "Es atzīstos Tev savā vainā; neatstāj mani, Kungs, mana pestīšana<span class='Lieldienas'>, alleluja</span>!",
				"ps3": "psalms38III",
				"atb1": "Manas acis izdziest ilgās pēc Tavas pestīšanas.",
				"atb2": "Un Tavas taisnības vārdiem."
			},
			6:{ // setdiena
				"ant1": "Vienīgi Kungs darīja lielus brīnumus, Viņa žēlsirdība pastāv mūžam!",
				"ps1": "psalms136I",
				"ant2": "No Ēģiptes Viņš izveda Izraēli, ar varenu roku un izstieptu delmu.",	
				"ps2": "psalms136IIa",
				"ant3": "Pateicieties debesu Dievam, Viņš mūs atbrīvoja no mūsu ienaidniekiem.",
				"ps3": "psalms136IIIa",
				"atb1": "Kungs, parādi man savus ceļus.",
				"atb2": "Un iemāci man staigāt Tavas takas."
			}
		},
		3:{//3/4nedēļa
			0:{ // svētdiena
				"ant1": "Katru dienu es cildināšu Tevi, Kungs<span class='Lieldienas'>, alleluja</span>.",
				"ps1": "psalms145Ia",
				"ant2": "Tava valstība, Kungs, ir valstība uz visiem mūžiem<span class='Lieldienas'>, alleluja</span>.",	
				"ps2": "psalms145IIa",
				"ant3": "Kungs ir uzticīgs visos savos vārdos un svēts ir visos savos darbos<span class='Lieldienas'>, alleluja</span>.",
				"ps3": "psalms145IIIa",
				"atb1": "Mans dēls, klausies manus vārdus.",
				"atb2": "Un pieliec savu ausi maniem vārdiem."
			},
			1:{ // pirmdiena
				"ant1": "Mūsu Dievs atnāks un neklusēs<span class='Lieldienas'>, alleluja</span>.",
				"ps1": "psalms50I",
				"ant2": "Veltī Dievam slavas upuri<span class='Lieldienas'>, alleluja</span>.",	
				"ps2": "psalms50II",
				"ant3": "Es vēlos žēlsirdību, nevis kaujamo upuri, un Dieva pazīšanu – vairāk nekā dedzināmos upurus<span class='Lieldienas'>, alleluja</span>.",
				"ps3": "psalms50III",
				"atb1": "Klausies, mana tauta, un es runāšu.",
				"atb2": "Es esmu Dievs, tavs Dievs."
			},
			2:{ // otrdiena
				"ant1": "Dievs pieceļas, un tie, kas Viņu ienīst, bēg no Viņa vaiga<span class='Lieldienas'>, alleluja</span>.",
				"ps1": "psalms68I",
				"ant2": "Mūsu Dievs ir glābējs Dievs, un Kungs ļauj izbēgt no nāves<span class='Lieldienas'>, alleluja</span>.",	
				"ps2": "psalms68II",
				"ant3": "Dziediet Dievam jūs, zemes valstis, dziediet slavinājumus Kungam<span class='Lieldienas'>, alleluja</span>.",
				"ps3": "psalms68III",
				"atb1": "Es klausīšos, ko saka Kungs Dievs.",
				"atb2": "Viņš sludina mieru savai tautai."
			},
			3:{ // trešdiena
				"ant1": "Žēlsirdība un uzticība Tev iet pa priekšu, Kungs.",
				"ps1": "psalms89I",
				"ant2": "Dieva Dēls pēc miesas ir cēlies no Dāvida cilts.",	
				"ps2": "psalms89II",
				"ant3": "Es reiz zvērēju manam kalpam Dāvidam: viņa dzimta pastāvēs mūžam.",
				"ps3": "psalms89III",
				"atb1": "Tavu runu izskaidrojums apgaismo.",
				"atb2": "Un necilajiem dod saprātu."
			},
			4:{ // ceturtdiena
				"ant1": "Paskaties, Kungs un ieraugi mūsu negodu!",
				"ps1": "psalms89IV",
				"ant2": "Es esmu Dāvida atvase un dzimums, spožā rīta zvaigzne.",	
				"ps2": "psalms89V",
				"ant3": "Mūsu gadi paiet kā zāle: Tu, Dievs, esi mūžīgs.", 
				"ps3": "psalms90",
				"atb1": "Kungs, pie Tevis ir dzīvības avots.",
				"atb2": "Un Tavā gaismā mēs skatīsim gaismu."
			},
			5:{ // piekdiena
				"ant1": "Esmu piekusis kliedzot, gaidot manu Dievu.",
				"ps1": "psalms69I",
				"ant2": "Viņi žulti man deva kā ēdienu un manās slāpēs dzirdināja mani ar etiķi.",	
				"ps2": "psalms69II",
				"ant3": "Meklējiet Kungu, un jūsu dvēseles dzīvos.",
				"ps3": "psalms69III",
				"atb1": "Kungs mums mācīs savus ceļus.",
				"atb2": "Un mēs staigāsim Viņa takās."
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
				"ant1": "Kas uzkāps Kunga kalnā un kas stāvēs Viņa svētajā vietā?",
				"ps1": "psalms24",
				"ant2": "Tautas, slavējiet mūsu Dievu, Viņš mūsu dvēselei dāvāja dzīvību<span class='Lieldienas'>, alleluja</span>.",	
				"ps2": "psalms66I",
				"ant3": "Klausieties visi, kas bīstaties Dieva, ko Viņš ir veicis manas dvēseles labā<span class='Lieldienas'>, alleluja</span>.",
				"ps3": "psalms66II",
				"atb1": "Dieva vārds ir dzīvs un iedarbīgs.",
				"atb2": "Un asāks par katru divasmeņu zobenu."
			},
			1:{ // pirmdiena
				"ant1": "Cik labs ir Izraēļa Dievs pret tiem, kam sirds ir skaidra!",
				"ps1": "psalms73I",
				"ant2": "Viņu smiekli pārvērtīsies sērās un viņu prieks – bēdās.",	
				"ps2": "psalms73II",
				"ant3": "Tie, kas attālinās no Tevis, aiziet bojā; bet man ir labi būt tuvu pie Dieva.",
				"ps3": "psalms73III",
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
				"lasijumstext": "<p class='paragr'>Mēs pasludinām Kristus atnākšanu, ne tikai pirmo, bet arī otro, kas ir daudz krāšņāka par pirmo. Jo pirmā atklāja Viņa pacietību, bet otrajā Viņš nesīs dievišķās valstības diadēmu.</p><p class='paragr'>Jo mūsu Kungā Jēzū Kristū gandrīz viss ir divējāds. Divas piedzimšanas: viena no Dieva pirms visiem mūžiem, otra no Jaunavas laiku piepildījumā; divas nonākšanas: viena nemanāma, kā lietus uz vilnas, otra redzama, kas vēl ir gaidāma.</p><p class='paragr'>Pirmajā atnākšanā Viņš bija autos ietīts un guldīts silē; otrajā Viņš ietērpsies gaismā kā drānās. Pirmajā Viņš pacieta krustu, nicinādams kaunu; otrajā Viņš atnāks godībā, eņģeļu karapulka ieskauts.</p><p class='paragr'>Tāpēc mēs neapmierināmies tikai ar pirmo atnākšanu, bet gaidām arī otro. Un, kā pirmajā atnākšanā sacījām: „Slavēts, kas nāk Kunga vārdā,” tā to pašu sacīsim arī otrajā, lai kopā ar eņģeļiem, sagaidot un pielūdzot Kungu, sauktu: „Slavēts, kas nāk Kunga vārdā!”</p><p class='paragr'>Pestītājs atnāks nevis tādēļ, lai atkal tiktu tiesāts, bet lai tiesātu tos, kuri Viņu nodeva tiesai. Viņš, kurš agrāk, tiesāts būdams, klusēja, atgādinās ļaundariem, kas uzdrošinājās pret Viņu pastrādāt briesmu darbus, piesizdami Viņu krustā, un sacīs: „To tu darīji, bet es klusēju.”</p><p class='paragr'>Toreiz Viņš saskaņā ar žēlsirdīgo pestīšanas nodomu atnāca, lai mācītu cilvēkus ar lēnprātīgu pārliecināšanu, bet tad viņiem, gribot vai negribot, būs jāpakļaujas Viņa valdīšanai.</p><p class='paragr'>Par abām šīm atnākšanām runā pravietis Malahijs: „Un pēkšņi savā templī atnāks Kungs, kuru jūs meklējat.” Lūk, pirmā atnākšana.</p><p class='paragr'>Savukārt par otro viņš saka: „Un Derības eņģelis, kuru jūs meklējat. Lūk, atnāks visvarenais Kungs. Bet kas izturēs Viņa atnākšanas dienu un kas pastāvēs, kad Viņš parādīsies? Jo Viņš nāk kā kausētāja uguns un kā veļas mazgātāju sārms; Viņš sēdēs, kausēdams un šķīstīdams.”</p><p class='paragr'>Arī Pāvils, rakstīdams Titam, norāda uz abām šīm atnākšanām ar šādiem vārdiem: „Dieva pestījošā žēlastība ir parādījusies visiem cilvēkiem, mācīdama mūs atteikties no bezdievības un pasaulīgām kārībām, lai mēs šajā pasaulē dzīvotu atturīgi, dievbijīgi un taisnīgi, gaidīdami svētlaimīgo cerību un mūsu lielā Dieva un Pestītāja Jēzus Kristus godības atklāšanos.” Vai redzi, kā viņš runā par pirmo atnākšanu, par kuru pateicas, un par otro, kuru mēs gaidām?</p><p class='paragr'>Tāpēc mums ir nodota šāda ticības apliecība, lai mēs ticētu Tam, kurš „uzkāpa debesīs, sēž pie Tēva labās rokas un atkal godībā atnāks tiesāt dzīvos un mirušos, un Viņa valdīšanai nebūs gala.”</p><p class='paragr'>Tātad mūsu Kungs Jēzus Kristus atnāks no debesīm. Viņš atnāks godībā šīs pasaules beigās, pēdējā dienā. Jo šī pasaule sasniegs savu noslēgumu, un radītā pasaule tiks atjaunota.</p>",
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
		2:{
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
		3:{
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
		4:{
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
		5:{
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
		6:{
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
	},
	2: {
		0:{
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
		1:{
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
		2:{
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
		3:{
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
		4:{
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
		5:{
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
		6:{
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
	},
	3: {
		0:{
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
		1:{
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
		2:{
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
		3:{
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
		4:{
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
		5:{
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
		6:{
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
	},
	4: {
		0:{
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
		1:{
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
		2:{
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
		3:{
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
		4:{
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
		5:{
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
		6:{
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
	},
	"advents": {// sākot ar 17.decembri
	17: {
        "atb1": "",
        "atb2": "",
        1: {
            "lasijumstitle": "",
            "lasijumaRef": "",
            "lasijumsNos": "",
            "lasijumstext": "",
            "atbildesReference": "",
            "vers1": "",
            "resp": "",
            "vers2": ""
        },
        2: {
            "lasijumstitle": "",
            "lasijumaRef": "" + ai(),
            "lasijumsNos": "",
            "lasijumstext": "",
            "atbildesReference": "",
            "vers1": "",
            "resp": "",
            "vers2": ""
        }
    },
    18: {
        "atb1": "",
        "atb2": "",
        1: {
            "lasijumstitle": "",
            "lasijumaRef": "",
            "lasijumsNos": "",
            "lasijumstext": "",
            "atbildesReference": "",
            "vers1": "",
            "resp": "",
            "vers2": ""
        },
        2: {
            "lasijumstitle": "",
            "lasijumaRef": "" + ai(),
            "lasijumsNos": "",
            "lasijumstext": "",
            "atbildesReference": "",
            "vers1": "",
            "resp": "",
            "vers2": ""
        }
    },
	19: {
        "atb1": "",
        "atb2": "",
        1: {
            "lasijumstitle": "",
            "lasijumaRef": "",
            "lasijumsNos": "",
            "lasijumstext": "",
            "atbildesReference": "",
            "vers1": "",
            "resp": "",
            "vers2": ""
        },
        2: {
            "lasijumstitle": "",
            "lasijumaRef": "" + ai(),
            "lasijumsNos": "",
            "lasijumstext": "",
            "atbildesReference": "",
            "vers1": "",
            "resp": "",
            "vers2": ""
        }
    },
	20: {
        "atb1": "",
        "atb2": "",
        1: {
            "lasijumstitle": "",
            "lasijumaRef": "",
            "lasijumsNos": "",
            "lasijumstext": "",
            "atbildesReference": "",
            "vers1": "",
            "resp": "",
            "vers2": ""
        },
        2: {
            "lasijumstitle": "",
            "lasijumaRef": "" + ai(),
            "lasijumsNos": "",
            "lasijumstext": "",
            "atbildesReference": "",
            "vers1": "",
            "resp": "",
            "vers2": ""
        }
    },
	21: {
        "atb1": "",
        "atb2": "",
        1: {
            "lasijumstitle": "",
            "lasijumaRef": "",
            "lasijumsNos": "",
            "lasijumstext": "",
            "atbildesReference": "",
            "vers1": "",
            "resp": "",
            "vers2": ""
        },
        2: {
            "lasijumstitle": "",
            "lasijumaRef": "" + ai(),
            "lasijumsNos": "",
            "lasijumstext": "",
            "atbildesReference": "",
            "vers1": "",
            "resp": "",
            "vers2": ""
        }
    },
	22: {
        "atb1": "",
        "atb2": "",
        1: {
            "lasijumstitle": "",
            "lasijumaRef": "",
            "lasijumsNos": "",
            "lasijumstext": "",
            "atbildesReference": "",
            "vers1": "",
            "resp": "",
            "vers2": ""
        },
        2: {
            "lasijumstitle": "",
            "lasijumaRef": "" + ai(),
            "lasijumsNos": "",
            "lasijumstext": "",
            "atbildesReference": "",
            "vers1": "",
            "resp": "",
            "vers2": ""
        }
    },
	23: {
        "atb1": "",
        "atb2": "",
        1: {
            "lasijumstitle": "",
            "lasijumaRef": "",
            "lasijumsNos": "",
            "lasijumstext": "",
            "atbildesReference": "",
            "vers1": "",
            "resp": "",
            "vers2": ""
        },
        2: {
            "lasijumstitle": "",
            "lasijumaRef": "" + ai(),
            "lasijumsNos": "",
            "lasijumstext": "",
            "atbildesReference": "",
            "vers1": "",
            "resp": "",
            "vers2": ""
        }
    },
	24: {
        "atb1": "",
        "atb2": "",
        1: {
            "lasijumstitle": "",
            "lasijumaRef": "",
            "lasijumsNos": "",
            "lasijumstext": "",
            "atbildesReference": "",
            "vers1": "",
            "resp": "",
            "vers2": ""
        },
        2: {
            "lasijumstitle": "",
            "lasijumaRef": "" + ai(),
            "lasijumsNos": "",
            "lasijumstext": "",
            "atbildesReference": "",
            "vers1": "",
            "resp": "",
            "vers2": ""
        }
    }
	}
}