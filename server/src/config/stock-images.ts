/**
 * Headquarters photographs for the tickers we poll, from Wikimedia Commons via
 * Wikidata (ticker P249 -> image P18).
 *
 * Why this source: the news feed itself carries NO images (0 of 1,067 items
 * measured), Alpaca's logo endpoint returns 403, Clearbit's free logo API is
 * shut down, and logo.dev needs an account. Commons accepts only freely
 * licensed files, unlike en.wikipedia, which hosts company logos under
 * non-free "fair use" rationales that do not extend to a commercial app.
 *
 * Coverage: 116 of 173 tickers (67%).
 *
 * LICENSING, UNRESOLVED: 100 of these require the photographer to be credited,
 * which `imageCredit` carries into the reel's footer. 79 are share-alike
 * (CC BY-SA). Share-alike can be read to require that a work incorporating the
 * photo be released under the same licence, which would cover the reel itself.
 * That question is open and is a decision for a lawyer, not for this file.
 * Set REEL_IMAGES_SHARE_ALIKE=false to use only the CC0 and public-domain
 * photographs, which carry no such condition.
 */
export type StockImage = { url: string; licence: string; artist: string };

export const STOCK_IMAGES: Record<string, StockImage> = {
	AAL: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/N189AN%20KJFK%20%2837741857042%29.jpg?width=1400', licence: 'CC BY-SA 2.0', artist: 'Venkat Mangudi' },
	AAPL: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Apple%20park%20cupertino%202019.jpg?width=1400', licence: 'CC BY-SA 3.0 de', artist: 'Arne Müseler' },
	ABNB: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/888%20Brannan%2C%20San%20Francisco%2C%202016.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Dllu' },
	ACN: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Grand%20Canal%20Square%20-%20panoramio.jpg?width=1400', licence: 'CC BY-SA 3.0', artist: 'William Murphy' },
	ADBE: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Adobe%20World%20Headquarters.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Coolcaesar' },
	AEP: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/AEP%20building.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Ɱ' },
	AIG: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/AIG%20Headquarters.jpg?width=1400', licence: 'Public domain', artist: 'Marc Bryan-Brown' },
	ALL: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Allstate%20store.JPG?width=1400', licence: 'CC BY-SA 3.0', artist: 'Stu pendousmat (talk)' },
	AMD: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/2485%20Augustine%20Drive%20headquarters%20in%20Santa%20Clara%2C%20California.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Coolcaesar' },
	AMGN: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Amgenheadquarters.jpg?width=1400', licence: 'CC BY-SA 3.0', artist: 'Coolcaesar' },
	AMZN: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Amazon%20Tower%20I%20topped%20out%2C%20June%202015.jpg?width=1400', licence: 'CC BY-SA 2.0', artist: 'SounderBruce' },
	APD: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Air%20Products%20Headquarters%2C%20Trexlertown.JPG?width=1400', licence: 'CC BY-SA 3.0', artist: 'CyberXRef' },
	AVGO: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Broadcom%20Headquarters%20San%20Jose.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Coolcaesar' },
	AXP: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/American%20Express%20Company%20Building%2065%20Broadway%20entrance.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Beyond My Ken' },
	BA: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/2004-09-14%201680x3000%20chicago%20boeing%20building.jpg?width=1400', licence: 'Attribution', artist: 'J. Crocker' },
	BAC: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bank%20of%20America%20Corporate%20Center%20Charlotte%2C%20North%20Carolina.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Kiran891' },
	BIIB: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Biogen.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Astrophobe' },
	BLK: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/50%20Hudson%20Yards.png?width=1400', licence: 'CC BY-SA 4.0', artist: 'Dazzling4' },
	BNTX: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mainz.BioNTechSE.20200731.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Epizentrum' },
	C: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/388%20Greenwich%20Street%20from%20Battery%20Park%20City%20North%20Esplanade.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Beyond My Ken' },
	CAT: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Caterpillarhq.JPG?width=1400', licence: 'Public domain', artist: 'User: (WT-shared) Ethajek at  wts wikivoyage' },
	CCI: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cci%20hq.jpg?width=1400', licence: 'CC0', artist: 'ParaguaneroSwag at English Wikipedia' },
	CCL: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Carnivalcruiselinesheadquarters.jpg?width=1400', licence: 'CC BY-SA 3.0', artist: 'Coolcaesar at English Wikipedia' },
	CI: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Connecticut%20General%20Life%20Insurance%20Company%20Headquarters.JPG?width=1400', licence: 'CC BY-SA 3.0', artist: 'Sphilbrick' },
	CMG: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chipotle%20Brandon.jpeg?width=1400', licence: 'CC BY-SA 3.0', artist: 'User:proshob' },
	COF: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Capital%20One%20World%20Headquarters.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Lluck002' },
	COIN: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Congrats%20Brian%20Armstrong%20on%20the%20Coinbase%20IPO%21%20%2851124145378%29.jpg?width=1400', licence: 'CC BY 2.0', artist: 'Steve Jurvetson from Los Altos, USA' },
	COP: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/CPbuilding%20Anch-AK.jpg?width=1400', licence: 'CC BY 3.0', artist: 'Jack Bohannon -- Ak49north' },
	COST: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Costcoheadquarters.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Coolcaesar' },
	CRM: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Salesforce%20Tower%20SF%202017%20%28cropped%29.jpg?width=1400', licence: 'CC BY-SA 2.0', artist: 'homebucket' },
	CSCO: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cisco%20Systems%20Headquarters%20%28Building%2010%29%2C%20Cisco%20San%20Jose%20Main%20Campus.jpg?width=1400', licence: 'CC BY 2.0', artist: 'Travis Wise' },
	CVX: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chevron%20Headquarters%202022.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'InvadingInvader' },
	DAL: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/N508DN%2C%20a350%20%2839758160940%29.jpg?width=1400', licence: 'CC BY 2.0', artist: 'Jeroen Stroes Aviation Photography from Netherlands' },
	DASH: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Track%20Cleanup%20Sonoma%202022.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'TaurusEmerald' },
	DE: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mannheim%20-%20John%20Deere.JPG?width=1400', licence: 'CC BY-SA 3.0', artist: 'Radosław Drożdżewski (Zwiadowca21)' },
	DG: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/DGheadquartersTN.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Excel23' },
	DIS: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Walt%20Disney%20Studios%20Alameda%20Entrance.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Coolcaesar' },
	DLTR: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Dollar%20Tree%2C%20Griffin.JPG?width=1400', licence: 'CC BY-SA 3.0', artist: 'Michael Rivera' },
	DOCU: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/DocuSignHeadquarters.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Coolcaesar' },
	DPZ: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Domino%27s%20Pizza%20Lobby%20Entrance%20Domino%27s%20Farms%20Ann%20Arbor%20Township%20Michigan.JPG?width=1400', licence: 'CC BY 3.0', artist: 'Dwight Burdette' },
	F: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/FordGlassHouse.jpg?width=1400', licence: 'CC BY 3.0', artist: 'Dave Parker' },
	FCX: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/One%20Central%20Park%20East%20-%20West%20-%202011-04-15.JPG?width=1400', licence: 'CC BY-SA 3.0', artist: 'Cygnusloop99' },
	GILD: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/333%20Lakeside%20Drive.jpg?width=1400', licence: 'CC BY 4.0', artist: 'Coolcaesar' },
	GM: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/GM%20Renaissance%20Center%20-%20H%C3%B4tel%20le%20plus%20haut%20en%20Am%C3%A9rique%20du%20Nord%20-%20panoramio.jpg?width=1400', licence: 'CC BY 3.0', artist: 'Bohao Zhao' },
	GOLD: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/NYSE%20Arca%20Gold%20BUGS%20Index.png?width=1400', licence: 'CC BY-SA 3.0', artist: 'Jashuah' },
	GOOGL: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Google%20Campus%2C%20Mountain%20View%2C%20CA.jpg?width=1400', licence: 'CC BY 3.0', artist: 'Austin McKinley' },
	GS: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/GoldmanSachsHeadquarters.JPG?width=1400', licence: 'CC BY-SA 3.0', artist: 'Quantumquark' },
	HD: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Home%20Depot%20aerial.jpg?width=1400', licence: 'CC0', artist: 'Wikideas1' },
	HLT: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hilton%20Worldwide%20headquarters%20in%20Virginia%20seen%20from%20Jones%20Branch%20Drive.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Altercari' },
	HON: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/HON%20HQ%20photo.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'David Joseph Photography' },
	INTC: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/2200%20Mission%20College%20Boulevard.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Coolcaesar' },
	INTU: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Intuitheadquarters.jpg?width=1400', licence: 'CC BY-SA 3.0', artist: 'User Coolcaesar on en.wikipedia.' },
	ISRG: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Laproscopic%20Surgery%20Robot.jpg?width=1400', licence: 'CC BY-SA 3.0', artist: 'Nimur at English Wikipedia' },
	JNJ: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Johnson%20%26%20Johnson%20HQ%20-%20IMG%202615.JPG?width=1400', licence: 'Public domain', artist: 'Daderot' },
	JPM: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/383%20Madison%20Ave%20New%20York.jpg?width=1400', licence: 'CC BY-SA 3.0', artist: 'Percival Kestreltail' },
	KO: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Coca-ColaHQ.jpg?width=1400', licence: 'Public domain', artist: 'The original uploader was Autiger at English Wikipedia.' },
	KR: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cincinnati-kroger-building.jpg?width=1400', licence: 'Public domain', artist: 'Derek Jensen' },
	LCID: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lucid%20Showroom%20Miami%20Worldcenter%2029%20June%202023%20-%202.jpg?width=1400', licence: 'CC BY 2.0', artist: 'Phillip Pessar' },
	LI: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Li%20Auto%20Beijing%20Manufacturing%20Base%20%2820240329140107%29.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'N509FZ' },
	LIN: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Storage%20tanks%20by%20Linde%20group%2C%20Schiedam-8228.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Raimond Spekking' },
	LLY: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Eli%20Lilly%20Corporate%20Center%2C%20Indianapolis%2C%20Indiana%2C%20USA.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Momoneymoproblemz' },
	LOW: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lowe%E2%80%99s%2C%20Chico%20%282026%29-L1000836.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Frank Schulenburg' },
	LUV: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Southwest%20Airlines%20plane.jpg?width=1400', licence: 'CC BY 2.0', artist: 'Luiz Eduardo' },
	MCD: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/New-McDonald-HU-lg%20%2843261171540%29.jpg?width=1400', licence: 'CC BY-SA 2.0', artist: 'Dirk Tussing from Chicago IL, United States' },
	MDB: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/MongoDB%20Palo%20Alto%20Office%202.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'BrokenSegue' },
	MDT: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/2009-0610-001-Fridley-MedtronicHQ.JPG?width=1400', licence: 'CC BY 3.0', artist: 'Bobak Ha\'Eri' },
	MET: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/MetLIfe%20GC.JPG?width=1400', licence: 'CC BY-SA 4.0', artist: 'Jnn13' },
	META: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Meta%20HQ%202023.png?width=1400', licence: 'CC BY-SA 4.0', artist: 'InvadingInvader' },
	MPC: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Marathon%20Petroleum%20Co.%20HQ.JPG?width=1400', licence: 'Public domain', artist: 'The original uploader was Avanatt at English Wikipedia.' },
	MRK: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Merck%20office%20Upper%20Gwynedd%20Township%20Montgomery%20County.jpg?width=1400', licence: 'CC BY-SA 2.0', artist: 'Montgomery County Planning Commission' },
	MRNA: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Moderna%20Headquarters%2C%20December%202020.jpg?width=1400', licence: 'CC BY 4.0', artist: 'Fletcher' },
	MS: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Morgan%20Stanley%20Times%20Square.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'PLBechly' },
	MSFT: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Aerial%20Microsoft%20West%20Campus%20August%202009.jpg?width=1400', licence: 'Public domain', artist: 'Jelson25' },
	NET: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cloudflare%20office%20entrance%20area.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'HaeB' },
	NFLX: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/101%20Albright%20Way.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Coolcaesar' },
	NIO: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/NIO%20House.jpg?width=1400', licence: 'CC BY 2.0', artist: 'bfishadow' },
	NKE: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nike%20Campus%2C%20Beaverton%20-%20DPLA%20-%20ffa63f1bbaf5cd21aeada3d3978db2b0.jpg?width=1400', licence: 'CC BY 4.0', artist: 'Gary Halvorson, Oregon State Archives' },
	NOW: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/ServiceNowGlobalHQ.jpg?width=1400', licence: 'CC0', artist: 'Donny Gonzo' },
	NVDA: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/NVIDIA%20Headquarters.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Coolcaesar' },
	PANW: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Palo%20Alto%20Networks%20Headquarters%20South%20Side%202018.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Namaste jinx' },
	PEP: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/PepsiCoHQPurchaseNY.jpg?width=1400', licence: 'CC BY-SA 2.0', artist: 'Peter Bond from Philadelphia, USA' },
	PFE: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pfizer%20World%20Headquarters%20Entrance.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Coolcaesar' },
	PG: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cincinnati-procter-and-gamble-headquarters.jpg?width=1400', licence: 'CC BY 2.0', artist: '' },
	PLD: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pier%201%20from%20the%20water%2C%20June%202019.JPG?width=1400', licence: 'CC BY-SA 3.0', artist: 'Pi.1415926535' },
	PNC: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/PNC%20Plaza.JPG?width=1400', licence: 'CC BY-SA 3.0', artist: 'SimonP at en.wikipedia' },
	PRU: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Newark%20skyline%20Prudential%20Headquarters.jpg?width=1400', licence: 'CC BY-SA 3.0', artist: 'Fody' },
	QCOM: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Qualcomm%20headquarters.jpg?width=1400', licence: 'CC BY-SA 3.0', artist: 'Coolcaesar at en.wikipedia' },
	RCL: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Royal%20Caribbean%20headquarters.jpg?width=1400', licence: 'CC BY-SA 3.0', artist: 'Coolcaesar at en.wikipedia' },
	REGN: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/New%20Eastview%20office%20bldg%20jeh.jpg?width=1400', licence: 'CC0', artist: 'Jim.henderson' },
	RIVN: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rivian%20Normal%20Plant%20Floor.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Photo by Rivian.' },
	RTX: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Raytheon%20headquarters.jpg?width=1400', licence: 'CC BY-SA 3.0', artist: 'Coolcaesar at English Wikipedia' },
	SBUX: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Starbuckscenter.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Coolcaesar' },
	SCHW: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/53rd%20St%206th%20Av%20td%2019%20-%20CBS%20Building.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Tdorante10' },
	SHW: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sherwin%20Williams%20Orenco%20-%20Hillsboro%2C%20Oregon.JPG?width=1400', licence: 'CC BY-SA 3.0', artist: 'M.O. Stevens' },
	SLB: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SchlumbergerSolutionsCenterHoustonTX.JPG?width=1400', licence: 'Public domain', artist: 'WhisperToMe' },
	SPG: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Simon%20HQs.jpg?width=1400', licence: 'Public domain', artist: 'The original uploader was Me at English Wikipedia.' },
	SPGI: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/55%20Water%20Street%20and%20north%20wing.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Beyond My Ken' },
	SYK: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Stryker-headquarters%20%282%29.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Vraal48' },
	T: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/AT%26THQDallas.jpg?width=1400', licence: 'Public domain', artist: 'FoUTASportscaster' },
	TGT: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Target2398.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Skinner2398' },
	TMO: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Thermo%20Fisher%20headquarters.jpg?width=1400', licence: 'CC BY-SA 3.0', artist: 'Coolcaesar at en.wikipedia' },
	TRV: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Prospect%20Street%2C%20Hartford.jpg?width=1400', licence: 'CC BY-SA 3.0', artist: 'GK tramrunner229' },
	TSLA: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gigafactory%20Texas%20Building%201%20June%202022.jpg?width=1400', licence: 'CC BY 4.0', artist: 'Larry D. Moore' },
	TXN: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/TI%20signboard%20Dallas.png?width=1400', licence: 'CC BY 3.0', artist: 'Texas Instruments' },
	UAL: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/United%20Airlines%2C%20N69063%2C%20Boeing%20767-424%20ER%20%2849597633137%29.jpg?width=1400', licence: 'CC BY-SA 2.0', artist: 'Anna Zvereva from Tallinn, Estonia' },
	UBER: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Self%20driving%20Uber%20prototype%20in%20San%20Francisco.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Dllu' },
	USB: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/US%20Bancorp%20Center%20Minneapolis%201.jpg?width=1400', licence: 'CC BY-SA 3.0', artist: 'AlexiusHoratius' },
	V: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Visa%20headquarters%20-%20August%202025%20-%20Sarah%20Stierch.jpg?width=1400', licence: 'CC0', artist: 'Missvain' },
	VLO: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Valero%20campus%20%282%29.JPG?width=1400', licence: 'CC BY 3.0', artist: 'Zereshk' },
	VZ: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Verizon%20Building%20%288156005279%29.jpg?width=1400', licence: 'CC BY 2.0', artist: 'Eden, Janine and Jim from New York City' },
	WFC: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Wellsfargohq.jpg?width=1400', licence: 'CC BY-SA 3.0', artist: 'Laimerpramer' },
	WMT: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Walmart%207.jpg?width=1400', licence: 'CC0', artist: 'Wikideas1' },
	XOM: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Exxon%20Mobil%20Building%20-%20Flickr%20-%20pinemikey.jpg?width=1400', licence: 'CC BY-SA 2.0', artist: 'Michael Martin from Cypress, Texas' },
	XPEV: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SZ%20%E6%B7%B1%E5%9C%B3%20Shenzhen%20%E9%BE%8D%E8%8F%AF%20Longhua%20Rainbow%20Shopping%20Mall%20shop%20%E5%B0%8F%E9%B5%AC%20car%20showroom%20May%202023%20Px3%2001.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Mintzeqlaz 0519' },
	YUM: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tacobellkfcrestaurants.jpg?width=1400', licence: 'CC BY-SA 3.0', artist: 'Coolcaesar at English Wikipedia' },
	ZM: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Zoomheadquarters.jpg?width=1400', licence: 'CC BY-SA 4.0', artist: 'Coolcaesar' },
};

/** True for licences whose share-alike clause is the open question above. */
export const isShareAlike = (licence: string) => licence.includes('SA');

export const imageFor = (ticker: string, allowShareAlike: boolean): StockImage | undefined => {
	const img = STOCK_IMAGES[ticker];
	if (!img) return undefined;
	if (!allowShareAlike && isShareAlike(img.licence)) return undefined;
	return img;
};

export default STOCK_IMAGES;
