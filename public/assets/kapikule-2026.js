/*
  Kapıkule truck queue 2026: interactive chart and daily table.
  Shared by the EN, TR and IT versions of the post; the page language (<html lang>) picks the labels.
  Source: UND, Sınır Kapıları Yoğunluk Durumu (https://www.und.org.tr/sinir-kapilari-yogunluk-durumu).
  One row per day: [date, snapshot time, export queue (km), trucks in TIR park, trucks exited, 7-day average of TIR park].
  null means UND published no snapshot that day.
*/
(function(){
  const ROWS=[
    ["2026-01-01","13:49",1,993,731,869],
    ["2026-01-02",null,null,null,null,865],
    ["2026-01-03","14:41",1,600,1181,771],
    ["2026-01-04","12:48",1,492,1055,660],
    ["2026-01-05","16:53",1,311,892,609],
    ["2026-01-06","10:34",1,408,688,561],
    ["2026-01-07","12:05",1,497,808,550],
    ["2026-01-08","12:47",null,551,1006,476],
    ["2026-01-09","12:09",1,665,1203,503],
    ["2026-01-10","14:49",1,1003,1153,561],
    ["2026-01-11","14:47",1,1384,1145,688],
    ["2026-01-12","16:33",1,857,1236,766],
    ["2026-01-13","13:47",1,723,1147,811],
    ["2026-01-14","11:32",1,773,1237,851],
    ["2026-01-15","15:08",1,816,1202,889],
    ["2026-01-16","14:12",1,1053,1323,944],
    ["2026-01-17",null,null,null,null,934],
    ["2026-01-18","15:02",1,1892,1377,1019],
    ["2026-01-19","10:59",1,1246,1335,1084],
    ["2026-01-20",null,null,null,null,1156],
    ["2026-01-21","14:35",1,870,1337,1175],
    ["2026-01-22","10:53",1,960,1367,1204],
    ["2026-01-23","11:44",1,1145,1312,1223],
    ["2026-01-24",null,null,null,null,1223],
    ["2026-01-25","14:18",1,2066,1318,1257],
    ["2026-01-26","16:00",1,1555,1295,1319],
    ["2026-01-27","14:27",1,1233,1316,1305],
    ["2026-01-28","16:05",1,1478,1270,1406],
    ["2026-01-29","14:24",1,1509,1251,1498],
    ["2026-01-30","15:29",1,1775,1193,1603],
    ["2026-01-31",null,null,null,null,1603],
    ["2026-02-01",null,null,null,null,1510],
    ["2026-02-02","13:50",1,1887,1309,1576],
    ["2026-02-03",null,null,null,null,1662],
    ["2026-02-04","12:06",1,1854,1108,1756],
    ["2026-02-05","15:14",1,1999,1304,1879],
    ["2026-02-06","16:16",1,2044,1326,1946],
    ["2026-02-07",null,null,null,null,1946],
    ["2026-02-08",null,null,null,null,1946],
    ["2026-02-09",null,null,null,null,1966],
    ["2026-02-10","10:44",1,2124,1382,2005],
    ["2026-02-11","11:20",1,1925,1359,2023],
    ["2026-02-12","13:54",1,1999,1287,2023],
    ["2026-02-13","16:09",1,2261,1263,2077],
    ["2026-02-14",null,null,null,null,2077],
    ["2026-02-15",null,null,null,null,2077],
    ["2026-02-16","13:56",1,2101,1368,2082],
    ["2026-02-17","13:57",1,1810,1350,2019],
    ["2026-02-18","10:43",1,1779,1342,1990],
    ["2026-02-19","11:05",1,1671,1303,1924],
    ["2026-02-20","10:36",1,2028,1220,1878],
    ["2026-02-21",null,null,null,null,1878],
    ["2026-02-22",null,null,null,null,1878],
    ["2026-02-23","11:35",1,2096,1347,1877],
    ["2026-02-24","11:56",1,1779,1345,1871],
    ["2026-02-25","11:14",1,1614,1315,1838],
    ["2026-02-26","12:34",1,1670,1273,1837],
    ["2026-02-27","10:32",1,1872,1314,1806],
    ["2026-02-28",null,null,null,null,1806],
    ["2026-03-01",null,null,null,null,1806],
    ["2026-03-02","10:44",1,2025,1345,1792],
    ["2026-03-03","12:17",1,1720,1248,1780],
    ["2026-03-04","12:27",1,1684,1306,1794],
    ["2026-03-05","12:17",1,1674,1363,1795],
    ["2026-03-06","10:55",1,1656,1262,1752],
    ["2026-03-07","13:03",1,2044,1355,1800],
    ["2026-03-08",null,null,null,null,1800],
    ["2026-03-09","11:50",1,1656,1262,1739],
    ["2026-03-10","10:33",1,1190,1384,1651],
    ["2026-03-11","10:58",1,1218,1282,1573],
    ["2026-03-12","12:28",1,1108,1405,1479],
    ["2026-03-13","11:35",1,1201,1314,1403],
    ["2026-03-14",null,null,null,null,1275],
    ["2026-03-15",null,null,null,null,1275],
    ["2026-03-16","11:30",1,1201,1440,1184],
    ["2026-03-17","11:09",1,969,1300,1139],
    ["2026-03-18","10:26",1,1127,1220,1121],
    ["2026-03-19","11:59",1,1558,1261,1211],
    ["2026-03-20",null,null,null,null,1214],
    ["2026-03-21",null,null,null,null,1214],
    ["2026-03-22",null,null,null,null,1214],
    ["2026-03-23","11:01",1,248,853,976],
    ["2026-03-24","11:35",1,342,551,819],
    ["2026-03-25","11:56",1,478,858,656],
    ["2026-03-26","12:02",1,602,1002,418],
    ["2026-03-27","10:27",1,964,1103,527],
    ["2026-03-28",null,null,null,null,527],
    ["2026-03-29",null,null,null,null,527],
    ["2026-03-30","11:01",1,1703,1235,818],
    ["2026-03-31","10:30",1,1535,1198,1056],
    ["2026-04-01","11:45",1,1740,1135,1309],
    ["2026-04-02","14:05",1,1948,1190,1578],
    ["2026-04-03","11:47",1,2341,1154,1853],
    ["2026-04-04",null,null,null,null,1853],
    ["2026-04-05",null,null,null,null,1853],
    ["2026-04-06","10:12",1,2471,1278,2007],
    ["2026-04-07","10:20",1,2204,1103,2141],
    ["2026-04-08","10:36",1,2083,1180,2209],
    ["2026-04-09","11:52",1,1962,1177,2212],
    ["2026-04-10","10:46",1,1846,1243,2113],
    ["2026-04-11",null,null,null,null,2113],
    ["2026-04-12",null,null,null,null,2113],
    ["2026-04-13","10:42",1,1372,1283,1893],
    ["2026-04-14","10:07",1,848,1320,1622],
    ["2026-04-15","10:34",1,665,1219,1339],
    ["2026-04-16","11:30",1,666,1209,1079],
    ["2026-04-17","11:42",1,827,1151,876],
    ["2026-04-18",null,null,null,null,876],
    ["2026-04-19",null,null,null,null,876],
    ["2026-04-20","12:01",1,797,1198,761],
    ["2026-04-21","10:18",1,606,1181,712],
    ["2026-04-22","11:14",1,651,1218,709],
    ["2026-04-23","12:53",1,1070,1044,790],
    ["2026-04-24","13:06",1,737,1231,772],
    ["2026-04-25","13:58",1,775,1058,773],
    ["2026-04-26","14:54",1,1271,1220,844],
    ["2026-04-27","10:24",1,679,1171,827],
    ["2026-04-28","10:57",1,609,1176,827],
    ["2026-04-29","11:52",1,826,1080,852],
    ["2026-04-30","10:49",1,911,1235,830],
    ["2026-05-01","14:06",1,1645,1108,959],
    ["2026-05-02",null,null,null,null,990],
    ["2026-05-03",null,null,null,null,934],
    ["2026-05-04","10:53",1,611,1199,920],
    ["2026-05-05","11:38",1,437,1077,886],
    ["2026-05-06","11:30",1,479,1228,817],
    ["2026-05-07","11:06",1,616,1144,758],
    ["2026-05-08",null,null,null,null,536],
    ["2026-05-09",null,null,null,null,536],
    ["2026-05-10",null,null,null,null,536],
    ["2026-05-11","11:51",1,783,1155,579],
    ["2026-05-12","12:30",1,533,1201,603],
    ["2026-05-13","10:28",1,712,1149,661],
    ["2026-05-14",null,null,null,null,676],
    ["2026-05-15",null,null,null,null,676],
    ["2026-05-16",null,null,null,null,676],
    ["2026-05-17",null,null,null,null,676],
    ["2026-05-18",null,null,null,null,null],
    ["2026-05-19",null,null,null,null,null],
    ["2026-05-20",null,null,null,null,null],
    ["2026-05-21",null,null,null,null,null],
    ["2026-05-22",null,null,null,null,null],
    ["2026-05-23",null,null,null,null,null],
    ["2026-05-24","15:55",1,1759,1293,null],
    ["2026-05-25",null,null,null,null,null],
    ["2026-05-26","11:08",1,898,1182,null],
    ["2026-05-27","19:02",1,497,1209,1051],
    ["2026-05-28","13:21",1,300,921,864],
    ["2026-05-29","14:03",1,269,378,745],
    ["2026-05-30",null,null,null,null,745],
    ["2026-05-31",null,null,null,null,491],
    ["2026-06-01","11:51",1,195,307,432],
    ["2026-06-02","10:50",1,264,490,305],
    ["2026-06-03","13:40",1,407,805,287],
    ["2026-06-04","11:20",1,594,1058,346],
    ["2026-06-05","13:57",1,1206,825,533],
    ["2026-06-06","11:19",1,2015,1080,780],
    ["2026-06-07","11:29",1,2578,978,1037],
    ["2026-06-08","10:21",1,1926,1081,1284],
    ["2026-06-09","11:04",1,1842,1038,1510],
    ["2026-06-10","10:15",1,2078,1040,1748],
    ["2026-06-11","10:31",1,2425,888,2010],
    ["2026-06-12","12:10",1,2745,1087,2230],
    ["2026-06-13","08:48",1,3279,1220,2410],
    ["2026-06-14","08:51",1,3653,1261,2564],
    ["2026-06-15","13:49",1,2895,1154,2702],
    ["2026-06-16","10:26",1,2664,1079,2820],
    ["2026-06-17","11:08",1,2564,1132,2889],
    ["2026-06-18","13:51",1,2481,1197,2897],
    ["2026-06-19","10:26",1,2508,1158,2863],
    ["2026-06-20","16:26",1,2941,1208,2815],
    ["2026-06-21","11:50",1,2867,1137,2703],
    ["2026-06-22","11:55",1,2076,1238,2586],
    ["2026-06-23","10:59",1,1820,1156,2465],
    ["2026-06-24","12:03",1,1765,1095,2351],
    ["2026-06-25","11:04",1,1899,1180,2268],
    ["2026-06-26","11:35",1,1900,1279,2181],
    ["2026-06-27","14:35",1,2251,1298,2083],
    ["2026-06-28","14:45",1,2413,1217,2018],
    ["2026-06-29","14:09",1,1749,1292,1971],
    ["2026-06-30","10:21",1,1507,1174,1926],
    ["2026-07-01","10:35",1,1467,1202,1884],
    ["2026-07-02","12:10",1,1558,1208,1835],
    ["2026-07-03","11:39",1,1753,1192,1814],
    ["2026-07-04","13:52",1,2259,1185,1815],
    ["2026-07-05","13:56",1,2281,1192,1796],
    ["2026-07-06","10:49",1,1565,1285,1770],
    ["2026-07-07","10:54",1,1347,1260,1747],
    ["2026-07-08","11:06",1,1311,1122,1725],
    ["2026-07-09","10:25",1,1477,1192,1713],
    ["2026-07-10","10:33",1,1519,1242,1680],
    ["2026-07-11",null,null,null,null,1583],
    ["2026-07-12",null,null,null,null,1444],
    ["2026-07-13","11:25",1,1113,1198,1353],
    ["2026-07-14","12:10",1,843,1136,1253],
    ["2026-07-15","11:05",1,1057,1165,1202],
    ["2026-07-16","11:07",1,553,1197,1017],
    ["2026-07-17","10:49",1,570,1164,827],
    ["2026-07-18",null,null,null,null,827],
    ["2026-07-19",null,null,null,null,827],
    ["2026-07-20","11:03",1,528,1169,710],
    ["2026-07-21",null,null,null,null,677],
    ["2026-07-22","10:47",1,480,1033,533],
    ["2026-07-23","11:21",1,493,1147,518],
    ["2026-07-24","10:43",1,621,1164,530],
    ["2026-07-25","09:41",1,1020,1205,628],
    ["2026-07-26","09:44",1,1144,1151,714],
    ["2026-07-27","10:31",1,482,1159,707],
    ["2026-07-28","12:38",1,411,1078,664],
    ["2026-07-29","12:35",1,491,969,666],
    ["2026-07-30","10:09",1,484,1102,665],
    ["2026-07-31","11:54",1,675,1112,672],
    ["2026-08-01","13:52",1,1096,1132,683],
    ["2026-08-02","12:57",1,1323,1089,709],
    ["2026-08-03","10:52",1,658,1093,734],
    ["2026-08-04","10:04",1,447,1062,739],
    ["2026-08-05","11:04",1,432,919,731],
    ["2026-08-06","11:17",1,561,980,742],
    ["2026-08-07","10:16",1,838,942,765],
    ["2026-08-08","13:44",1,1299,896,794],
    ["2026-08-09","13:15",1,1552,920,827],
    ["2026-08-10","11:53",1,1005,942,876],
    ["2026-08-11","10:42",1,970,955,951],
    ["2026-08-12","13:36",1,1071,864,1042],
    ["2026-08-13","13:44",1,1106,969,1120],
    ["2026-08-14","10:33",1,1302,913,1186],
    ["2026-08-15","13:45",1,1977,860,1283],
    ["2026-08-16","13:53",1,2232,764,1380],
    ["2026-08-17","10:29",1,1827,843,1498],
    ["2026-08-18","10:49",1,1708,916,1603],
    ["2026-08-19","10:19",1,1729,799,1697],
    ["2026-08-20","10:41",1,1892,796,1810],
    ["2026-08-21","10:26",1,1987,861,1907],
    ["2026-08-22","14:10",1,2217,856,1942],
    ["2026-08-23","12:18",1,2431,863,1970],
    ["2026-08-24","10:39",1,1965,805,1990],
    ["2026-08-25","10:35",1,1721,960,1992],
    ["2026-08-26","10:54",1,1681,898,1985],
    ["2026-08-27","14:15",1,1785,828,1970],
    ["2026-08-28","10:26",1,2091,904,1984],
    ["2026-08-29","14:29",1,2692,817,2052],
    ["2026-08-30","13:19",1,3092,871,2147],
    ["2026-08-31","10:39",1,2620,912,2240],
    ["2026-09-01","11:06",1,2400,941,2337],
    ["2026-09-02","13:35",1,2318,915,2428],
    ["2026-09-03","13:29",1,2479,925,2527],
    ["2026-09-04","10:49",1,2500,974,2586],
    ["2026-09-05","14:07",1,2659,950,2581],
    ["2026-09-06","14:42",1,2820,990,2542],
    ["2026-09-07","11:08",1,2245,976,2489],
    ["2026-09-08","11:23",1,1832,1111,2408],
    ["2026-09-09","11:27",1,1509,1024,2292],
    ["2026-09-10","12:09",1,1467,970,2147],
    ["2026-09-11","10:27",1,1708,923,2034],
    ["2026-09-12","12:07",1,2013,974,1942],
    ["2026-09-13","12:34",1,2178,945,1850],
    ["2026-09-14","11:11",1,1698,1035,1772],
    ["2026-09-15","11:39",1,1491,884,1723],
    ["2026-09-16","10:27",1,1444,918,1714],
    ["2026-09-17","10:46",1,1463,973,1714],
    ["2026-09-18","11:06",1,1554,1075,1692],
    ["2026-09-19","12:39",1,1919,919,1678],
    ["2026-09-20","12:21",1,2089,954,1665],
    ["2026-09-21","10:11",1,1689,943,1664],
    ["2026-09-22","10:22",1,1463,995,1660],
    ["2026-09-23","11:14",1,1453,900,1661],
    ["2026-09-24","10:26",1,1503,936,1667],
    ["2026-09-25","10:36",1,1797,904,1702],
    ["2026-09-26","13:25",1,2117,930,1730],
    ["2026-09-27","13:23",1,2601,892,1803],
    ["2026-09-28","10:34",1,2202,904,1877],
    ["2026-09-29","10:24",1,2058,958,1962],
    ["2026-09-30","10:07",1,2044,937,2046],
    ["2026-10-01","10:24",1,2182,913,2143],
    ["2026-10-02","10:30",1,2356,915,2223],
    ["2026-10-03","12:48",1,2710,899,2308],
    ["2026-10-04","13:04",1,2890,951,2349],
    ["2026-10-05","10:32",1,2429,1023,2381],
    ["2026-10-06","10:48",1,2300,898,2416],
    ["2026-10-07","10:13",1,2364,910,2462],
    ["2026-10-08","10:34",1,2427,855,2497],
    ["2026-10-09","10:16",1,2739,852,2551],
    ["2026-10-10","12:28",1,3028,916,2597],
    ["2026-10-11","12:18",1,3294,893,2654],
    ["2026-10-12","10:25",1,2948,928,2729],
    ["2026-10-13","10:18",1,2799,913,2800],
    ["2026-10-14","10:47",1,2817,904,2865],
    ["2026-10-15","10:07",1,2783,923,2915],
    ["2026-10-16","11:22",1,2810,1004,2926],
    ["2026-10-17","12:59",1,3132,908,2940],
    ["2026-10-18","12:36",1,3148,1043,2920],
    ["2026-10-19","11:24",1,2690,1091,2883],
    ["2026-10-20","11:00",1,2409,1026,2827],
    ["2026-10-21","10:08",1,2606,1055,2797],
    ["2026-10-22","10:16",1,2525,918,2760],
    ["2026-10-23","10:16",1,2570,939,2726],
    ["2026-10-24","13:59",1,2765,1024,2673],
    ["2026-10-25","12:42",1,2953,1091,2645],
    ["2026-10-26","11:01",1,2411,1090,2606],
    ["2026-10-27","10:33",1,2220,1000,2579],
    ["2026-10-28","10:10",1,3163,578,2658],
    ["2026-10-29","12:46",1,4056,23,2877],
    ["2026-10-30","11:14",1,3642,888,3030],
    ["2026-10-31","13:13",1,3788,1020,3176],
    ["2026-11-01","12:49",1,3886,1020,3309],
    ["2026-11-02","11:19",1,3320,1071,3439],
    ["2026-11-03","10:20",1,3079,1005,3562],
    ["2026-11-04","10:20",1,3012,869,3540],
    ["2026-11-05","10:34",1,3036,967,3395],
    ["2026-11-06","11:00",1,2849,967,3281],
    ["2026-11-07","12:25",1,2871,982,3150],
    ["2026-11-08","12:32",1,2763,968,2990],
    ["2026-11-09","10:21",1,2188,1042,2828],
    ["2026-11-10","10:55",1,1986,931,2672],
    ["2026-11-11","10:16",1,1748,1018,2492],
    ["2026-11-12","10:45",1,1711,995,2302],
    ["2026-11-13","12:10",1,1652,1064,2131],
    ["2026-11-14","12:39",1,1814,1027,1980],
    ["2026-11-15","13:04",1,1969,938,1867],
    ["2026-11-16","10:19",1,1484,916,1766],
    ["2026-11-17","10:21",1,1279,998,1665],
    ["2026-11-18","10:55",1,1308,910,1602],
    ["2026-11-19","11:27",1,1468,1027,1568],
    ["2026-11-20","10:18",1,1595,993,1560],
    ["2026-11-21","13:03",1,1946,910,1578],
    ["2026-11-22","13:47",1,2010,1035,1584]
  ];

  const I18N={
    en:{sep:',',
      mon:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
      dow:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],
      park:'In TIR park',avg:'7-day average',exit:'Exited',none:'No snapshot published',
      endPark:'in park',endAvg:'7-day avg',endExit:'exited',high:'High',low:'Low',
      aria:(a,b,lo,hi)=>`Line chart, ${a} to ${b}. Trucks in the TIR park ranged from ${lo} to ${hi}.`,
      copied:n=>`Copied ${n} rows`,
      blocked:'Copying is blocked here. The text is selected below; press Ctrl+C or ⌘C.'},
    tr:{sep:'.',
      mon:['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'],
      dow:['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'],
      park:'TIR parkında',avg:'7 günlük ortalama',exit:'Çıkış',none:'Ölçüm yayımlanmadı',
      endPark:'parkta',endAvg:'7 gün ort.',endExit:'çıkış',high:'En yüksek',low:'En düşük',
      aria:(a,b,lo,hi)=>`Çizgi grafik, ${a} – ${b}. TIR parkındaki araç sayısı ${lo} ile ${hi} arasında.`,
      copied:n=>`${n} satır kopyalandı`,
      blocked:'Burada kopyalama engelli. Metin aşağıda seçili; Ctrl+C ya da ⌘C tuşlarına basın.'},
    it:{sep:'.',
      mon:['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'],
      dow:['dom','lun','mar','mer','gio','ven','sab'],
      park:'Nel parcheggio TIR',avg:'Media 7 giorni',exit:'Usciti',none:'Nessuna rilevazione pubblicata',
      endPark:'parcheggio',endAvg:'media 7 gg',endExit:'usciti',high:'Massimo',low:'Minimo',
      aria:(a,b,lo,hi)=>`Grafico a linee, ${a} – ${b}. Camion nel parcheggio TIR tra ${lo} e ${hi}.`,
      copied:n=>`${n} righe copiate`,
      blocked:'Qui la copia è bloccata. Il testo è selezionato qui sotto: premi Ctrl+C o ⌘C.'}
  };
  const T=I18N[(document.documentElement.lang||'en').slice(0,2)]||I18N.en;
  const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,T.sep);

  const ALL=ROWS.map(([date,time,queue,park,exits,avg])=>{
    const [y,m,d]=date.split('-').map(Number);
    const dowi=new Date(Date.UTC(y,m-1,d)).getUTCDay();
    return {date,time,queue,park,exits,avg,dowi,day:T.dow[dowi],short:d+' '+T.mon[m-1],mon:m,dom:d,
      wk:dowi===0||dowi===6,has:park!=null};
  });
  const N=ALL.length;
  const $=id=>document.getElementById(id);

  // daily table, newest first
  const tbody=$('tbody');
  if(tbody){
    tbody.innerHTML=ALL.slice().reverse().map(r=>r.has
      ?`<tr class="${r.wk?'wk':''}"><td>${r.short} 2026</td><td>${r.day}</td><td>${r.time}</td><td>${fmt(r.park)}</td><td>${fmt(r.exits)}</td><td>${r.queue!=null?r.queue+' km':'–'}</td></tr>`
      :`<tr class="miss${r.wk?' wk':''}"><td>${r.short} 2026</td><td>${r.day}</td><td colspan="4">${T.none}</td></tr>`).join('');
  }

  // copy as CSV
  const copyBtn=$('copyBtn');
  if(copyBtn){
    const csv=['date,day,snapshot_time,tir_park,exited,export_queue_km']
      .concat(ALL.map(r=>[r.date,r.day,r.time||'',r.has?r.park:'',r.has?r.exits:'',r.has&&r.queue!=null?r.queue:''].join(','))).join('\n');
    copyBtn.addEventListener('click',()=>{
      const msg=$('copyMsg');
      const done=()=>{msg.textContent=T.copied(N);setTimeout(()=>{msg.textContent=''},2500);};
      const fallback=()=>{const ta=$('csvFallback');ta.value=csv;ta.hidden=false;ta.focus();ta.select();msg.textContent=T.blocked;};
      try{ if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(csv).then(done,fallback);} else fallback(); }catch(e){fallback();}
    });
  }

  // chart
  const host=$('chart'), tip=$('tip');
  if(!host) return;
  const NS='http://www.w3.org/2000/svg';
  const MAXGAP=3; // bridge up to three days without a snapshot
  let D=ALL, sel=null, G=null;
  const buttons=document.querySelectorAll('.kq-seg button');

  function setRange(nd){
    D=nd?ALL.slice(-nd):ALL; sel=null;
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.days===nd)));
    $('rangeLabel').textContent=`${D[0].short} – ${D[D.length-1].short} 2026`;
    render();
  }
  buttons.forEach(b=>b.addEventListener('click',()=>setRange(+b.dataset.days)));

  function segPath(key,x,y){
    let d='',lastI=-99;
    D.forEach((r,i)=>{ const v=r[key]; if(v==null) return;
      d+=((i-lastI-1)<=MAXGAP&&lastI>=0?'L':'M')+x(i).toFixed(1)+','+y(v).toFixed(1); lastI=i; });
    return d;
  }

  function render(){
    const n=D.length;
    const W=Math.max(260,host.clientWidth);
    const narrow=W<560;
    const H=narrow?300:380;
    const endW=Math.max(T.endPark.length,T.endAvg.length,T.endExit.length)*6.2+16;
    const m={l:narrow?40:48,r:Math.max(narrow?56:72,Math.round(endW)),t:22,b:30};
    const iw=W-m.l-m.r, ih=H-m.t-m.b, step=iw/n;
    const vis=D.filter(r=>r.has);
    const vMax=vis.reduce((a,r)=>r.park>a.park?r:a), vMin=vis.reduce((a,r)=>r.park<a.park?r:a);
    const yStep=narrow?1000:500;
    const ymax=Math.ceil(vMax.park*1.04/yStep)*yStep;
    const x=i=>m.l+(i+0.5)*step, y=v=>m.t+ih-(v/ymax)*ih;
    G={W,H,m,iw,ih,step,x,y,n};
    let s=`<svg xmlns="${NS}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${T.aria(D[0].short,D[n-1].short,fmt(vMin.park),fmt(vMax.park))}">`;
    $('lgBand').hidden=step<4;
    if(step>=4){ // weekend bands
      for(let i=0;i<n;i++){
        if(!D[i].wk) continue; let j=i; while(j+1<n&&D[j+1].wk) j++;
        s+=`<rect x="${(m.l+i*step).toFixed(1)}" y="${m.t}" width="${((j-i+1)*step).toFixed(1)}" height="${ih}" fill="var(--band)"/>`; i=j;
      }
    }
    for(let v=0;v<=ymax;v+=yStep){
      const yy=y(v).toFixed(1);
      s+=`<line x1="${m.l}" x2="${m.l+iw}" y1="${yy}" y2="${yy}" stroke="${v===0?'var(--axis)':'var(--grid)'}" stroke-width="1"/>`;
      s+=`<text x="${m.l-8}" y="${yy}" dy="0.32em" text-anchor="end" font-size="11.5" fill="var(--muted)">${fmt(v)}</text>`;
    }
    // days without a snapshot: short ticks on the baseline
    D.forEach((r,i)=>{ if(!r.has){ const xx=x(i).toFixed(1); s+=`<line x1="${xx}" x2="${xx}" y1="${m.t+ih-1}" y2="${m.t+ih-9}" stroke="var(--muted)" stroke-width="${Math.min(2,Math.max(1,step*0.6)).toFixed(1)}"/>`; } });
    // x ticks: month starts for long ranges, Mondays otherwise
    let ticks;
    if(n>150){ const ev=step*30<34?2:1; ticks=D.map((r,i)=>r.dom===1?i:-1).filter(i=>i>=0).filter((_,k)=>k%ev===0).map(i=>({i,t:T.mon[D[i].mon-1]})); }
    else{ const mons=D.map((r,i)=>r.dowi===1?i:-1).filter(i=>i>=0); const every=Math.max(1,Math.ceil(60/(7*step))); ticks=mons.filter((_,k)=>k%every===0).map(i=>({i,t:D[i].short})); }
    ticks.forEach(({i,t})=>{
      const xx=(m.l+i*step).toFixed(1);
      s+=`<line x1="${xx}" x2="${xx}" y1="${m.t+ih}" y2="${m.t+ih+4}" stroke="var(--axis)"/>`;
      s+=`<text x="${xx}" y="${m.t+ih+18}" text-anchor="${n>150?'start':'middle'}" dx="${n>150?2:0}" font-size="11.5" fill="var(--muted)">${t}</text>`;
    });
    const lw=n>90?1.5:2;
    s+=`<path d="${segPath('avg',x,y)}" fill="none" stroke="var(--s-avg)" stroke-width="1.5" stroke-dasharray="5 4" stroke-linejoin="round"/>`;
    s+=`<path d="${segPath('exits',x,y)}" fill="none" stroke="var(--s-exit)" stroke-width="${lw}" stroke-linejoin="round" stroke-linecap="round"/>`;
    s+=`<path d="${segPath('park',x,y)}" fill="none" stroke="var(--s-park)" stroke-width="${lw}" stroke-linejoin="round" stroke-linecap="round"/>`;
    const ann=(r,txt,above)=>{
      const i=D.indexOf(r), cx=x(i), cy=y(r.park);
      s+=`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="3.5" fill="var(--s-park)" stroke="var(--surface)" stroke-width="2"/>`;
      const tx=Math.max(m.l+44,Math.min(m.l+iw-44,cx));
      if(!above&&cy+18>m.t+ih-14) s+=`<text x="${(cx+8).toFixed(1)}" y="${(cy-6).toFixed(1)}" text-anchor="start" font-size="11.5" fill="var(--ink-2)">${txt}</text>`;
      else s+=`<text x="${tx.toFixed(1)}" y="${(above?cy-10:cy+18).toFixed(1)}" text-anchor="middle" font-size="11.5" fill="var(--ink-2)">${txt}</text>`;
    };
    ann(vMax,`${T.high} ${fmt(vMax.park)}`,true);
    ann(vMin,`${T.low} ${fmt(vMin.park)}`,false);
    // end-of-line labels, nudged apart so they never overlap
    const L=n-1, lr=D[L];
    const labels=[
      {v:lr.park,name:T.endPark,c:'var(--s-park)',dot:true},
      {v:lr.avg,name:T.endAvg,c:'var(--s-avg)',dot:false},
      {v:lr.exits,name:T.endExit,c:'var(--s-exit)',dot:true}
    ].filter(o=>o.v!=null).map(o=>({...o,yy:y(o.v)})).sort((a,b)=>a.yy-b.yy);
    for(let k=1;k<labels.length;k++){ if(labels[k].yy-labels[k-1].yy<30) labels[k].yy=labels[k-1].yy+30; }
    labels.forEach(o=>{
      if(o.dot) s+=`<circle cx="${x(L).toFixed(1)}" cy="${y(o.v).toFixed(1)}" r="4" fill="${o.c}" stroke="var(--surface)" stroke-width="2"/>`;
      const lx=x(L)+10;
      s+=`<text x="${lx.toFixed(1)}" y="${(o.yy-2).toFixed(1)}" font-size="13" font-weight="650" fill="var(--ink)">${fmt(o.v)}</text>`;
      s+=`<text x="${lx.toFixed(1)}" y="${(o.yy+12).toFixed(1)}" font-size="11" fill="var(--ink-2)">${o.name}</text>`;
    });
    s+=`<g id="hov"></g><rect id="hit" x="${m.l}" y="${m.t}" width="${iw}" height="${ih+m.b}" fill="transparent"/></svg>`;
    const old=host.querySelector('svg'); if(old) old.remove();
    host.insertAdjacentHTML('afterbegin',s);
    const hit=host.querySelector('#hit');
    hit.addEventListener('pointermove',onPointer);
    hit.addEventListener('pointerdown',onPointer);
    hit.addEventListener('pointerleave',e=>{ if(e.pointerType==='mouse') show(null); });
    show(sel);
  }

  function onPointer(e){
    const r=host.querySelector('svg').getBoundingClientRect();
    const px=(e.clientX-r.left)*(G.W/r.width);
    show(Math.max(0,Math.min(G.n-1,Math.floor((px-G.m.l)/G.step))));
  }

  function show(i){
    sel=i;
    const g=host.querySelector('#hov'); if(!g) return;
    if(i==null){ g.innerHTML=''; tip.hidden=true; return; }
    const r=D[i], cx=G.x(i);
    let h=`<line x1="${cx.toFixed(1)}" x2="${cx.toFixed(1)}" y1="${G.m.t}" y2="${G.m.t+G.ih}" stroke="var(--ink-2)" stroke-width="1" stroke-dasharray="2 3"/>`;
    const dot=(v,c)=>`<circle cx="${cx.toFixed(1)}" cy="${G.y(v).toFixed(1)}" r="5" fill="${c}" stroke="var(--surface)" stroke-width="2"/>`;
    if(r.avg!=null) h+=dot(r.avg,'var(--s-avg)');
    if(r.has) h+=dot(r.exits,'var(--s-exit)')+dot(r.park,'var(--s-park)');
    g.innerHTML=h;
    tip.innerHTML=`<div class="t-date">${r.day} ${r.short} 2026<span>${r.has?r.time:''}</span></div>`+
      (r.has
        ?`<div class="row"><span class="sw park"></span>${T.park}<b>${fmt(r.park)}</b></div>`+
         `<div class="row"><span class="sw avg"></span>${T.avg}<b>${r.avg!=null?fmt(r.avg):'–'}</b></div>`+
         `<div class="row"><span class="sw exit"></span>${T.exit}<b>${fmt(r.exits)}</b></div>`
        :`<div class="row"><span class="sw tick"></span>${T.none}<b></b></div>`+
         (r.avg!=null?`<div class="row"><span class="sw avg"></span>${T.avg}<b>${fmt(r.avg)}</b></div>`:''));
    tip.hidden=false;
    const rect=host.querySelector('svg').getBoundingClientRect();
    const k=rect.width/G.W, tw=tip.offsetWidth, th=tip.offsetHeight;
    const anchorY=G.y(r.has?r.park:(r.avg||1500))*k;
    let left=cx*k+14; if(left+tw>rect.width) left=cx*k-14-tw; if(left<0) left=Math.max(0,Math.min(rect.width-tw,cx*k-tw/2));
    let top=anchorY-th-12; if(top<0) top=Math.min(anchorY+14,rect.height-th);
    tip.style.transform=`translate(${Math.round(left)}px,${Math.round(top)}px)`;
  }

  host.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault(); const d=e.key==='ArrowRight'?1:-1;
      show(sel==null?(d>0?0:G.n-1):Math.max(0,Math.min(G.n-1,sel+d)));
    } else if(e.key==='Escape'){ show(null); }
  });
  host.addEventListener('blur',()=>{ if(!host.matches(':hover')) show(null); });

  setRange(0);
  let raf=0, lastW=host.clientWidth;
  new ResizeObserver(()=>{ if(host.clientWidth===lastW) return; lastW=host.clientWidth; cancelAnimationFrame(raf); raf=requestAnimationFrame(render); }).observe(host);
})();
