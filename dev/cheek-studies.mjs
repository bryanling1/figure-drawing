// Curves measured in the approved sheet's coordinates. Each scene keeps its
// eye, nose, mouth and jaw outside the four cheek painting passes.
const poses = [
  {
    id: 'front', title: 'Front', crop: [0,399], center: 198,
    face: 'M19 64 C101 8 263 20 319 58 C370 91 395 173 398 260 C397 351 365 447 304 503 C253 553 197 592 133 619 L0 619 V405 Q35 387 46 340 C46 291 20 263 16 219 Q1 139 19 64Z',
    field: [
      'M118 263 C168 228 245 211 317 222 C369 229 390 264 375 313 C355 381 304 430 242 456 C194 476 156 457 135 418 C123 389 117 363 103 332 C95 304 101 281 118 263Z',
      'M118 263 C101 281 95 304 103 332 C117 363 123 389 135 418 C156 457 194 476 242 456 C304 430 355 381 375 313 C390 264 369 229 317 222 C245 211 168 228 118 263Z',
    ],
    warm: 'M147 269 C192 230 264 211 332 231 C374 240 386 283 362 320 C337 358 276 377 216 373 C173 366 137 326 147 269Z',
    lower: 'M130 352 C180 347 218 376 266 357 C309 342 345 321 369 320 C358 381 307 427 248 457 C196 478 149 455 133 413 Q123 375 130 352Z',
    top: 'M116 287 C164 267 217 244 272 241 Q299 237 328 245',
    under: 'M145 403 C208 413 270 380 322 341',
    warmMark: 'M330 270 C280 285 226 298 185 335',
    lightMark: 'M152 309 C186 288 227 269 267 260',
    fadeMark: 'M308 382 C272 412 215 425 178 418',
    rimMark: 'M349 258 C354 286 345 317 329 342',
    points: [[252,254],[157,315],[266,389]], lightCenter: [218,287,106,72,-26],
    shadowCenter: [257,383,123,80,-28], warmthCenter: [286,306,119,91,-34],
    intro: 'The front view shows a broad cheek beside the nose. The cheekbone rises toward the outer face.',
    baseCopy: 'Sweep a wide shadow under the cheekbone. Carry it from the outside toward the mouth without touching the prepared lips.',
    warmCopy: 'Glaze warm color diagonally from the outside toward the nose. Leave the inner cheek light.',
    lightCopy: 'Place the light high and slightly closer to the nose. Widen the pass as it turns toward the outer cheek.',
  },
  {
    id: 'quarter', title: '¾ front', crop: [402,858], center: 634,
    face: 'M431 96 C454 39 551 22 639 30 C765 32 835 92 852 170 C868 251 844 333 820 397 C789 492 706 558 594 599 C550 617 520 605 515 566 C512 538 503 513 492 502 C476 488 478 462 482 451 C456 447 453 428 464 414 Q474 385 449 371 C425 362 402 342 416 320 C433 293 469 252 464 202 C460 161 439 147 431 96Z',
    field: [
      'M531 255 C572 228 641 210 707 203 C770 198 814 229 823 278 C833 345 775 405 718 441 C665 473 607 478 571 445 C554 427 570 398 551 369 C534 347 510 330 507 307 C503 286 513 267 531 255Z',
      'M531 255 C513 267 503 286 507 307 C510 330 534 347 551 369 C570 398 554 427 571 445 C607 478 665 473 718 441 C775 405 833 345 823 278 C814 229 770 198 707 203 C641 210 572 228 531 255Z',
    ],
    warm: 'M568 259 C611 221 673 202 728 205 C791 207 818 243 812 288 C801 333 750 354 708 368 C657 388 601 363 568 343 Q544 303 568 259Z',
    lower: 'M551 366 C597 348 641 379 689 357 C736 340 776 310 810 316 C801 364 757 415 708 447 C663 471 610 477 581 457 Q559 425 551 366Z',
    top: 'M542 278 C598 251 656 228 717 226 Q746 224 782 218',
    under: 'M568 404 C632 406 697 389 757 344',
    warmMark: 'M778 258 C727 269 676 302 614 309',
    lightMark: 'M556 309 C599 280 640 259 683 252',
    fadeMark: 'M747 387 C691 418 649 430 596 424',
    rimMark: 'M797 228 C808 266 796 300 771 329',
    points: [[699,235],[585,285],[706,397]], lightCenter: [629,277,115,74,-24],
    shadowCenter: [691,377,128,84,-27], warmthCenter: [719,280,136,100,-29],
    intro: 'In three-quarter view the near cheek covers a broad plane. A sliver of the far eye helps locate the turn of the head.',
    baseCopy: 'Start behind the near cheekbone. Turn the shadow toward the near corner of the mouth and stop short of it.',
    warmCopy: 'Lay warmth behind the near eye. Carry it diagonally forward across the near cheek, leaving the far side quiet.',
    lightCopy: 'Glaze along the top of the near cheek. Start toward the nose and let the light widen across the rounded plane.',
  },
  {
    id: 'side', title: 'Side', crop: [864,1306], center: 1082,
    face: 'M922 103 C948 41 1024 24 1098 34 C1205 41 1281 78 1299 169 C1321 248 1308 335 1281 406 C1257 485 1173 543 1063 587 C1020 605 988 594 985 557 C981 532 991 507 968 490 C949 474 950 450 955 444 C931 439 927 419 937 406 Q945 381 919 370 C896 363 869 337 879 319 C909 283 951 230 946 192 C945 158 924 131 922 103Z',
    field: [
      'M998 242 C1049 221 1108 201 1177 200 C1247 193 1284 226 1292 271 C1305 324 1253 390 1193 435 C1149 466 1080 465 1046 438 C1030 414 1052 388 1030 361 C1012 342 980 331 978 299 Q971 261 998 242Z',
      'M998 242 Q971 261 978 299 C980 331 1012 342 1030 361 C1052 388 1030 414 1046 438 C1080 465 1149 466 1193 435 C1253 390 1305 324 1292 271 C1284 226 1247 193 1177 200 C1108 201 1049 221 998 242Z',
    ],
    warm: 'M1035 260 C1072 219 1146 188 1208 199 C1260 202 1291 243 1287 281 C1279 333 1229 350 1182 363 C1139 375 1090 363 1053 343 Q1019 313 1035 260Z',
    lower: 'M1028 359 C1082 350 1119 379 1170 352 C1212 329 1251 320 1281 322 C1264 370 1235 412 1184 443 C1128 473 1070 475 1046 440 Q1038 409 1028 359Z',
    top: 'M1000 274 C1060 244 1128 232 1195 224 Q1221 222 1250 218',
    under: 'M1049 401 C1115 404 1171 384 1238 337',
    warmMark: 'M1251 252 C1215 269 1163 290 1096 311',
    lightMark: 'M1021 301 C1069 274 1108 253 1154 248',
    fadeMark: 'M1232 382 C1183 412 1123 428 1069 421',
    rimMark: 'M1271 226 C1281 256 1265 301 1241 334',
    points: [[1179,234],[1038,289],[1173,398]], lightCenter: [1097,275,117,72,-25],
    shadowCenter: [1161,374,129,81,-27], warmthCenter: [1182,277,132,102,-28],
    intro: 'The profile cheek turns from beside the nose toward the jaw. The far eye sits behind the near cheek.',
    baseCopy: 'Sweep under the cheekbone from the back of the cheek toward the nose. Stop above the jaw.',
    warmCopy: 'Glaze the broad area behind the eye. Ease the warm color off toward the nose and toward the jaw.',
    lightCopy: 'Pick out the top plane beside the nose. Let the glaze broaden into the cheek and fade before the outer turn.',
  },
  {
    id: 'above', title: 'Above', crop: [1309,1742], center: 1524,
    face: 'M1331 143 C1391 69 1504 57 1598 96 C1688 115 1742 185 1743 276 C1740 378 1683 441 1607 482 C1558 510 1524 546 1485 511 C1473 499 1454 478 1428 460 Q1401 437 1389 438 C1364 438 1343 444 1328 420 C1313 401 1333 359 1339 330 C1347 297 1353 269 1341 243 C1330 218 1308 190 1331 143Z',
    field: [
      'M1422 318 C1479 302 1517 280 1565 260 C1624 234 1683 236 1705 278 C1728 325 1690 389 1638 430 C1584 475 1526 502 1484 471 C1451 445 1453 422 1427 409 C1406 398 1400 374 1404 356 Q1406 334 1422 318Z',
      'M1422 318 Q1406 334 1404 356 C1400 374 1406 398 1427 409 C1453 422 1451 445 1484 471 C1526 502 1584 475 1638 430 C1690 389 1728 325 1705 278 C1683 236 1624 234 1565 260 C1517 280 1479 302 1422 318Z',
    ],
    warm: 'M1451 331 C1494 292 1569 261 1627 253 C1675 246 1706 278 1704 311 C1695 354 1650 399 1608 415 C1565 430 1509 415 1477 394 Q1440 365 1451 331Z',
    lower: 'M1434 393 C1474 386 1519 427 1570 410 C1620 392 1653 359 1692 356 C1691 395 1650 430 1616 451 C1564 486 1511 500 1483 475 Q1457 449 1434 393Z',
    top: 'M1433 348 C1496 333 1559 302 1606 277 Q1637 263 1665 263',
    under: 'M1471 432 C1531 466 1593 433 1646 388',
    warmMark: 'M1673 295 C1634 321 1574 338 1520 368',
    lightMark: 'M1454 359 C1504 335 1548 309 1588 297',
    fadeMark: 'M1649 421 C1602 456 1533 479 1489 451',
    rimMark: 'M1687 276 C1707 303 1685 355 1664 380',
    points: [[1583,288],[1459,351],[1596,430]], lightCenter: [1519,338,103,67,-28],
    shadowCenter: [1577,425,120,76,-31], warmthCenter: [1610,335,117,96,-36],
    intro: 'From above, a narrow eye sits over a cheek plane that drops toward the chin. The top of the cheek runs on a steep diagonal.',
    baseCopy: 'Lay a short, curved shadow below the diagonal cheekbone. Keep it close to the lower turn as the face slopes away.',
    warmCopy: 'Sweep the warmth diagonally down and inward. Keep the strongest color high on the outer cheek.',
    lightCopy: 'Let the light sit on the diagonal ridge below the eye. Taper it into the shaded plane toward the chin.',
  },
  {
    id: 'below', title: 'Below', crop: [1744,2172], center: 1953,
    face: 'M1809 107 C1838 53 1927 40 1990 57 C2083 76 2159 144 2178 233 C2192 337 2162 432 2132 463 C2108 492 2061 499 2013 490 Q1944 487 1858 491 C1818 498 1802 536 1832 563 Q1848 586 1857 613 C1817 590 1783 568 1771 539 C1757 500 1765 454 1751 413 C1740 373 1747 326 1773 288 C1770 263 1770 229 1778 217 Q1784 204 1802 196 C1825 180 1803 172 1799 150 Q1791 128 1809 107Z',
    field: [
      'M1885 205 C1924 178 1994 169 2053 184 C2112 198 2146 234 2151 278 C2158 329 2124 374 2071 403 C2009 438 1950 441 1913 418 C1886 403 1902 379 1916 353 C1922 328 1887 314 1862 294 C1843 272 1848 229 1885 205Z',
      'M1885 205 C1848 229 1843 272 1862 294 C1887 314 1922 328 1916 353 C1902 379 1886 403 1913 418 C1950 441 2009 438 2071 403 C2124 374 2158 329 2151 278 C2146 234 2112 198 2053 184 C1994 169 1924 178 1885 205Z',
    ],
    warm: 'M1893 238 C1921 201 1982 176 2046 180 C2100 183 2148 224 2146 270 C2140 316 2088 340 2030 344 C1975 352 1921 327 1899 299 Q1878 268 1893 238Z',
    lower: 'M1913 346 C1957 359 1995 364 2038 341 C2077 325 2113 306 2141 311 C2137 360 2099 387 2058 407 C1992 439 1944 454 1910 421 Q1886 396 1913 346Z',
    top: 'M1885 242 C1937 219 1993 211 2049 219 Q2076 221 2103 236',
    under: 'M1912 389 C1971 410 2049 388 2105 348',
    warmMark: 'M2099 243 C2057 227 2017 249 1953 272',
    lightMark: 'M1900 264 C1944 231 1986 222 2025 225',
    fadeMark: 'M2097 390 C2047 425 1974 433 1934 412',
    rimMark: 'M2120 225 C2142 250 2134 293 2116 325',
    points: [[2027,218],[1913,273],[2049,384]], lightCenter: [1975,252,106,72,-13],
    shadowCenter: [2029,368,140,86,-21], warmthCenter: [2068,252,124,88,-15],
    intro: 'From below the underside stretches out, and the visible cheekbone sits high above the prepared jaw and nostrils.',
    baseCopy: 'Brush the broad lower cheek above the jaw. Keep the deeper turn below the high cheekbone.',
    warmCopy: 'Sweep color along the high, shallow arc toward the nose. Leave breathing room above the mouth.',
    lightCopy: 'Glaze the raised strip just below the eye. Keep the light high and above the lower plane that turns away.',
  },
]

// Angular model measured on the approved male sheet. The flatter strip
// and longer upper shadow run are distinct from the softer shared poses.
const malePoses = [
  {
    id:'front', title:'Front', crop:[28,400], center:216,
    face:'M46 77 C109 26 253 22 322 60 C374 94 401 185 399 262 C396 356 358 458 306 504 C259 551 187 601 118 620 Q73 632 29 615 L29 400 C42 373 54 354 57 327 C56 279 39 244 38 202 Q31 131 46 77Z',
    field:[
      'M113 280 C173 264 227 229 295 215 C349 202 378 221 383 268 C385 324 343 388 282 433 C235 467 185 478 149 448 C129 429 136 399 114 364 C96 341 91 300 113 280Z',
      'M113 280 C91 300 96 341 114 364 C136 399 129 429 149 448 C185 478 235 467 282 433 C343 388 385 324 383 268 C378 221 349 202 295 215 C227 229 173 264 113 280Z',
    ],
    warm:'M120 318 C180 289 246 265 302 243 C344 224 373 231 377 269 C379 312 340 354 292 382 C241 405 181 410 146 384 Q118 355 120 318Z',
    lower:'M120 363 C174 376 214 395 269 372 C311 352 342 330 369 327 C353 384 311 424 270 452 C222 475 179 476 150 450 C137 430 135 392 120 363Z',
    shadowRun:'M126 330 C180 308 231 283 282 258 C326 239 356 231 371 254 C388 281 366 336 322 371 C273 406 216 426 166 406 C143 393 131 369 126 330Z',
    ridgePlane:'M114 309 C174 278 227 247 294 224 Q343 204 367 224 C359 237 324 241 291 258 C229 283 173 313 129 329 Q114 329 114 309Z',
    top:'M123 302 C173 281 229 252 282 232 Q324 215 357 222',
    under:'M131 339 C194 314 253 279 316 253 Q347 241 366 245',
    warmMark:'M345 270 C297 288 231 323 176 350',
    lightMark:'M146 304 C194 280 241 254 295 233',
    fadeMark:'M336 378 C287 413 224 447 162 426',
    rimMark:'M360 232 C380 252 372 287 355 317',
    points:[[286,243],[151,307],[260,416]],
    lightCenter:[226,274,108,73,-27], shadowCenter:[249,371,133,80,-31], warmthCenter:[273,315,121,94,-34],
    intro:'The front view shows a flatter strip above a diagonal shadow. The widened cheek leaves room for both planes to read.',
    baseCopy:'Set the upper shadow edge from beside the nose toward the outer cheek, then pull the shadow down with a lighter touch.',
    warmCopy:'Glaze the middle of the shadow from the outer turn toward the nose. Keep the diagonal boundary readable.',
    lightCopy:'Lay pale color across the flat upper strip. Taper its inner end above the diagonal shadow.',
  },
  {
    id:'quarter', title:'¾ front', crop:[404,848], center:624,
    face:'M416 72 C462 30 560 17 655 31 C758 41 825 90 844 179 C863 250 840 345 813 419 C782 490 705 544 590 591 C536 613 485 591 473 540 C466 505 459 479 447 454 C437 433 435 410 441 394 C425 367 430 353 416 337 C400 328 395 306 406 282 C428 255 450 198 451 165 C447 122 418 109 416 72Z',
    field:[
      'M523 265 C565 237 631 222 701 211 C774 194 821 217 826 264 C834 325 784 390 733 425 C678 464 611 478 564 447 C538 429 558 401 541 375 C524 353 503 328 502 307 Q504 283 523 265Z',
      'M523 265 Q504 283 502 307 C503 328 524 353 541 375 C558 401 538 429 564 447 C611 478 678 464 733 425 C784 390 834 325 826 264 C821 217 774 194 701 211 C631 222 565 237 523 265Z',
    ],
    warm:'M551 320 C594 294 665 265 722 240 C773 221 807 232 820 268 C831 308 791 350 736 381 C687 410 625 419 582 386 Q557 365 551 320Z',
    lower:'M546 369 C590 365 626 401 680 386 C737 370 775 331 812 319 C815 372 770 410 727 443 C672 481 612 482 571 451 Q547 423 546 369Z',
    shadowRun:'M551 332 C596 314 662 286 718 259 C756 241 794 230 813 249 C842 278 799 348 748 386 C700 416 635 434 589 404 Q560 384 551 332Z',
    ridgePlane:'M537 311 C592 279 662 248 720 222 C757 210 788 206 812 216 C803 231 771 233 735 249 C663 281 601 308 550 331 Q539 331 537 311Z',
    top:'M536 313 C585 284 653 255 718 227 Q766 206 800 217',
    under:'M553 335 C609 313 666 286 726 260 Q774 236 805 241',
    warmMark:'M796 262 C746 279 674 323 601 349',
    lightMark:'M557 306 C606 278 657 253 719 229',
    fadeMark:'M775 382 C728 428 646 447 589 426',
    rimMark:'M799 226 C825 246 813 282 793 316',
    points:[[714,237],[571,295],[727,420]],
    lightCenter:[646,271,110,75,-26], shadowCenter:[686,378,128,83,-29], warmthCenter:[720,303,126,88,-31],
    intro:'The near cheek has a long angular turn in three-quarter view. The sliver of far eye stays prepared.',
    baseCopy:'Start the shadow just below the long near ridge. Keep its upper diagonal firm and pull the shadow into the lower cheek.',
    warmCopy:'Color the near shadow plane from its wider outer side. Feather it inward before it overlaps the prepared nose.',
    lightCopy:'Glaze the flatter near ridge above the angled shadow. Keep the far side quiet and taper as you approach the nose.',
  },
  {
    id:'side', title:'Side', crop:[853,1306], center:1081,
    face:'M927 92 C950 39 1026 22 1108 35 C1217 46 1282 91 1301 172 C1320 257 1306 341 1283 406 C1260 484 1162 538 1058 575 C1008 595 963 583 952 549 C948 521 947 505 953 480 Q952 464 939 457 C923 443 936 422 940 415 C918 404 905 389 914 376 Q934 340 902 329 C874 318 846 301 859 282 C876 263 915 212 933 173 C946 149 941 133 929 113Z',
    field:[
      'M989 267 C1041 237 1110 217 1180 205 C1245 194 1288 220 1294 268 C1302 327 1261 377 1212 415 C1162 455 1099 477 1048 450 C1024 438 1036 408 1012 377 C991 351 974 337 971 308 Q970 282 989 267Z',
      'M989 267 Q970 282 971 308 C974 337 991 351 1012 377 C1036 408 1024 438 1048 450 C1099 477 1162 455 1212 415 C1261 377 1302 327 1294 268 C1288 220 1245 194 1180 205 C1110 217 1041 237 989 267Z',
    ],
    warm:'M1012 319 C1064 287 1117 270 1182 239 C1232 215 1273 223 1287 253 C1301 296 1261 337 1211 368 C1160 402 1109 409 1059 388 C1033 370 1017 349 1012 319Z',
    lower:'M1013 364 C1066 370 1114 386 1162 366 C1203 350 1254 318 1282 312 C1277 360 1238 406 1201 434 C1146 472 1085 482 1049 450 Q1023 423 1013 364Z',
    shadowRun:'M1009 327 C1073 304 1135 280 1194 250 C1232 230 1270 224 1284 245 C1310 276 1268 336 1222 370 C1172 408 1103 433 1052 404 Q1025 382 1009 327Z',
    ridgePlane:'M987 312 C1044 279 1113 251 1172 224 C1215 206 1252 205 1283 214 C1267 232 1230 233 1198 249 C1124 279 1058 311 1000 331 Q987 332 987 312Z',
    top:'M995 309 C1051 283 1119 251 1175 227 Q1230 204 1269 213',
    under:'M1011 331 C1076 307 1144 276 1202 248 Q1240 228 1276 232',
    warmMark:'M1260 252 C1207 270 1129 321 1065 343',
    lightMark:'M1017 303 C1064 280 1127 252 1191 226',
    fadeMark:'M1235 386 C1179 424 1108 449 1061 424',
    rimMark:'M1269 224 C1293 248 1286 287 1265 316',
    points:[[1180,234],[1037,290],[1190,413]],
    lightCenter:[1090,267,115,73,-24], shadowCenter:[1157,372,126,79,-27], warmthCenter:[1196,292,128,93,-33],
    intro:'The cheekbone runs back from beside the nose, then turns down into a long shadow above the jaw.',
    baseCopy:'Lay the diagonal edge under the ridge. Let it stay clear where the cheek turns most quickly, then soften the shadow downward.',
    warmCopy:'Lay rose inside the shadow beneath the ridge. Pull inward from the fuller outer cheek and lift before the nose.',
    lightCopy:'Run pale color along the flatter strip above the diagonal. Taper the forward end and leave the shadow edge clear.',
  },
  {
    id:'above', title:'Above', crop:[1307,1752], center:1530,
    face:'M1316 77 C1363 33 1431 54 1511 63 C1620 72 1720 144 1745 222 C1771 296 1728 381 1684 422 C1637 464 1580 491 1512 514 C1464 537 1430 516 1414 484 C1401 466 1403 444 1389 430 C1377 413 1366 398 1375 379 C1358 371 1364 355 1355 348 C1333 348 1302 333 1314 310 C1333 278 1338 258 1346 234 C1359 205 1366 183 1352 161 C1332 136 1307 106 1316 77Z',
    field:[
      'M1419 272 C1475 259 1528 234 1581 212 C1641 191 1696 209 1717 242 C1742 284 1712 352 1677 385 C1634 430 1578 474 1525 473 C1482 471 1474 439 1457 416 C1436 394 1424 377 1408 343 Q1392 310 1419 272Z',
      'M1419 272 Q1392 310 1408 343 C1424 377 1436 394 1457 416 C1474 439 1482 471 1525 473 C1578 474 1634 430 1677 385 C1712 352 1742 284 1717 242 C1696 209 1641 191 1581 212 C1528 234 1475 259 1419 272Z',
    ],
    warm:'M1438 310 C1493 286 1561 260 1620 228 C1663 206 1703 220 1717 255 C1729 292 1700 336 1660 367 C1618 403 1566 420 1519 416 C1483 410 1451 365 1438 310Z',
    lower:'M1451 369 C1497 378 1540 416 1585 399 C1650 382 1682 345 1710 326 C1692 390 1636 436 1597 457 C1552 481 1506 479 1481 455 Q1455 430 1451 369Z',
    shadowRun:'M1448 329 C1503 302 1574 278 1631 246 C1663 230 1698 224 1713 254 C1730 287 1693 345 1657 374 C1615 405 1560 435 1517 416 Q1475 392 1448 329Z',
    ridgePlane:'M1417 309 C1467 284 1515 266 1563 244 C1613 218 1656 194 1696 206 C1683 228 1638 235 1607 251 C1544 284 1485 305 1433 329 Q1417 333 1417 309Z',
    top:'M1424 313 C1476 291 1538 266 1591 239 Q1647 209 1687 207',
    under:'M1449 334 C1506 311 1567 283 1627 251 Q1664 230 1704 232',
    warmMark:'M1706 267 C1669 294 1610 324 1545 353',
    lightMark:'M1448 309 C1496 289 1555 271 1610 236',
    fadeMark:'M1674 399 C1630 435 1550 468 1504 439',
    rimMark:'M1703 225 C1730 246 1722 285 1703 314',
    points:[[1606,250],[1458,315],[1616,422]],
    lightCenter:[1536,289,108,66,-27], shadowCenter:[1594,390,112,72,-33], warmthCenter:[1623,326,118,91,-34],
    intro:'Above, the shortened cheek tips forward under the eye. The visible ridge makes a steeper diagonal.',
    baseCopy:'Set a rising diagonal just under the short upper plane. Carry the shade down toward the chin and soften the lower edge.',
    warmCopy:'Glaze along the steeper shadow plane below the eye. Keep its broad outer turn warmer than the front.',
    lightCopy:'Lay a narrow, flat light along the steep ridge. Leave the cool space directly under the eye alone.',
  },
  {
    id:'below', title:'Below', crop:[1756,2172], center:1967,
    face:'M1788 164 C1805 145 1824 113 1857 88 C1910 35 1997 30 2058 43 C2145 70 2180 151 2184 237 C2190 329 2177 433 2142 495 C2114 553 2049 568 1962 583 Q1908 591 1870 608 C1866 586 1845 569 1817 550 C1773 517 1755 476 1764 428 C1773 388 1758 358 1765 318 C1768 294 1780 275 1780 261 C1762 239 1767 193 1788 164Z',
    field:[
      'M1882 190 C1932 173 1999 154 2058 161 C2121 167 2153 189 2166 230 C2184 285 2151 351 2098 378 C2036 413 1963 423 1920 397 C1887 374 1894 348 1907 325 C1913 307 1898 286 1880 265 C1853 243 1866 208 1882 190Z',
      'M1882 190 C1866 208 1853 243 1880 265 C1898 286 1913 307 1907 325 C1894 348 1887 374 1920 397 C1963 423 2036 413 2098 378 C2151 351 2184 285 2166 230 C2153 189 2121 167 2058 161 C1999 154 1932 173 1882 190Z',
    ],
    warm:'M1903 228 C1961 194 2016 172 2074 176 C2123 180 2158 206 2167 241 C2170 282 2142 324 2101 345 C2050 371 1996 367 1951 347 C1915 328 1886 275 1903 228Z',
    lower:'M1908 334 C1954 339 1995 370 2042 348 C2078 327 2140 312 2158 289 C2161 332 2121 367 2086 390 C2029 422 1954 432 1927 404 Q1892 373 1908 334Z',
    shadowRun:'M1901 239 C1952 219 1995 204 2056 192 C2108 186 2144 208 2158 238 C2171 276 2144 330 2100 356 C2052 388 1997 406 1950 367 Q1913 329 1901 239Z',
    ridgePlane:'M1883 216 C1933 189 1998 169 2059 163 Q2107 162 2147 187 C2141 203 2105 192 2071 194 C2014 194 1956 213 1900 241 Q1881 240 1883 216Z',
    top:'M1891 220 C1944 193 2002 177 2057 175 Q2102 172 2143 190',
    under:'M1900 244 C1957 221 2012 206 2065 200 Q2107 200 2150 219',
    warmMark:'M2140 244 C2085 240 2023 257 1968 284',
    lightMark:'M1909 216 C1951 195 2015 176 2060 174',
    fadeMark:'M2132 342 C2071 382 2007 408 1941 384',
    rimMark:'M2149 202 C2173 227 2170 267 2152 295',
    points:[[2056,189],[1918,224],[2071,374]],
    lightCenter:[1989,215,119,70,-15], shadowCenter:[2036,347,133,81,-22], warmthCenter:[2064,255,132,92,-17],
    intro:'From below, the cheekbone runs high beside the eye and the lower plane stretches toward the prepared jaw.',
    baseCopy:'Keep the shadow under the shallow ridge. Make its top edge clear and soften the broad turn downward above the jaw.',
    warmCopy:'Follow the shallow arc from the outer cheek toward the nose. Keep the deepest tone below that arc.',
    lightCopy:'Lay the flatter light high on the cheek, just below the prepared eye. The broad underside stays quieter.',
  },
].map(pose=>({...pose,angular:true}))


const lights = [
  {
    id:'daylight', title:'Daylight', background:'#fee7d8',
    base:'#fbd1bf', shadow:'#f2bdb1', warm:'#f8b6ad', light:'#ffe2ce',
    names:['Warm peach','Muted rose','Warm rose','Pale peach'],
    shade:'Keep the shadow warm and feathered where it meets the peach.',
  },
  {
    id:'side-light', title:'Side light', background:'#493238',
    base:'#ca9185', shadow:'#845463', warm:'#da8e7d', light:'#e9b38f',
    names:['Warm skin midtone','Plum rose','Apricot rose','Lit apricot'],
    shade:'Let plum rose deepen away from the light and leave the forward plane warmer.',
  },
  {
    id:'rim-light', title:'Rim light', background:'#302538',
    base:'#946879', shadow:'#56394f', warm:'#aa7280', light:'#b78179', edge:'#ffc884',
    names:['Muted rose','Plum shadow','Muted coral','Warm reflected rose','Amber rim'],
    shade:'Keep the broad cheek dim. Preserve room for a narrow amber accent at its far turn.',
  },
  {
    id:'neon', title:'Neon', background:'#26203b',
    base:'#946795', shadow:'#493657', warm:'#b873a5', light:'#89b2ca', edge:'#83e2ed', pink:'#ec75b9',
    names:['Violet skin midtone','Blue violet','Pink violet','Cool reflected blue','Cyan light'],
    shade:'Keep blue violet underneath so the cyan and pink reflections stay distinct.',
  },
]

const full = 'M0 0H960V640H0Z'
const mapPose = pose => {
  const scale = .97
  const offset = Math.round(480 - pose.center * scale)
  const point = (x,y) => [Math.round(offset+x*scale), Math.round(15+y*scale)]
  const path = coordinates => coordinates.replace(/(-?\d+) (-?\d+)/g, (_,x,y) => point(+x,+y).join(' '))
  const oval = ([x,y,rx,ry,rotation]) => [...point(x,y), Math.round(rx*scale), Math.round(ry*scale), rotation]
  return {point,path,oval,transform:[scale,offset,15]}
}

function glaze(id,color,opacity,[cx,cy,rx,ry,angle]) {
  return `<defs><radialGradient id="${id}">
    <stop stop-color="${color}" stop-opacity="${opacity}"/><stop offset=".47" stop-color="${color}" stop-opacity="${opacity*.67}"/>
    <stop offset="1" stop-color="${color}" stop-opacity="0"/>
  </radialGradient></defs>
  <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${angle} ${cx} ${cy})" fill="url(#${id})"/>`
}

function angularPlane(id,shape,color,forward,kind) {
  const shadow = kind === 'shadow'
  const fade = shadow
    ? '<stop stop-color="white" stop-opacity=".15"/><stop offset="1" stop-color="white"/>'
    : '<stop stop-color="white" stop-opacity="0"/><stop offset=".38" stop-color="white"/><stop offset=".83" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/>'
  const ramp = shadow
    ? `<linearGradient id="${id}-tone" x1=".31" y1="0" x2=".68" y2=".92">
      <stop stop-color="${color}" stop-opacity=".52"/><stop offset=".34" stop-color="${color}" stop-opacity=".82"/>
      <stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient>`
    : `<linearGradient id="${id}-tone" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="${color}" stop-opacity=".61"/><stop offset=".55" stop-color="${color}" stop-opacity=".87"/>
      <stop offset="1" stop-color="${color}" stop-opacity=".48"/></linearGradient>`
  return `<defs>${ramp}
    <filter id="${id}-soft" x="-20%" y="-70%" width="140%" height="240%"><feGaussianBlur stdDeviation="${shadow ? 9 : 10}"/></filter>
    <linearGradient id="${id}-fade" gradientUnits="userSpaceOnUse" x1="${forward-90}" x2="${forward+(shadow ? 41 : 161)}" y1="0" y2="0">${fade}</linearGradient>
    <mask id="${id}-mask"><rect width="960" height="640" fill="url(#${id}-fade)"/></mask>
  </defs><g mask="url(#${id}-mask)"><path d="${shape}" fill="url(#${id}-tone)" filter="url(#${id}-soft)"/></g>`
}

function angularBase(light,center) {
  const [x,y] = center
  return `<defs><radialGradient id="angular-base">
    <stop stop-color="${light.base}" stop-opacity=".76"/><stop offset=".61" stop-color="${light.base}" stop-opacity=".71"/>
    <stop offset=".80" stop-color="${light.base}" stop-opacity=".45"/><stop offset="1" stop-color="${light.base}" stop-opacity="0"/>
  </radialGradient></defs>
  <ellipse cx="${x-27}" cy="${y-42}" rx="246" ry="179" transform="rotate(-19 ${x-27} ${y-42})" fill="url(#angular-base)"/>`
}

function makeCheek(pose,light) {
  const angular = Boolean(pose.angular)
  const key = `cheek-${angular ? 'male-' : ''}${pose.id}-${light.id}`
  const {path,point,oval} = mapPose(pose)
  const field = path(pose.field[0])
  const context = full + path(pose.field[1])
  const [baseName, shadowName, warmName, lightName, edgeName] = light.names
  const lightCenter = oval(pose.lightCenter)
  const shadowCenter = oval(pose.shadowCenter)
  const warmthCenter = oval(pose.warmthCenter)
  const [sx,sy] = shadowCenter
  const [wx,wy] = warmthCenter
  const [lx,ly] = lightCenter
  const rim = path(pose.rimMark)
  const upper = path(pose.lightMark)
  const colorRim = light.id === 'rim-light'
  const neon = light.id === 'neon'
  const backdrop = `<rect width="960" height="640" fill="${light.background}"/>` +
    (angular ? angularBase(light,shadowCenter) : light.id === 'daylight' ? glaze('cheek-base',light.base,.82,[lx+57,ly+37,237,186,-19]) :
      `<defs><filter id="cheek-plane-edge"><feGaussianBlur stdDeviation="16"/></filter></defs>
      <path d="${field}" fill="${light.base}" opacity=".58" filter="url(#cheek-plane-edge)"/>`)
  const shadow = angular ? angularPlane('angular-shadow',path(pose.shadowRun),light.shadow,lx,'shadow') :
    glaze('cheek-shadow',light.shadow,.86,shadowCenter)
  const topLight = angular ? angularPlane('angular-ridge',path(pose.ridgePlane),light.light,lx,'light') :
    glaze('cheek-top',light.light,light.id === 'daylight' ? .9 : .69,lightCenter)
  const halfwayLight = glaze('cheek-top-half',light.light,.68,[lx-21,ly+4,lightCenter[2]*.63,lightCenter[3]*.81,lightCenter[4]])
  const paleLowerBlend = angular && pose.id === 'below' && light.id === 'daylight'
  const lowerBlend = angular && glaze('angular-lower-blend',paleLowerBlend ? light.light : light.base,
    paleLowerBlend ? .73 : light.id === 'daylight' ? .52 : .36,
    [sx-15,sy+24,shadowCenter[2]*.81,shadowCenter[3]*.43,shadowCenter[4]])
  const tintedEdge = (id,mark,color,width,opacity) => `<defs>
    <filter id="${id}" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="11"/></filter>
    </defs><path d="${mark}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"
    opacity="${opacity}" filter="url(#${id})"/>`
  const reflectedLight = colorRim ? tintedEdge('cheek-amber',rim,light.edge,17,.82)
    : neon ? tintedEdge('cheek-cyan',upper,light.edge,22,.61) + tintedEdge('cheek-pink',rim,light.pink,23,.59) : ''
  const lightingActions = colorRim ? [{
    title: 'Catch amber at the far turn', tool: 'soft', size: 'small', color: 'edge', preset: edgeName,
    mark: rim, copy: 'Glaze a narrow amber edge where the back of the cheek turns toward the light. Keep the wide plane dim.',
  }] : neon ? [
    {title: 'Glaze cyan on the upper cheek', tool: 'soft', size: 'small', color: 'edge', preset: edgeName,
      mark: upper, copy: 'Add cyan along the raised upper plane. Keep the stroke narrow beside the soft blue glaze.'},
    {title: 'Reflect pink on the outer turn', tool: 'soft', size: 'small', color: 'pink', preset: 'Pink reflected light',
      mark: rim, copy: 'Brush pink along the outer turn. Leave violet between the pink and cyan.'},
  ] : []
  const stage = (id,title,fields) => ({id:key+'-'+id,title,zone:field,tool:'soft',size:'large',...fields})
  return {
    key, title: `${angular ? 'Angular cheek' : 'Cheek'} · ${pose.title}`, subject: 'Cheek', unit: 'Face',
    view: pose.title, gender: angular ? 'Male' : 'Female', lighting: light.title,
    intro: pose.intro,
    background: light.background, base: light.base, shadow: light.shadow, accent: light.warm, light: light.light,
    authoredStages: true, composeFinal: true, preparedBackdrop: backdrop, preparedDetail: context,
    preparedDetailOpacity: .79, ...(angular ? {preparedDetailFeather:19} : {}),
    colorLabels: {base:baseName, shadow:shadowName, accent:warmName, light:lightName},
    swatches: [
      ...(lightingActions.length ? [{id:'edge', color:light.edge, label:edgeName}] : []),
      ...(neon ? [{id:'pink',color:light.pink,label:'Pink reflected light'}] : []),
    ],
    outline: path(pose.top), lines: angular ? [path(pose.under),path(pose.fadeMark)] : [path(pose.under)],
    landmarks: pose.points.map((location,index) => {
      const [x,y]=point(...location)
      return [['Cheekbone','Forward plane','Lower turn'][index], index === 1 ? 180 : 780, y+(index===0?-45:27), x,y]
    }),
    stages: [
      stage('shadow',angular ? 'Set the upper shadow edge' : 'Shade under the cheekbone',{
        source:false, previewPaint:shadow, mark:path(pose.under), color:'shadow', preset:shadowName,
        partial:`M${sx-10} ${sy-135} Q${sx+170} ${sy-110} ${sx+170} ${sy} Q${sx+100} ${sy+130} ${sx-18} ${sy+111}Z`, feather:24,
        copy:pose.baseCopy+' '+light.shade,
        why:angular ? 'The edge is clearer where the cheek turns quickly directly below the ridge.' :
          'The lower plane turns away from the light under the cheekbone.',
        lookFor:angular ? 'A clear upper edge with a softer lower half.' : 'A broad shaded turn that fades toward the front.',
        avoid:'Tracing the jaw or drawing a dark stripe.',
        finishedWhen:'The lower cheek turns away smoothly and the top plane remains open.',
        halfway:angular ? 'The far end of the upper edge is placed. Follow it inward with lighter pressure, then feather down.' :
          'The back of the shadow is placed. Follow the cheekbone forward and ease your pressure.',
      }),
      stage('warmth',angular ? 'Glaze inside the shadow' : 'Add warmth',{
        zone:path(pose.warm), mark:path(pose.warmMark), color:'accent', preset:warmName,
        partial:`M${wx-8} ${wy-143} Q${wx+120} ${wy-135} ${wx+147} ${wy-15} Q${wx+95} ${wy+130} ${wx-26} ${wy+108}Z`,
        feather:20, copy:pose.warmCopy,
        why:'Body color across the middle plane connects the upper cheek and the lower turn.',
        lookFor:'Warm color along the sweep of the cheekbone, with a soft edge.',
        avoid:'Making the warmth into a round spot.',
        finishedWhen:'The warm area follows the surface and blends into the shaded turn.',
        halfway:'The color is strongest at the outside. Ease it toward the forward cheek.',
      }),
      stage('light',angular ? 'Lay the flat ridge light' : 'Light the top of the cheek',{
        source:false, previewPaint:topLight+reflectedLight, halfwayPaint:halfwayLight, mark:upper, color:'light', preset:lightName,
        copy:pose.lightCopy+(neon?' Keep blue violet underneath the reflection.':colorRim?' Keep this broad glow quiet before adding amber.':''),
        why:'The upper plane changes value where it turns toward the light.',
        lookFor:angular ? 'A flat, light-facing strip that retains the turn into the shadow below.' :
          'A lighter upper plane that rolls into the color beneath it.',
        avoid:'Drawing a straight highlight from the nose to the ear.',
        finishedWhen:'The upper cheek catches the light and the warmer middle remains visible.',
        halfway:angular ? 'The forward ridge catches light. Extend the glaze along its flat plane and taper the far end.' :
          'The forward part of the light is placed. Extend it along the ridge, then soften the outer edge.',
        extraActions:lightingActions,
      }),
      stage('blend','Soften the lower edge',{
        zone:path(pose.lower), previewPaint:lowerBlend, mark:path(pose.fadeMark),
        color:paleLowerBlend ? 'light' : 'base', preset:paleLowerBlend ? 'Pale peach transition' : 'Soft skin transition',
        partial:`M${sx-12} ${sy-59} Q${sx+155} ${sy-85} ${sx+170} ${sy+12} Q${sx+116} ${sy+120} ${sx-28} ${sy+120}Z`,
        feather:13,
        copy:paleLowerBlend ? 'Glaze pale peach through the lower turn with light pressure. Stop above the prepared jaw and leave the upper ridge alone.' :
          'With a light touch, glaze the lower boundary where color meets shadow. Work from the outer cheek toward the front. Keep the upper light in place.',
        why:'The values blend as the plane rolls under. The cheekbone stays defined by its brighter top.',
        lookFor:'A continuous turn from light through the middle color into shadow.',
        avoid:'Blending over the top plane or repainting the prepared features.',
        finishedWhen:'The lower edge dissolves into the skin and the cheek still turns clearly in the light.',
        halfway:'The back edge is soft. Carry the blend forward and stop at the edge of the warm middle plane.',
      }),
    ],
    artwork:{crop:pose.crop, transform:mapPose(pose).transform, field, face:path(pose.face), warmthCenter, lightCenter, shadowCenter,
      color:light},
  }
}

const variants = poses.flatMap(pose => lights
  .filter(light => pose.id !== 'side' || light.id !== 'daylight')
  .map(light => makeCheek(pose,light)))
const source = variants.find(item => item.key === 'cheek-quarter-daylight')
const key = 'cheek-checkpoint'
const checkpoint = {...source,key,reference:source.key,checkpoint:true,title:'Cheek checkpoint',
  intro:'Carry one three-quarter cheek through shading, warmth, upper light and the lower blend. Keep the prepared features as landmarks.',
  stages:source.stages.map(stage=>({...stage,id:stage.id.replace(source.key,key)}))}

// The separate study uses the right-hand profile from the approved comparison.
// These coordinates refer to that source sheet, before applying its crop.
const angularPoint = (x,y) => [Math.round(x*.76-477),Math.round(y*.76+15)]
const angularPath = coordinates => coordinates.replace(/(-?\d+) (-?\d+)/g,(_,x,y)=>angularPoint(+x,+y).join(' '))
const angularField = angularPath('M1204 347 C1290 307 1382 242 1499 221 C1592 197 1678 239 1695 300 C1714 361 1663 436 1606 477 C1525 534 1423 569 1324 543 C1280 532 1245 512 1231 466 C1204 435 1179 388 1204 347Z')
const angularContext = full + angularPath('M1204 347 C1179 388 1204 435 1231 466 C1245 512 1280 532 1324 543 C1423 569 1525 534 1606 477 C1663 436 1714 361 1695 300 C1678 239 1592 197 1499 221 C1382 242 1290 307 1204 347Z')
const angularRidge = angularPath('M1217 367 C1302 335 1393 295 1464 260 C1501 244 1539 233 1573 230')
const angularUpperShadow = angularPath('M1230 397 C1305 376 1388 340 1458 308 C1493 292 1537 275 1584 264')
const angularLowerShadow = angularPath('M1293 482 C1386 495 1497 456 1567 409 Q1607 383 1624 350')
const angularShadowMass = angularPath('M1202 404 C1209 386 1263 382 1305 368 C1374 345 1427 318 1485 291 C1529 273 1579 259 1615 263 C1663 272 1683 301 1668 344 C1652 390 1603 431 1556 459 C1498 492 1412 519 1342 504 C1288 492 1231 456 1202 404Z')
const angularCanvas = `<defs><radialGradient id="angular-skin-base">
  <stop stop-color="#fbd1bc" stop-opacity=".76"/>
  <stop offset=".61" stop-color="#fbd1bc" stop-opacity=".74"/>
  <stop offset=".80" stop-color="#fbd1bc" stop-opacity=".46"/>
  <stop offset="1" stop-color="#fbd1bc" stop-opacity="0"/>
</radialGradient></defs>
<rect width="960" height="640" fill="#fee7d8"/>
<ellipse cx="576" cy="328" rx="264" ry="181" transform="rotate(-19 576 328)" fill="url(#angular-skin-base)"/>`
const angularShadowPaint = `<defs>
  <linearGradient id="angular-shadow" x1=".36" y1="0" x2=".71" y2=".87">
    <stop stop-color="#e1a69f" stop-opacity=".54"/>
    <stop offset=".45" stop-color="#e1a69f" stop-opacity=".79"/>
    <stop offset="1" stop-color="#e1a69f" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="angular-shadow-inward" gradientUnits="userSpaceOnUse" x1="430" x2="542" y1="0" y2="0">
    <stop stop-color="white" stop-opacity=".12"/><stop offset="1" stop-color="white"/>
  </linearGradient>
  <mask id="angular-shadow-fade"><rect width="960" height="640" fill="url(#angular-shadow-inward)"/></mask>
  <filter id="angular-dark-edge" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10"/></filter>
</defs><g mask="url(#angular-shadow-fade)"><path d="${angularShadowMass}" fill="url(#angular-shadow)" filter="url(#angular-dark-edge)"/></g>`
const angularLightPaint = `<defs>
  <linearGradient id="angular-ridge-light" x1="0" y1=".55" x2="1" y2=".43">
    <stop stop-color="#ffe6cf" stop-opacity="0"/>
    <stop offset=".34" stop-color="#ffe6cf" stop-opacity=".84"/>
    <stop offset=".72" stop-color="#ffe6cf" stop-opacity=".71"/>
    <stop offset="1" stop-color="#ffe6cf" stop-opacity="0"/>
  </linearGradient>
  <filter id="angular-light-edge" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="10"/></filter>
</defs><path d="${angularPath('M1208 354 C1284 310 1354 278 1414 258 C1465 240 1524 225 1584 232 C1575 254 1518 266 1475 286 C1383 329 1307 357 1232 379 Q1213 381 1208 354Z')}"
  fill="url(#angular-ridge-light)" filter="url(#angular-light-edge)"/>`
const angularKey = 'cheek-male-side-daylight'
const angularStage = (id,title,details) => ({id:angularKey+'-'+id,title,zone:angularField,tool:'soft',size:'large',...details})

const angularCheekStudy = {
  key: angularKey, title: 'Angular cheek · Male profile',
  subject: 'Cheek', unit: 'Face', view: 'Side', gender: 'Male', lighting: 'Daylight',
  intro: 'This model’s cheekbone has a flatter light and a more defined upper shadow edge. Cheek shape varies by individual. Use the ridge in this profile to place the light and soften the shadow below.',
  background: '#fee7d8', authoredStages: true, composeFinal: true,
  preparedBackdrop: angularCanvas, preparedDetail: angularContext, preparedDetailOpacity: .61, preparedDetailFeather: 19,
  base: '#fbd0ba', shadow: '#e1a69f', accent: '#e6afa6', light: '#ffe6cf',
  colorLabels: {base:'Warm peach', shadow:'Muted rose shadow', accent:'Rose midtone', light:'Pale peach light'},
  outline: angularRidge, lines: [angularUpperShadow, angularLowerShadow],
  landmarks: [
    ['Flatter light', 745, 195, ...angularPoint(1451,277)],
    ['Upper shadow edge', 189, 320, ...angularPoint(1326,364)],
    ['Lower turn', 801, 449, ...angularPoint(1481,454)],
  ],
  stages: [
    angularStage('shadow','Set the diagonal shadow',{
      source:false, previewPaint:angularShadowPaint, mark:angularUpperShadow,
      partial:angularPath('M1430 245 C1506 211 1652 213 1713 286 C1698 342 1609 405 1509 423 C1483 396 1450 331 1430 245Z'),
      feather:17, color:'shadow', preset:'Diagonal rose shadow',
      copy:'Lay a broad muted rose shadow just below the ridge. Set its upper edge first, then take the color down into the cheek with lighter pressure.',
      why:'This cheek turns more quickly immediately below the ridge. A clearer upper edge shows that change of plane.',
      lookFor:'A diagonal shadow with a firmer edge at the top and a softer lower half.',
      avoid:'Painting a narrow line or rounding the top into a circle.',
      finishedWhen:'The shadow follows the ridge and fades as it approaches the lower cheek.',
      halfway:'The back half of the shadow sits below the ridge. Carry its upper edge forward, then soften downward.',
    }),
    angularStage('warmth','Glaze the shadow plane',{
      zone:angularPath('M1202 395 C1291 368 1428 313 1510 283 C1571 257 1637 239 1667 269 Q1701 318 1664 373 C1629 425 1567 446 1501 459 C1400 486 1324 470 1275 438 Q1237 384 1202 395Z'),
      mark:angularPath('M1604 302 C1516 329 1433 371 1322 409'),
      partial:angularPath('M1392 258 C1466 229 1597 216 1686 257 Q1712 321 1644 391 C1557 443 1470 427 1410 409Z'),
      feather:17, color:'accent', preset:'Soft rose midtone',
      copy:'Glaze a softer rose inside the shadow. Follow the diagonal and lift before you reach the top edge so it stays clear.',
      why:'A warmer middle lets the shadow turn gradually below its firmer edge.',
      lookFor:'A long rose plane that follows the ridge and fades downward.',
      avoid:'Applying a round flush over the whole cheek.',
      finishedWhen:'The warm midtone joins the shadow and leaves room for a flatter light above.',
      halfway:'The outer part of the shadow is warmer. Carry the color forward inside the shadow plane.',
    }),
    angularStage('light','Lay the flatter ridge light',{
      source:false, previewPaint:angularLightPaint, mark:angularRidge,
      partial:angularPath('M1201 304 C1247 281 1316 266 1377 264 Q1425 291 1404 329 C1367 361 1263 403 1201 405Z'),
      feather:14, color:'light', size:'medium', preset:'Flat pale peach glaze',
      copy:'Lay a broad pale peach pass along the ridge above the shadow. Keep the band flatter and taper its ends. Leave the edge next to the shadow clear.',
      why:'The light plane faces the light more directly before turning into the diagonal shadow.',
      lookFor:'A wide, softly lit plane with a clear turn into the shade below.',
      avoid:'Drawing a thin highlight stripe or softening the whole shadow edge.',
      finishedWhen:'The flat light follows the ridge and the diagonal edge below still reads.',
      halfway:'The front of the ridge catches the light. Continue along the broad plane and taper the far end.',
    }),
    angularStage('blend','Soften the lower edge',{
      zone:angularPath('M1252 439 C1338 449 1401 456 1464 436 C1538 411 1600 373 1644 359 C1657 386 1611 438 1562 465 C1495 515 1383 559 1321 531 C1277 516 1254 481 1252 439Z'),
      mark:angularLowerShadow,
      partial:angularPath('M1439 402 C1513 383 1593 346 1657 349 C1687 404 1615 469 1538 514 Q1478 540 1434 509Z'),
      feather:16, color:'base', preset:'Lower peach transition',
      copy:'Glaze warm peach just along the bottom of the shadow, toward the jaw. Let it fade into the skin while keeping the upper edge and ridge light in place.',
      why:'A soft lower transition keeps the cheek rounded underneath its flatter top.',
      lookFor:'A lower edge that disappears toward the jaw while the upper diagonal stays readable.',
      avoid:'Blending back up across the ridge or repainting the jaw.',
      finishedWhen:'The shadow tapers into the lower cheek and the flatter light above remains clear.',
      halfway:'The back of the lower edge is softer. Continue toward the front with a lighter touch.',
    }),
  ],
}

const angularVariants = malePoses.flatMap(pose => lights
  .filter(light => pose.id !== 'side' || light.id !== 'daylight')
  .map(light => makeCheek(pose,light)))
const angularSource = angularVariants.find(item => item.key === 'cheek-male-quarter-daylight')
const angularCheckpointKey = 'cheek-male-checkpoint'
const angularCheckpoint = {...angularSource,key:angularCheckpointKey,reference:angularSource.key,
  checkpoint:true,title:'Cheek checkpoint · Male',
  intro:'Carry this three-quarter cheek from the defined upper shadow edge through the flatter ridge light. Keep the lower edge soft where the cheek turns toward the jaw.',
  stages:angularSource.stages.map(stage=>({...stage,id:stage.id.replace(angularSource.key,angularCheckpointKey)}))}
export const cheekStudies = [...variants,checkpoint,...angularVariants,angularCheekStudy,angularCheckpoint]
