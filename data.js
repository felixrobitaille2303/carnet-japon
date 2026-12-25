// Quartiers : [ville, nom, latitude, longitude] (position approximative de la station)
const AREAS = {
 ueno:["Tokyo","Ueno",35.7138,139.7770], asakusa:["Tokyo","Asakusa",35.7119,139.7967], kappa:["Tokyo","Kappabashi",35.7142,139.7885],
 omote:["Tokyo","Omotesando",35.6653,139.7125], hara:["Tokyo","Harajuku",35.6695,139.7050], ginza:["Tokyo","Ginza",35.6717,139.7650],
 daikan:["Tokyo","Daikanyama",35.6481,139.7033], ebisu:["Tokyo","Ebisu",35.6467,139.7101], shibuya:["Tokyo","Shibuya",35.6590,139.7005],
 uehara:["Tokyo","Yoyogi-Uehara",35.6690,139.6797], naka:["Tokyo","Nakameguro",35.6442,139.6990], shimo:["Tokyo","Shimokitazawa",35.6615,139.6680],
 sancha:["Tokyo","Sangenjaya",35.6436,139.6702], ikebu:["Tokyo","Ikebukuro",35.7295,139.7109], ryogoku:["Tokyo","Ryogoku",35.6960,139.7934],
 sendagaya:["Tokyo","Sendagaya",35.6812,139.7113], shinjuku:["Tokyo","Shinjuku",35.6896,139.7006], toranomon:["Tokyo","Toranomon",35.6702,139.7499],
 kiyosumi:["Tokyo","Kiyosumi-Shirakawa",35.6822,139.7989], roppongi:["Tokyo","Roppongi",35.6627,139.7311], nihon:["Tokyo","Nihonbashi",35.6820,139.7737],
 hama:["Tokyo","Hamamatsucho",35.6554,139.7571], shirokane:["Tokyo","Shirokanedai",35.6380,139.7262], kanegafuchi:["Tokyo","Kanegafuchi",35.7336,139.8203],
 kanda:["Tokyo","Kanda",35.6917,139.7709], gakugei:["Tokyo","Gakugei-Daigaku",35.6288,139.6853], ikejiri:["Tokyo","Ikejiri-Ohashi",35.6506,139.6845],
 akasaka:["Tokyo","Akasaka",35.6722,139.7364], asakusabashi:["Tokyo","Asakusabashi",35.6974,139.7850], gotanda:["Tokyo","Gotanda",35.6262,139.7236],
 mejiro:["Tokyo","Mejiro",35.7212,139.7066], koma:["Tokyo","Komagome",35.7365,139.7470], kichi:["Tokyo","Kichijoji",35.7031,139.5798], toyosu:["Tokyo","Toyosu",35.6549,139.7963],
 itabashi:["Tokyo","Itabashi",35.7455,139.7194],
 asahi:["Hokkaido","Asahikawa",43.7640,142.3580], furano:["Hokkaido","Furano",43.3420,142.3830], susukino:["Hokkaido","Sapporo, Susukino",43.0555,141.3530], sapporo:["Hokkaido","Sapporo, centre",43.0640,141.3480], otaru:["Hokkaido","Otaru",43.1977,140.9937], niseko:["Hokkaido","Niseko et Kutchan",42.9017,140.7587], chitose:["Hokkaido","Chitose",42.8280,141.6520],
 nakanob:["Tokyo","Nakano",35.7070,139.6657], hatagaya:["Tokyo","Hatagaya",35.6771,139.6766], komazawa:["Tokyo","Komazawa",35.6335,139.6617],
 tsuki:["Tokyo","Tsukishima",35.6645,139.7840], minowa:["Tokyo","Minami-Senju",35.7331,139.7990], hiroo:["Tokyo","Hiroo",35.6506,139.7223], otsuka:["Tokyo","Otsuka",35.7317,139.7289],
 yotsuya:["Tokyo","Yotsuya",35.6860,139.7302], jiyu:["Tokyo","Jiyugaoka",35.6073,139.6690], kameido:["Tokyo","Kameido",35.6974,139.8263], monnaka:["Tokyo","Monzen-Nakacho",35.6719,139.7960],
 kayaba:["Tokyo","Kayabacho",35.6797,139.7800], asagaya:["Tokyo","Asagaya",35.7049,139.6359], shimbamba:["Tokyo","Shimbamba",35.6178,139.7414], iriya:["Tokyo","Iriya",35.7206,139.7842],
 nishijin:["Kyoto","Nishijin",35.0290,135.7475], nanajo:["Kyoto","Nanajo",34.9895,135.7690], taisho:["Osaka","Taisho",34.6656,135.4790],
 nijo:["Kyoto","Nijo",35.0142,135.7482], gion:["Kyoto","Gion",35.0038,135.7722], shiyakusho:["Kyoto","Sanjo et hôtel de ville",35.0110,135.7677],
 kawara:["Kyoto","Kawaramachi",35.0035,135.7688], gojo:["Kyoto","Kiyomizu-Gojo",34.9958,135.7684], karasuma:["Kyoto","Karasuma",35.0036,135.7603],
 marutamachi:["Kyoto","Marutamachi",35.0168,135.7596], nishiki:["Kyoto","Marché Nishiki",35.0050,135.7649], fushimi:["Kyoto","Fushimi",34.9325,135.7610],
 kyosta:["Kyoto","Gare de Kyoto",34.9858,135.7588], jujo:["Kyoto","Jujo",34.9738,135.7520], okazaki:["Kyoto","Okazaki",35.0130,135.7830], kitayama:["Kyoto","Kitayama",35.0505,135.7645], imadegawa:["Kyoto","Imadegawa",35.0301,135.7596],
 horie:["Osaka","Horie",34.6722,135.4950], shinsai:["Osaka","Shinsaibashi",34.6751,135.5005], umeda:["Osaka","Umeda",34.7025,135.4970], nakatsu:["Osaka","Nakatsu",34.7096,135.4975],
 namba:["Osaka","Namba",34.6655,135.5018], minamimori:["Osaka","Minamimorimachi",34.6976,135.5115], tamatsukuri:["Osaka","Tamatsukuri",34.6733,135.5325],
 hommachi:["Osaka","Hommachi",34.6826,135.5020], tani:["Osaka","Tanimachi",34.6815,135.5175], kitahama:["Osaka","Kitahama",34.6917,135.5065],
 tenroku:["Osaka","Tenjinbashi-suji 6",34.7107,135.5112], fukushima:["Osaka","Fukushima",34.6972,135.4865], juso:["Osaka","Juso",34.7200,135.4822],
 awaji:["Osaka","Awaji",34.7383,135.5176], tennoji:["Osaka","Tennoji",34.6535,135.5190], sakai:["Osaka","Sakai",34.5830,135.4730], nakano:["Osaka","Nakanoshima",34.6920,135.4915], castle:["Osaka","Château d'Osaka",34.6873,135.5262],
 kojima:["Okayama","Kojima",34.4640,133.8080], kurashiki:["Okayama","Kurashiki",34.5960,133.7717], okayama:["Okayama","Okayama",34.6657,133.9180]
};
const SRC = {
 tb:["Tabelog",""], denT:["Time Out Tokyo, 2024","https://timeout.com/tokyo/shopping/the-best-denim-shops-in-tokyo"],
 denO:["Time Out Osaka, 2026","https://www.timeout.com/osaka/shopping/the-best-denim-stores-in-osaka"],
 kap:["Tokyo Cheapo, 2024","https://tokyocheapo.com/shopping-2/kappabashi-knife-shopping-tokyo/"],
 kyk:["Where and Wander, 2026","https://whereandwander.com/kyoto-japanese-knife-buying-guide/"],
 vin:["Time Out Tokyo, 2024","https://timeout.com/tokyo/shopping/7-best-vintage-shops-for-designer-labels-in-tokyo"],
 arc:["Time Out Tokyo, 2022","https://www.timeout.com/tokyo/shopping/archive-store"],
 www:["Who What Wear, 2026","https://www.whowhatwear.com/living/travel/best-vintage-shopping-tokyo"],
 lj:["Live Japan, 2026","https://livejapan.com/en/in-kansai/in-pref-osaka/in-umeda_osaka-station_kitashinchi/article-a2000829"],
 flip:["Flip Japan Guide, 2026","https://flipjapanguide.com/best-breweries-in-tokyo/"], hop:["Hop Culture, 2025","https://www.hopculture.com/?p=27102"],
 ari:["Arigato Travel, 2025","https://www.arigatotravel.com/blog/beer-lovers-guide-to-osaka"],
 sake:["Time Out Tokyo, 2020","https://www.timeout.com/tokyo/bars-and-pubs/best-sake-bars-in-tokyo"],
 momo:["Site de Momotaro","https://momotaro-jeans.com/stores"], kbc:["Site de Kyoto Brewing","https://kyotobrewing.com/en/pages/taproom"],
 ichi:["Site d'Ichimonji","https://global.ichimonji.co.jp/pages/store-guide"], sk:["Japan Guide","https://brands.japan-guide.com/facility/jikko/"],
 den:["Office du tourisme de Sakai","https://sakai-tcb.or.jp/en/spot/detail/309"],
 koj:["Office national du tourisme","https://www.japan.travel/en/spot/917/"], hed:["Heddels, 2014","https://www.heddels.com/?p=26711"],
 edo:["Time Out Tokyo, 2025","https://www.timeout.com/tokyo/news/the-edo-tokyo-museum-will-finally-reopen-in-march-2026-120825"],
 mori:["Time Out Tokyo, 2026","https://www.timeout.com/tokyo/news/two-major-tokyo-museums-are-closing-for-renovations-082826"],
 cta:["Craft + Tailored, 2023","https://journal.craftandtailored.com/tokyo-watch-buyers-guide/"],
 bbd:["Blackbird, 2018","https://www.blackbird-watchmanual.com/manual/happenings/watch-hunting-in-tokyo/"],
 ljo:["Live Japan, fév. 2026","https://livejapan.com/ja/in-kansai/in-pref-osaka/in-namba_dotonbori_shinsaibashi/article-a2001016/"],
 ljk:["Live Japan, 2023","https://livejapan.com/ja/in-kansai/in-pref-osaka/in-umeda_osaka-station_kitashinchi/article-a2000828/"],
 uni:["Gear Patrol, 2019","https://www.gearpatrol.com/watches/a603218/unimatic-modelo-uno-u1-biotop-edition/"],
 tout:["Time Out Tokyo (en japonais)","https://www.timeout.jp/tokyo/ja/%E3%83%90%E3%83%BC/tout-natural-wine-and-music-bar"],
 t100:["Tabelog 100, izakayas 2026","https://award.tabelog.com/hyakumeiten/izakaya_east/2026"],
 kaku:["Tabelog, sélection de bars debout, 2025","https://tabelog.com/matome/29100/"],
 oce:["OCEANS (Japon), 2026","https://oceans.tokyo.jp/article/detail/53937"], ocw:["OCEANS (Japon), 2026","https://oceans.tokyo.jp/article/detail/53939"],
 yoi:["Tourisme de Kyoto, déc. 2026","https://ja.kyoto.travel/times/night/article/single.php?id=623"], yoj:["Tourisme de Kyoto, juil. 2026","https://ja.kyoto.travel/times/night/article/single.php?id=571"],
 me:["Suggestion de Claude, non vérifiée en ligne",""]
};
// Tables Tabelog : quartier|cat|nom|description|note|avis|budget min|budget max|fermé (0=dim)|chemin
const TB = `
shirokane|resto|Sanwa|Italien, steak et bar à tapas|4.44|521|20000|29999|2,3|tokyo/A1316/A131602/13264755
kanegafuchi|resto|Toritanaka|Yakitori de quartier, loin des circuits|4.27|417|10000|14999||tokyo/A1312/A131203/13285811
shimo|resto|Pepe Rosso|Italien et vin, près d'Ikenoue|3.90|525|10000|14999|1|tokyo/A1318/A131801/13243643
hama|resto|Munch's Burger Shack|Hamburger, très fréquenté|3.77|3161|2000|2999|1,2|tokyo/A1314/A131401/13121856
kanda|resto|Budouya|Cari indien et izakaya|3.75|1067|4000|4999|0|tokyo/A1310/A131002/13036906
gakugei|resto|Yakitori Uu.|Yakitori à deux pas de la gare|3.75|404|8000|9999|0|tokyo/A1317/A131702/13253473
daikan|resto|have more curry|Cari créatif|3.74|856|1000|1999|6|tokyo/A1303/A130301/13254583
ikejiri|resto|Shunsai Ogura Ya|Cuisine japonaise de saison, poisson|3.74|322|6000|7999|0|tokyo/A1317/A131705/13123615
sendagaya|resto|Blakes for Journey|Cari et bar, vers Kita-Sando|3.73|640|2000|2999||tokyo/A1306/A130601/13195491
roppongi|resto|Osoba no Koga|Soba et izakaya, vers Nogizaka|3.72|1095|6000|7999|2,3|tokyo/A1307/A130701/13047594
shibuya|resto|Sanchokuya Taka|Izakaya de poisson, côté Shinsen|3.72|557|10000|14999||tokyo/A1303/A130301/13008327
shirokane|resto|Yakitori um|Yakitori|3.72|105|10000|14999||tokyo/A1316/A131602/13299388
asakusabashi|resto|Gracia|Cuisine yoshoku|3.71|1279|3000|3999|1,0|tokyo/A1311/A131103/13130729
akasaka|resto|aniko|Italien et bar à vin|3.71|765|10000|14999|0|tokyo/A1308/A130801/13240038
shibuya|resto|Tori Chataro|Yakitori haut de gamme|4.47|802|20000|29999|1,2|tokyo/A1303/A130301/13157208
ikebu|resto|Kabuto|Anguille grillée|4.46|1449|15000|19999||tokyo/A1305/A130501/13016660
ginza|resto|Ginza Shinohara|Kaiseki, pour une grande occasion|4.59|1483|40000|49999|0|tokyo/A1301/A130101/13200949
gotanda|sake|sign|Ramen et saké|3.73|1895|1000|1999|0|tokyo/A1316/A131603/13250923
toranomon|sake|Soba Kiri Sake Daigu|Soba et saké|3.71|228|6000|7999|6,0|tokyo/A1308/A130802/13130565
asakusa|sake|Azumabashi Yabusoba|Soba, saké et shochu|3.70|899|2000|2999|1,2|tokyo/A1311/A131102/13007981
kappa|sake|Tachinomi Asakusa Sharemon|Bar debout, izakaya et saké|3.69|383|3000|3999|1|tokyo/A1311/A131102/13205183
sendagaya|sake|Matsunaga|Soba fait main et saké|3.68|735|2000|2999|0|tokyo/A1306/A130601/13024514
ginza|sake|Ginza Izariya|Cuisine japonaise, saké et vin|3.68|277|15000|19999|0|tokyo/A1301/A130101/13060453
kappa|sake|Tori Nao|Yakitori et saké|3.66|194|6000|7999|1|tokyo/A1311/A131102/13172840
nijo|resto|Karasemi Tei|Tonkatsu et yoshoku|3.76|532|3000|3999|3|kyoto/A2601/A260203/26030601
gion|resto|Gion Rohan|Izakaya soigné|3.76|306|10000|14999|0|kyoto/A2601/A260301/26021262
shiyakusho|resto|Akagakiya|Izakaya, plus de 1000 avis|3.71|1016|3000|3999|0|kyoto/A2601/A260302/26001072
kawara|resto|Takatsuji Kasui|Izakaya|3.70|373|5000|5999||kyoto/A2601/A260201/26039136
gojo|resto|Sakura Bar|Izakaya de poisson|3.67|145|3000|3999|0|kyoto/A2601/A260201/26006086
gojo|resto|Sichuan to Sake Yuan|Cuisine du Sichuan et saké|3.66|45|8000|9999|1|kyoto/A2601/A260201/26044359
shiyakusho|resto|Soba Roujina|Soba et izakaya|3.65|664|2000|2999|1|kyoto/A2601/A260202/26023992
karasuma|resto|Mescita Pane e Vino|Italien et steak|3.65|140|10000|14999|0|kyoto/A2601/A260202/26025955
kyosta|resto|Yoshida Yama Seseri|Yakitori et viandes|3.64|239|5000|5999|6,0|kyoto/A2601/A260101/26030970
marutamachi|resto|nanaharu|Petit izakaya|3.64|55|6000|7999|3|kyoto/A2601/A260202/26041766
gion|sake|Takocho|Oden et saké|3.72|262|6000|7999|2,3,4|kyoto/A2601/A260301/26001610
imadegawa|sake|Sobaya Nikola|Soba et saké|3.63|330|8000|9999|2,3|kyoto/A2601/A260202/26000514
fushimi|sake|Fushimi Sakagura Koji|Bar et izakaya du quartier des brasseurs|3.57|455|2000|2999||kyoto/A2601/A260601/26027659
karasuma|sake|Sake Hall Masuya|Saké et izakaya|3.56|269|3000|3999|3|kyoto/A2601/A260201/26029819
fushimi|sake|Sakagura Bar En|Bar à saké de Fushimi|3.53|160|1000|1999|3|kyoto/A2601/A260601/26007340
kawara|sake|Shuten Nishikawa Yanagikoji|Izakaya et saké en ruelle|3.52|88|3000|3999||kyoto/A2601/A260201/26035163
minamimori|resto|Sumisho Mikuriya|Yakitori, la mieux notée des adresses cachées d'Osaka|3.98|272|15000|19999||osaka/A2701/A270103/27106249
tamatsukuri|resto|Nagahori|Izakaya créatif|3.76|504|10000|14999|1,0|osaka/A2701/A270204/27000581
hommachi|resto|Sumibi Yakitori Ikoka|Yakitori au charbon|3.73|582|6000|7999||osaka/A2701/A270106/27092595
tani|resto|New Babe|Tonkatsu|3.70|1248|3000|3999||osaka/A2701/A270104/27121557
kitahama|resto|Columbia8 Kitahama|Cari et bar|3.70|1112|1000|1999|1,0|osaka/A2701/A270102/27015618
namba|resto|Sakana Tetsu|Izakaya et oden|3.70|348|6000|7999|0|osaka/A2701/A270202/27050565
shinsai|resto|Yoshitaka|Oden créatif|3.70|111|10000|14999|1|osaka/A2701/A270201/27083805
tani|resto|Shimanouchi Fujimaru Jozosho|Italien et bar à vin|3.69|772|6000|7999|2,3|osaka/A2701/A270204/27071950
tenroku|resto|PotaLa|Italien et pâtes|3.69|163|5000|5999||osaka/A2701/A270103/27137077
tenroku|resto|Shokudo Kuro Usagi|Izakaya chinois et dim sum|3.68|916|4000|4999|2|osaka/A2701/A270103/27136227
fukushima|resto|Sakenameshi Brio|Izakaya|3.68|214|8000|9999|3,0|osaka/A2701/A270108/27130963
tennoji|sake|Shitennoji Hayauchi|Soba et saké|3.68|523|4000|4999|3|osaka/A2701/A270203/27049805
hommachi|sake|Nihonshu Zanmai Utsutsu Yo|Izakaya voué au saké|3.64|215|8000|9999|0|osaka/A2701/A270106/27057950
fukushima|sake|Sake to Meshi Komemaru|Bar debout, saké et petits plats|3.62|369|3000|3999|3|osaka/A2701/A270108/27136948
fukushima|sake|Santoku Rokumi Fukushima|Bar debout, poisson et saké|3.61|642|4000|4999||osaka/A2701/A270108/27084630
namba|sake|Tosui|Izakaya et saké|3.61|216|6000|7999|0|osaka/A2701/A270202/27001307
komazawa|resto|Thai Curry Pikinu|Cari thaï à petit prix|3.71|916|1000|1999|2,3|tokyo/A1317/A131707/13001446
sapporo|resto|Hiroshi|Izakaya, vers Tanukikoji|3.64|142|6000|7999|0|hokkaido/A0101/A010102/1044756
sapporo|resto|Soba Kiri Harunosuke|Soba, izakaya et saké|3.68|442|6000|7999|1,0|hokkaido/A0101/A010202/1001922
sapporo|sake|Minato Machi no Monkichi|Izakaya de poisson et saké, près de la gare|3.59|258|4000|4999||hokkaido/A0101/A010101/1053262
susukino|resto|Teatro di Massa|Italien créatif et tapas|3.74|373|10000|14999|2|hokkaido/A0101/A010103/1045656
susukino|resto|Jingisukan|Agneau grillé jingisukan et izakaya|3.67|973|8000|9999||hokkaido/A0101/A010103/1004902
susukino|resto|Robata Shinshin|Izakaya, poisson et grillades robata|3.63|358|8000|9999|0|hokkaido/A0101/A010103/1075214
susukino|resto|Jizake to Sakana Homare|Izakaya, poisson et saké local|3.63|132|5000|5999||hokkaido/A0101/A010102/1083920
susukino|sake|Issho Bettei|Izakaya, saké et produits de Hokkaido|3.60|657|5000|5999|3,0|hokkaido/A0101/A010103/1076083
susukino|sake|Sakaba Soredemo Yappari|Izakaya, saké et poisson|3.59|137|5000|5999||hokkaido/A0101/A010103/1069006
susukino|sake|SAKE no Tori|Yakitori et saké|3.57|283|5000|5999|1|hokkaido/A0101/A010103/1074327
susukino|sake|Nihonshu Bar owl|Petit bar à saké|3.57|83|5000|5999|3,0|hokkaido/A0101/A010103/1056175
asahi|resto|Tenkin Shijo|Ramen d'Asahikawa|3.67|1805|1000|1999||hokkaido/A0104/A010401/1000090
asahi|resto|Daikokuya Gochome|Agneau grillé jingisukan|3.63|1722|3000|3999||hokkaido/A0104/A010401/1027848
asahi|resto|Hachiya Gojo|Ramen, maison d'origine|3.63|1483|500|999|4|hokkaido/A0104/A010401/1000269
furano|resto|Yuiga Dokuson|Cari et café|3.63|1629|1000|1999|1|hokkaido/A0104/A010403/1000063
niseko|resto|Ishimame|Soba, secteur Niseko et Rusutsu|3.74|367|1000|1999|2,3,4|hokkaido/A0106/A010603/1005543
otaru|resto|Shirokuma Shokudo|Petite cantine et izakaya|3.66|497|5000|5999||hokkaido/A0106/A010601/1037103
otaru|resto|Otaru Sobaya Yabuhan|Soba et cuisine régionale|3.63|450|3000|3999|2,3|hokkaido/A0106/A010601/1000420
otaru|resto|Miyako Zushi|Sushis et poisson|3.61|77|5000|5999|2|hokkaido/A0106/A010601/1007144
otaru|resto|Sakadokoro Fujirin|Izakaya|3.59|89|4000|4999|1,0|hokkaido/A0106/A010601/1068430
otaru|biere|Otaru Soko No.1|Brasserie et cuisine allemande|3.58|1114|1000|1999||hokkaido/A0106/A010601/1000286
otaru|sake|Meishu Kakuuchi Center Takano|Saké debout chez un marchand|3.47|119|2000|2999||hokkaido/A0106/A010601/1057178
hatagaya|resto|Thai Miaomiao|Izakaya thaï et cari|3.65|602|4000|4999|3|tokyo/A1318/A131807/13267611
roppongi|resto|Bianchi|Bistro thaï et chinois|3.72|514|6000|7999|0|tokyo/A1307/A130701/13301838
ginza|resto|Tokihami|Cuisine japonaise et bar à vin|3.74|472|8000|9999|0|tokyo/A1301/A130101/13233337
shiyakusho|resto|fudo|Italien créatif et bar à vin|3.71|367|8000|9999|2|kyoto/A2601/A260202/26029086
shiyakusho|resto|Train Train|Izakaya et bar à vin|3.57|313|6000|7999|1|kyoto/A2601/A260201/26037191
gion|resto|Affinage|Bar à vin|3.56|131|6000|7999|1|kyoto/A2601/A260301/26017518
gion|resto|Baan Rim Naam|Izakaya thaï|3.48|287|3000|3999|1|kyoto/A2601/A260201/26012744
nanajo|resto|Kinkao|Thaï et cari|3.48|249|2000|2999|1|kyoto/A2601/A260304/26003047
horie|resto|Comptoir15|Bistro et bar à vin|3.65|162|6000|7999||osaka/A2701/A270201/27087687
umeda|resto|Kitchen Bar Melange|Cuisine de bar et bar à vin|3.66|459|4000|4999|0|osaka/A2701/A270101/27044963
horie|resto|Chedi Luang Kitahorie|Thaï et cari|3.66|861|3000|3999|1|osaka/A2701/A270201/27002716
fukushima|resto|Sweet Basil|Thaï et cari|3.67|819|4000|4999|2|osaka/A2701/A270101/27007933
tenroku|resto|Tabibito Chef no Thai Shokudo Khao|Petite cantine thaïe|3.62|336|2000|2999|1,0|osaka/A2701/A270103/27114772`;
// Autres lieux : quartier|cat|nom|description|adresse|horaire|fermé|source
const PL = `
ueno|jeans|Hinoya|Grandes marques et labels pointus, près d'Ameyoko||||denT
omote|jeans|Momotaro Jeans Aoyama|Gamme complète, ourlet gratuit au point de chaînette||||denT
ginza|jeans|Japan Denim Ginza|Denim japonais et collaborations|Ginza Six|||denT
daikan|jeans|Evisu The Tokyo|Boutique phare, denim selvedge brut||||denT
hara|jeans|Studio d'Artisan|Teinture en écheveau||||denT
hara|jeans|The Real McCoy's|Reproductions des années 1930, 1950 et 1970||||denT
ebisu|jeans|Warehouse Ebisu|Reproductions, dont la 1001XX||||denT
ebisu|jeans|Kapital Ebisu|Pièces artisanales, classiques et saisonnières||||denT
ebisu|jeans|Kapital Legs|Jeans et jupes, ourlets et réparations||||denT
horie|jeans|Momotaro Jeans Horie|Denim selvedge et ourlet vintage gratuit|Minamihorie, Nishi-ku|||denO
horie|jeans|The Real McCoy's Osaka|Selvedge de 14 oz et plus, au sous-sol|Orange Street|||denO
horie|jeans|UES|Métiers à navette anciens; date marquée au fer sur le cuir|Kitahorie|||denO
shinsai|jeans|Evisu Shinsaibashi|Boutique phare, peinture sur mesure||||denO
horie|jeans|Studio d'Artisan Horie|La plus ancienne des « Osaka 5 »|Minamihorie|||denO
horie|jeans|Fullcount|Selvedge d'inspiration américaine||fermé la fin de semaine selon la source|6,0|denO
nakatsu|jeans|Samurai Jeans|Denim lourd, jusqu'à 25 oz, au 2e étage||||denO
umeda|jeans|Kapital Hankyu Men's|Sélection de la marque|Hankyu Men's|||denO
umeda|jeans|Japan Blue Jeans|Selvedge plus abordable, ouvert en mars 2026|Chayamachi|||denO
gion|jeans|Momotaro Jeans Kyoto|Boutique de la rue Shinmonzen|256-2 Umemoto-cho, Higashiyama-ku|10 h à 19 h||momo
kojima|jeans|Kojima Jeans Street|Une trentaine de boutiques, à 15 minutes à pied de la gare. Plusieurs ferment du mardi au jeudi|2-2 Ajino, Kurashiki|varie selon la boutique||koj
kojima|jeans|Momotaro Jeans Kojima|La plus ancienne boutique de la rue|1-12-17 Kojima Ajino, Kurashiki|10 h à 19 h (à confirmer)||hed
kojima|jeans|Japan Blue Jeans Kojima|Boutique d'origine|1-14-10 Kojima Ajino, Kurashiki|10 h à 19 h (à confirmer)||hed
kappa|couteau|Tsubaya|Très grand choix, acier au carbone et inox bien identifiés||||kap
kappa|couteau|Kamata|Affûtage et cours d'affûtage||||kap
kappa|couteau|Kama-Asa|Couteaux, pierres et ustensiles||||kap
nishiki|couteau|Aritsugu|Maison fondée en 1560, lames haut de gamme||||kyk
nijo|couteau|Shigeharu|Lames forgées par le propriétaire||horaire irrégulier||kyk
shiyakusho|couteau|Hamonoya Hirai|Lame et manche au choix; atelier d'affûtage|Teramachi-dori|||kyk
nishiki|couteau|Yoshimune|Couteaux de tout le Japon, origine et acier affichés|extrémité est du marché Nishiki|||kyk
nishiki|couteau|Kanetaka|Coutellerie fréquentée par les professionnels||||kyk|Fréquentée par des professionnels de la ville, selon Where and Wander
shiyakusho|couteau|Kikuichimonji|Coutellerie classique, pierres et aciers en poudre||||kyk
nishiki|couteau|Minamoto-no-Hisahide|Couteaux et ciseaux||après 15 h 30 seulement||kyk
namba|couteau|Sakai Ichimonji Mitsuhide|Grande coutellerie de Doguyasuji|14-8 Nanbasennichimae, Chuo-ku|sem. 9 h 30 à 18 h 30, fin de sem. dès 10 h 30||ichi
sakai|couteau|Jikko (siège de Sakai)|Tradition de Sakai|1-1-9 Nishikino-cho-nishi, Sakai-ku|sem. 9 h à 18 h, sam. 9 h à 16 h|0|sk
sakai|musee|Sakai Denshokan|Artisanat de Sakai, dont la coutellerie|1-1-30 Zaimokucho Nishi, Sakai-ku|10 h à 17 h|2|den
shibuya|vintage|Archive Store|Comme des Garçons, Yohji Yamamoto, Margiela, Raf Simons|Wako Bldg B1F, 1-12-16 Jinnan, Shibuya|sem. 15 h à 20 h, fin de sem. 13 h à 20 h||arc
shibuya|vintage|10tow|Archives japonaises : Comme des Garçons, Junya Watanabe|4F 11-6 Udagawacho, Shibuya|||www
hara|vintage|Ragtag Harajuku|Comme des Garçons, Yohji, Vivienne Westwood|5-17-9 Jingumae, Shibuya|||www
omote|vintage|Vintage Qoo|Luxe, 1990 à 2005 : Chanel, Gucci, Prada|5-2-6 Jingumae, Shibuya|||www
omote|vintage|Amore|Archives Chanel; boutique pour hommes à côté|5-1-15 Jingumae, Shibuya|||www
hara|vintage|Casanova Vintage|Sacs de créateurs, dont Hermès|5-12-10 Jingumae, Shibuya|||www
hara|vintage|Kindal Harajuku|Sacai, Comme des Garçons, Issey Miyake|Avenue Omotesando, 3e étage|||vin
omote|vintage|Vintage Paris Aoyama|Chanel, Hermès, Dior, de 1950 à 2000|Aoyama|||vin
daikan|vintage|Hedy Daikanyama|Sacs et bijoux, arrivages tous les deux jours|26-8 Sarugakucho, Shibuya|||www
daikan|vintage|Eva Fashion Art|Chanel, Hermès et YSL pour femmes|Daikanyama|||vin
uehara|vintage|Front 11201|Plus de 500 pièces des années 1940 à 2000||||vin
kawara|vintage|Kindal Kyoto|Comme des Garçons, Yohji Yamamoto, Issey Miyake|282 Enpukuji-mae-cho, Nakagyo-ku|11 h à 20 h, jours variables||lj
kawara|vintage|Decouverte Kyoto|Vuitton, Gucci, Chanel, Hermès|609 Sadayasumaenocho, Shimogyo-ku|11 h à 20 h||lj
horie|vintage|Lara Vintage|Archives vers 1990 : Dries Van Noten, Hermès|1-12-20 Minami-horie, Nishi-ku|12 h à 19 h, jours variables||lj
horie|vintage|Hedy Osaka|Chanel, Louis Vuitton, Celine|1-14-2 Minami-horie, Nishi-ku|11 h à 20 h, jours variables||lj
horie|vintage|Kindal Horie|Loewe, Maison Margiela, Hermès|Horie|||lj
umeda|vintage|Aura Umeda|Sacai et Comme des Garçons|2-6-3 Nakazakinishi, Kita-ku|12 h à 19 h, jours variables||lj
shinsai|vintage|Allu Shinsaibashi|Luxe, montres et Chrome Hearts|2-1-19 Shinsaibashi-suji, Chuo-ku|14 h à 20 h||lj
sendagaya|biere|Watering Hole|Minuscule bar qui brasse sur place|5-26-5 Sendagaya, Shibuya|||hop
mejiro|biere|Inkhorn Brewing|IPA voilées et pilsners|2-2-2 Mejiro, Toshima|||hop
kiyosumi|biere|Folkways Brewing|Porter, bitter, IPA et gose|3-6-3 Hirano, Koto|||hop
itabashi|biere|Tokyo Aleworks Itabashi|IPA juteuses et lager noire|1-8-4 Itabashi|||hop
toranomon|biere|Uchu Brewing|Éditions limitées d'une brasserie de Yamanashi|1-22-1 Toranomon, Minato|||hop
sancha|biere|Pigalle|Cinq places, six fûts, plus de 70 bouteilles|2-15-8 Taishido, Setagaya|||hop
ikebu|biere|Two Fingers|Neuf fûts locaux, 15 places|3-54-2 Ikebukuro, Toshima|||hop
ryogoku|biere|Popeye|Très longue carte de fûts, surtout japonais|2-18-7 Ryogoku, Sumida|||hop
shibuya|biere|Mikkeller Tokyo|Une vingtaine de fûts, dont des raretés|2-19-11 Dogenzaka, Shibuya|||hop
hara|biere|Baird Taproom Harajuku|Pionnier artisanal, plats d'izakaya||||flip
shimo|biere|Ushitora Ichigoten|De 20 à 30 fûts de la brasserie Ushitora|||1,2|flip
shimo|biere|Tap & Growler|Fûts japonais et cruchons à emporter|2-33-6 Kitazawa, Setagaya|||hop
asakusa|biere|Asakusa Beer Kobo|Micro-atelier, brassée sur place, 3 à 5 bières||||flip
jujo|biere|Kyoto Brewing Co.|Salle de dégustation de la brasserie. On peut apporter sa nourriture|25-1 Takahata-cho, Nishikujo, Minami-ku|ven. 17 h à 21 h, fin de sem. 12 h à 18 h. Mer. et jeu. à confirmer, les sources divergent|1,2|kbc
umeda|biere|Craft Beer Base Mother Tree|Brasse sur place, jusqu'à 15 fûts|1-13-13 Oyodonaka, Kita-ku|||ari
awaji|biere|Kamigata Beer|Dans un ancien bain public restauré|3-15-6 Nishiawaji, Higashiyodogawa-ku|||ari
juso|biere|Nomcraft Juso Taproom|12 fûts; on apporte sa nourriture|1-16 Juso Honmachi, Yodogawa-ku|||ari
shinsai|biere|Stand Umineko|Bar debout, bières locales et importées|2-2-11 Shinsaibashisuji, Chuo-ku|||ari
umeda|biere|West Coast Brewing Umeda|IPA très houblonnées|Ekimae Dai 2 Bldg B2F, 1-2-2 Umeda|||ari
shibuya|sake|Utsura Utsura|Huit places, saké chaud, environ 40 choix||||sake
uehara|sake|Sasagin|Izakaya de longue date, menu en anglais||||sake
nihon|sake|Hasegawa Saketen|Boutique et petit comptoir||||sake
hama|sake|Meishu Centre|Dégustations par préfecture||||sake
ueno|sake|Gashue|Plus de 30 sakés classés par goût||||sake
shibuya|sake|Sakestand Shibuya|Bar étroit, debout seulement||||sake
ryogoku|musee|Musée Edo-Tokyo|Histoire de la ville, rouvert en mars 2026|||1|edo
roppongi|musee|Mori Art Museum|Art contemporain. Mariko Mori jusqu'au 28 mars 2027; travaux dès le 24 septembre 2027|Roppongi Hills|||mori
omote|musee|Musée Nezu|Art asiatique et jardin|||1|me
ueno|musee|Musée national de Tokyo|Sabres, armures, textiles|||1|me
ryogoku|musee|Musée du sabre japonais|Lames et montures|||1|me
roppongi|musee|21_21 Design Sight|Design, bâtiment de Tadao Ando|||2|me
kiyosumi|musee|Musée d'art contemporain (MOT)|Grandes expositions|||1|me
gojo|musee|Maison de Kawai Kanjiro|Atelier et four d'un potier|||1|me
gojo|musee|Musée national de Kyoto|Trésors des temples|||1|me
okazaki|musee|Musée Kyocera de Kyoto|Art moderne et contemporain|||1|me
nakano|musee|Musée des céramiques orientales|Collection de céladons|||1|me
nakano|musee|Musée d'art de Nakanoshima|Art moderne et design|||1|me
kurashiki|musee|Musée Ohara|Art occidental dans le vieux quartier|||1|me
shinjuku|parc|Shinjuku Gyoen|Trois styles de jardins|||1|me
hara|parc|Parc Yoyogi|Vaste et animé la fin de semaine||||me
kiyosumi|parc|Jardin Kiyosumi|Étang et pierres de gué||||me
koma|parc|Rikugien|Jardin de promenade de l'époque d'Edo||||me
kichi|parc|Parc Inokashira|Étang et quartier de Kichijoji||||me
marutamachi|parc|Kyoto Gyoen|Parc du palais impérial||||me
kitayama|parc|Jardin botanique de Kyoto|Grande serre et cerisiers||||me
okazaki|parc|Chemin de la Philosophie|Promenade le long du canal||||me
castle|parc|Parc du château d'Osaka|Douves et vergers de pruniers||||me
hommachi|parc|Parc Utsubo|Roseraie entourée de cafés||||me
sakai|parc|Parc Daisen|Jardin japonais près des grands tertres||||me
okayama|parc|Korakuen|Un des trois grands jardins du Japon||||me
nakanob|montre|Jackroad et Bettyroad|Vintage et moderne : Omega, Heuer, Rolex; Cartier chez Bettyroad, à côté|3F Nakano Broadway, 5-52-15 Nakano|11 h à 20 h 30 en 2018||cta|~Recommandé par Cameron Barr, marchand américain de montres vintage
nakanob|montre|Firekids|Vintage de tous les prix, dont une belle sélection de Seiko|1F Nakano Broadway, 5-52-15 Nakano|||cta|~Recommandé par Cameron Barr, marchand américain de montres vintage
shinjuku|montre|Kitamura Camera, 3e étage|Seiko vintage abordables, Enicar, Girard-Perregaux; appareils photo anciens|3-26-14 Shinjuku|||cta|~Recommandé par Cameron Barr, marchand américain de montres vintage
shinjuku|montre|Best Vintage Shinjuku|Cartier, Omega, Zenith et Patek Philippe vintage|3-17-12 Shinjuku|||cta|~Recommandé par Cameron Barr, marchand américain de montres vintage
shinjuku|montre|Quark Shinjuku|Surtout Rolex, aussi Omega et Grand Seiko|3-29-13 Shinjuku|||cta|
ginza|montre|Shellman|Longines, Patek Philippe, Breguet et Jaeger-LeCoultre vintage|5-9-12 Ginza, Chuo|11 h à 19 h 30 en 2018||cta|~Recommandé par Cameron Barr, marchand américain de montres vintage
ginza|montre|Cagi Due|Pièces rares issues de collections privées, souvent en consigne|4-8-1 Ginza, Chuo|12 h à 19 h, sam. 18 h, en 2018|3,0|bbd|~Recommandé par Cherie Wong, autrice du guide, aux passionnés de vintage
ginza|montre|NJ Time Ginza|Beaucoup de Speedmaster d'Omega, Heuer et Rolex|4-4-13 Ginza, Chuo|||bbd|
roppongi|montre|Antique Watch Carese|Vintage pour hommes et femmes, belle mise en scène|3F Galleria, Tokyo Midtown, 9-7-4 Akasaka, Minato|||cta|~Recommandé par Cameron Barr, marchand américain de montres vintage
hara|montre|Antique Corleone|Rolex en acier et Tudor de plongée|2F, 5-25-2 Jingumae, Shibuya|||cta|~Recommandé par Cameron Barr, marchand américain de montres vintage
shirokane|montre|Biotop Tokyo|Premier détaillant officiel d'Unimatic au Japon en 2019. Appelle avant pour confirmer qu'on en tient encore||||uni|
horie|montre|Biotop Osaka|Vendait Unimatic en 2019. Appelle avant pour confirmer qu'on en tient encore||||uni|
karasuma|montre|Big Moon Kyoto|Plus de 300 montres d'occasion : Seiko et microbrands Kurono Tokyo, Minase et Mirco|646-2 Tearaimizu-cho, Nakagyo-ku|10 h 30 à 19 h|4|ljk|
kawara|montre|Kuoe Kyoto|Microbrand de Kyoto, montres d'allure rétro. Adresse à confirmer||||me|
umeda|montre|Best Vintage Grand Front Osaka|Environ 500 pièces vintage : Omega, IWC, Jaeger-LeCoultre|4F South Building, 4-20 Ofukacho, Kita-ku|||ljo|
shinsai|montre|Kame-Kichi Shinsaibashi|Pièces vintage rares : Omega, IWC, Grand Seiko, Rolex|3-11-10 Minamisemba, Chuo-ku|||ljo|
shinsai|montre|Brand Off Shinsaibashi|Occasion générale : Seiko, Omega, Rolex|B1F, 1-4-12 Shinsaibashi-suji, Chuo-ku|11 h à 20 h||ljo|
shinsai|montre|Tokia Shinsaibashi|Neuf et occasion : Seiko, Orient et microbrand Kuoe|2-3-24 Shinsaibashi-suji, Chuo-ku|11 h à 20 h, jours variables||ljk|
hatagaya|resto|Tout Natural Wine & Music Bar|Vin nature, musique, sardines marinées et mousse de foie||18 h à 24 h, dim. 15 h à 22 h||tout
kameido|vintage|No Name|Pièces américaines, sacs, casquettes et bandanas; proche du vintage plus que haut de gamme|4-18-10 Kameido, Koto|||oce|Recommandé par Yutaka Kuroda, entrepreneur : beaucoup de belles pièces du quotidien et toujours une aubaine
taisho|vintage|Orange. Vintage and etc|Années 1970 à 2000, travail et militaire|1-5-18 Sankenya-higashi, Taisho-ku|||ocw|Recommandé par KenT, saxophoniste et DJ : une ambiance à part, à combiner avec un verre dans Taisho
nishijin|biere|Bighand Bros. Beer|Ales de style britannique, primées à la World Beer Cup|Sasaya-cho, Kamigyo-ku|mer. à dim., heures à confirmer|1,2|yoi
kawara|biere|Spring Valley Brewery Kyoto|Brasserie dans une maison centenaire, 10 à 12 bières|587-2 Takamiya-cho, Nakagyo-ku|11 h 30 à 23 h, dim. 22 h||yoi
fushimi|biere|Yamorido|Brasserie dans une ancienne maison de thé; soirée vinyles le mardi|108 Nakaabura-kakecho, Fushimi-ku|11 h à 22 h|1|yoi
nanajo|biere|Kyoto Beer Lab|Brasse sur place au bord de la rivière Takase, bières au thé|201-3 Juzenji-cho, Shimogyo-ku|13 h à 23 h, jours variables||yoi
kawara|biere|Ichijoji Brewery Ichi-Ya|Comptoir de la brasserie Ichijoji|384 Funaya-cho, Nakagyo-ku|sem. 17 h à 22 h, fin de sem. dès 12 h|2|yoi
kawara|biere|Beer Cafe Bakujun|Huit bières artisanales en fût|530 Ebisuno-cho, Shimogyo-ku|16 h à 23 h, dim. 15 h à 22 h|1|yoi
nishijin|biere|Nishijin Beer|Maison d'environ 140 ans, cinq bières en fût|234 Yakushi-cho, Kamigyo-ku|ven. soir et sam. seulement|0,1,2,3,4|yoj
nishijin|biere|Woodmill Brewery|Connue pour sa blanche à l'agrume hassaku|528 Hikigi-cho, Kamigyo-ku|surtout sam. et dim. 11 h à 17 h|1,2,3,4|yoj
nishijin|biere|Yamaoka Saketen|Boutique d'environ 300 bières artisanales|555 Botanboko-cho, Kamigyo-ku|jusqu'à 20 h||yoj|Très grande confiance des gens du quartier, selon le tourisme de Kyoto`;
// Palmarès Tabelog 100 : quartier|nom|nom japonais|fermé|chemin (lectures latines à titre indicatif)
const TOP = `
tsuki|Kishidaya|岸田屋|1,0|tokyo/A1313/A131302/13002239
tsuki|Sakanaya Ajisen|肴や味泉|1,0|tokyo/A1313/A131302/13002247
minowa|Maruchiba|丸千葉|3|tokyo/A1324/A132401/13050828
hiroo|Eureka!|EUREKA！|1|tokyo/A1307/A130701/13278959
otsuka|Otsuka Miyaho|大塚 みや穂|0|tokyo/A1323/A132302/13103559
shimbamba|Makino|牧野|0|tokyo/A1314/A131405/13027466
ebisu|Sowado|創和堂||tokyo/A1303/A130302/13248516
shibuya|Sakai Shokai|酒井商会|5,6,0|tokyo/A1303/A130301/13220751
shibuya|Kotaro|高太郎|1|tokyo/A1303/A130301/13123997
yotsuya|Yorozuya Okagesan|萬屋 おかげさん|1,0|tokyo/A1309/A130903/13025617
gotanda|Tachinomi Todaka|立呑み とだか|1,0|tokyo/A1316/A131603/13201886
gotanda|Shokudo Todaka|食堂とだか|1,0|tokyo/A1316/A131603/13187669
shinjuku|Nishio-san|西尾さん||tokyo/A1304/A130401/13026389
kanda|Kanda Koju|かんだ光壽|6,0|tokyo/A1310/A131002/13011272
jiyu|Kaneda|金田|0|tokyo/A1317/A131703/13003212
iriya|Akagi|あかぎ|0|tokyo/A1311/A131104/13157124
okazaki|Hiiragi-tei|ひいらぎ亭|2,3|kyoto/A2601/A260201/26031016
shiyakusho|Nomikoji Yamagishi|呑小路 やま岸|3|kyoto/A2601/A260202/26037932
karasuma|Kanegura|KANEGURA|2|kyoto/A2601/A260201/26036774
gion|Yokocho|よこちょう|0|kyoto/A2601/A260202/26006085
kawara|Sakedokoro Terayama|酒処 てらやま|4|kyoto/A2601/A260201/26032384
nishijin|Shinme|神馬|0|kyoto/A2601/A260203/26002592
kyosta|Henkotsu|へんこつ|0|kyoto/A2601/A260101/26000797
karasuma|Washoku Haru|和食晴ル|1|kyoto/A2601/A260201/26026013
nakano|Bimbiya|びんびや|0|osaka/A2701/A270101/27013283
nakatsu|Sumidaruma|炭達磨|0|osaka/A2701/A270101/27090826
nakano|Izakaya Hamamura|居酒屋 浜村|6,0|osaka/A2701/A270101/27016897
umeda|Chisoya Junpei|馳走や純平|0|osaka/A2701/A270101/27014760
okayama|Kisetsu Ryori Katayama|季節料理かたやま|3,0|okayama/A3301/A330101/33009794`;
// Comptoirs de marchands de saké : quartier|nom|nom japonais|description|note|fermé|chemin|avis local
const KK = `
yotsuya|Standing Room Suzuden|スタンディングルーム鈴傳|Bar debout rétro d'un marchand de saké|3.55|6,0|tokyo/A1309/A130902/13006763|Un client y va depuis environ 25 ans, selon Tabelog
kayaba|New Kayaba|ニューカヤバ|Distributeurs à pièces et yakitoris qu'on grille soi-même|3.54|6,0|tokyo/A1302/A130203/13019482|Clientèle surtout composée d'habitués d'un certain âge, selon un avis Tabelog
kayaba|Heiwa Doburoku Kabutocho|平和どぶろく兜町醸造所|Doburoku brassé maison|3.56||tokyo/A1302/A130202/13272887|
monnaka|Orihara Shoten|折原商店|Saké au verre et oden|3.61||tokyo/A1313/A131303/13123491|
hama|Asano Nihonshuten|浅野日本酒店 HAMAMATSUCHO|Plus de 150 sakés|3.51||tokyo/A1314/A131401/13253180|
asagaya|Sake no Mitsuya|酒ノみつや|On choisit en boutique, on boit dans l'arrière-salle|3.36||tokyo/A1319/A131905/13152178|Des habitués accueillants, selon des avis Tabelog`;
const T100=new Set("13008327 26021262 26001072 26039136 26006086 27136227 27050565 27130963 27000581".split(" "));
const slug=s=>s.normalize("NFD").replace(/[^\w ]/g,"").trim().toLowerCase().replace(/\s+/g,"-");
const days=s=>s?s.split(",").map(Number):[];
const PLACES=[
 ...TB.trim().split("\n").map(l=>{const[a,c,n,d,r,v,lo,hi,f,p]=l.split("|");return{id:slug(n),a,c,n,d,r:+r,v:+v,lo:+lo,hi:+hi,f:days(f),url:"https://tabelog.com/en/"+p+"/",s:"tb",ad:"",h:""}}),
 ...PL.trim().split("\n").map(l=>{const[a,c,n,d,ad,h,f,s,w]=l.split("|");return{id:slug(n),a,c,n,d,ad,h,f:days(f),s,w:w?.replace("~",""),lv:w&&w[0]!="~"?3:0}}),
 ...TOP.trim().split("\n").map(l=>{const[a,n,j,f,p]=l.split("|");return{id:"t"+p.split("/").pop(),a,c:"resto",n,j,d:"Izakaya",f:days(f),url:"https://tabelog.com/"+p+"/",s:"t100",ad:"",h:"",lv:2,w:"Parmi les 100 izakayas retenus par Tabelog en 2026 dans sa région"}}),
 ...KK.trim().split("\n").map(l=>{const[a,n,j,d,r,f,p,w]=l.split("|");return{id:"t"+p.split("/").pop(),a,c:"sake",n,j,d,r:+r,f:days(f),url:"https://tabelog.com/"+p+"/",s:"kaku",ad:"",h:"",w,lv:w?3:0}})
];

for(const p of PLACES){if(p.s=="tb"&&T100.has(p.url.split("/").at(-2))){p.lv=2;p.w="Parmi les 100 izakayas retenus par Tabelog en 2026 dans sa région"}
 else if(!p.lv&&p.r>=3.6&&p.v>=200){p.lv=1;p.w="Très bien noté sur Tabelog, le site d'avis des Japonais"}}
// Ambiance de quartier : déduite du type d'adresse et du budget, jamais une critique lue sur place
for(const p of PLACES){if(p.c!="resto"&&p.c!="sake")continue;const ok=!p.lo||p.lo<10000;
 if(ok&&p.c=="resto")p.vb=/tha[iï]/i.test(p.d)?"Thaï abordable, ambiance de quartier":/italien/i.test(p.d)?"Italien abordable, ambiance de quartier":/\bvin\b/i.test(p.d)?"Bar à vin, ambiance de quartier":"";
 p.vq=ok&&(!!p.vb||/izakaya|debout|comptoir|yakitori|oden|places|arrière-salle/i.test(p.d)||p.lv==3)}
// Montres : tes marques en évidence
for(const p of PLACES)if(p.c=="montre"){const m=["Omega","Cartier","Seiko","Unimatic"].filter(b=>p.d.includes(b));if(/microbrand/i.test(p.d))m.push("microbrands");p.mk=m.length;if(m.length)p.vb="Tes marques : "+m.join(", ")}
// Fermetures du Nouvel An 2026-2027, relevées le 25 déc. 2026 (artexhibition.jp, perelog.com, kyohaku.go.jp)
const NY={"Musée Nezu":[1226,104],"21_21 Design Sight":[1227,103],"Musée national de Tokyo":[1226,1231],"Musée d'art contemporain (MOT)":[1228,101],"Musée Edo-Tokyo":[1225,101],"Musée national de Kyoto":[1228,101],"Musée Kyocera de Kyoto":[1228,102]};
for(const p of PLACES)if(NY[p.n]){const g=x=>(x>1200?"2026-":"2027-")+String(x).padStart(4,"0").replace(/(..)(..)/,"$1-$2");p.x=NY[p.n].map(g);const t=x=>{const[,m,j]=x.split("-");return+j+(m=="12"?" déc.":" janv.")};p.h=[p.h,"Fermé du "+t(p.x[0])+" au "+t(p.x[1])].filter(Boolean).join(". ")}
// Positions exactes : © contributeurs d'OpenStreetMap (ODbL). Les autres lieux utilisent le centre du quartier
const XY={"munchs-burger-shack":[35.65102,139.75181],"takocho":[35.00203,135.77165],"hinoya":[35.71031,139.77491],"the-real-mccoys":[35.66612,139.70331],"kapital-ebisu":[35.64372,139.70987],"ues":[34.6744,135.49587],"kojima-jeans-street":[34.46863,133.80311],"tsubaya":[35.71447,139.78916],"kamaasa":[35.71386,139.78864],"aritsugu":[35.00509,135.76623],"shigeharu":[35.00918,135.7521],"vintage-qoo":[35.66688,139.71051],"kindal-kyoto":[35.00539,135.76681],"watering-hole":[35.68517,139.7035],"folkways-brewing":[35.67861,139.80522],"popeye":[35.6951,139.79261],"ushitora-ichigoten":[35.66261,139.66568],"tap-growler":[35.66307,139.6689],"asakusa-beer-kobo":[35.71194,139.79087],"craft-beer-base-mother-tree":[34.70504,135.48791],"nomcraft-juso-taproom":[34.71982,135.47977],"gashue":[35.70945,139.77793],"musee-edotokyo":[35.69645,139.79608],"mori-art-museum":[35.66043,139.72926],"musee-nezu":[35.66224,139.71726],"musee-national-de-tokyo":[35.71904,139.77597],"21_21-design-sight":[35.66741,139.73013],"maison-de-kawai-kanjiro":[34.99357,135.77438],"musee-national-de-kyoto":[34.9899,135.77286],"musee-ohara":[34.59603,133.77044],"shinjuku-gyoen":[35.68507,139.70955],"parc-yoyogi":[35.67141,139.69517],"jardin-kiyosumi":[35.68101,139.79718],"parc-inokashira":[35.69891,139.5787],"kyoto-gyoen":[35.0234,135.7632],"jardin-botanique-de-kyoto":[35.04829,135.76298],"chemin-de-la-philosophie":[35.02625,135.79559],"parc-du-chateau-dosaka":[34.68653,135.52725],"parc-utsubo":[34.68565,135.49491],"korakuen":[34.66633,133.93739],"nj-time-ginza":[35.6721,139.76473],"biotop-osaka":[34.67091,135.49543],"brand-off-shinsaibashi":[34.67288,135.50192],"t13103559":[35.73048,139.72734],"t13123997":[35.65554,139.69926],"t26002592":[35.0253,135.74231],"t27090826":[34.71194,135.49984],"t13272887":[35.68127,139.77785]};
for(const p of PLACES)if(XY[p.id])p.xy=XY[p.id];
// Adresses converties par le service d'adresses de la GSI (国土地理院), musées et parcs par OpenStreetMap
const XY2={"momotaro-jeans-kyoto":[35.00601,135.77689],"momotaro-jeans-kojima":[34.47213,133.80359],"japan-blue-jeans-kojima":[34.47285,133.80324],"sakai-ichimonji-mitsuhide":[34.6636,135.50359],"jikko-siege-de-sakai":[34.58772,135.4816],"sakai-denshokan":[34.58277,135.47745],"archive-store":[35.66259,139.70065],"10tow":[35.66231,139.6975],"ragtag-harajuku":[35.66572,139.70549],"amore":[35.66565,139.70947],"casanova-vintage":[35.66632,139.70653],"hedy-daikanyama":[35.64835,139.70103],"decouverte-kyoto":[35.00303,135.76773],"lara-vintage":[34.67248,135.49558],"hedy-osaka":[34.67162,135.49559],"aura-umeda":[34.7066,135.50308],"allu-shinsaibashi":[34.67137,135.50136],"inkhorn-brewing":[35.7195,139.71234],"tokyo-aleworks-itabashi":[35.74652,139.71639],"uchu-brewing":[35.66725,139.74799],"pigalle":[35.64408,139.67119],"two-fingers":[35.73641,139.70731],"mikkeller-tokyo":[35.65949,139.69604],"kyoto-brewing-co":[34.97452,135.74364],"kamigata-beer":[34.73996,135.51056],"stand-umineko":[34.67039,135.50198],"west-coast-brewing-umeda":[34.6984,135.49841],"jackroad-et-bettyroad":[35.70992,139.66566],"firekids":[35.70992,139.66566],"kitamura-camera-3e-etage":[35.69185,139.70242],"best-vintage-shinjuku":[35.69245,139.70293],"quark-shinjuku":[35.69157,139.70305],"shellman":[35.66986,139.76485],"cagi-due":[35.67116,139.76704],"antique-watch-carese":[35.66602,139.73221],"antique-corleone":[35.66538,139.70415],"big-moon-kyoto":[35.0056,135.75987],"best-vintage-grand-front-osaka":[34.70366,135.49471],"kamekichi-shinsaibashi":[34.67599,135.50105],"tokia-shinsaibashi":[34.66998,135.50133],"no-name":[35.70165,139.82602],"orange-vintage-and-etc":[34.66624,135.47989],"spring-valley-brewery-kyoto":[35.00561,135.76471],"yamorido":[34.93125,135.76042],"kyoto-beer-lab":[34.99091,135.7657],"ichijoji-brewery-ichiya":[35.00537,135.76646],"beer-cafe-bakujun":[35.00075,135.76671],"nishijin-beer":[35.02949,135.74867],"yamaoka-saketen":[35.032,135.74168],"musee-du-sabre-japonais":[35.69882,139.79371],"musee-dart-contemporain-mot":[35.67978,139.80879],"musee-kyocera-de-kyoto":[35.01356,135.78329],"musee-des-ceramiques-orientales":[34.69342,135.50549],"musee-dart-de-nakanoshima":[34.69238,135.49137],"rikugien":[35.7334,139.7463],"japan-denim-ginza":[35.66953,139.76405],"kapital-hankyu-mens":[34.7031,135.49981],"kamata":[35.71311,139.78848],"baird-taproom-harajuku":[35.67178,139.7043]};
for(const p of PLACES)if(XY2[p.id])p.xy=XY2[p.id];
