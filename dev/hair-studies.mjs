const full = 'M0 0H960V640H0Z'
const width = 960
const height = 640
const fill = (d, color, attrs = '') => `<path d="${d}" fill="${color}" ${attrs}/>`
const stroke = (d, color, width, attrs = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"
  stroke-linecap="round" stroke-linejoin="round" ${attrs}/>`

const shortFront = {
  id: 'front', view: 'Front', crop: [42, 29, 356, 349], scale: 1.72, center: [203, 178],
  outline: 'M59 158 C68 174 84 170 98 157 C75 151 72 126 73 102 C85 127 106 103 131 88 Q98 90 99 61 C112 83 139 71 166 60 Q153 54 160 38 C166 57 191 48 211 50 C230 46 251 55 255 76 C285 64 309 84 323 120 Q337 154 347 139 Q346 159 328 163 Q338 180 329 199 L313 178 C316 204 305 225 291 236 Q297 216 288 211 Q279 213 276 247 C280 222 273 205 259 188 Q256 204 247 205 C262 185 263 151 248 142 Q236 132 225 143 C211 128 191 138 187 153 C180 173 182 188 193 203 Q169 190 172 167 C153 186 152 204 162 215 Q143 207 141 215 Q138 233 149 251 Q122 237 119 213 Q110 219 116 234 Q94 225 99 198 Q84 211 86 219 Q70 204 78 179 Q63 177 59 158Z',
  forehead: 'M103 143 Q194 94 285 132 C307 170 308 234 276 280 C254 314 229 333 207 333 C176 334 153 303 133 276 C108 242 99 186 103 143Z',
  ear: 'M112 209 C82 199 102 248 132 269 M295 206 C321 193 303 248 275 270',
  earFill: 'M117 211 C94 202 105 244 129 266 Q120 238 117 211Z M293 206 C315 202 301 245 277 268 Q289 240 293 206Z',
  hairline: 'M137 229 C143 194 164 177 180 162 C187 132 209 130 225 142 C240 130 257 136 260 155 C262 174 269 195 279 214',
  groups: [
    'M223 134 C216 84 157 72 122 101 C103 118 91 128 79 125',
    'M213 135 C180 113 154 124 130 149 C111 168 92 177 77 174',
    'M230 130 C247 99 266 91 287 107 C306 120 312 151 337 155',
    'M237 137 C264 120 272 157 286 174 C296 186 308 191 317 190',
    'M230 129 C238 97 215 61 190 60 Q171 59 158 66',
    'M181 151 C162 162 151 177 145 194 Q140 208 145 222',
  ],
  bands: [
    'M128 109 C151 88 182 85 205 100',
    'M102 154 Q133 132 160 125',
    'M258 108 Q287 104 315 141',
  ],
  edgeBands: ['M110 82 C136 75 164 55 198 55 Q226 53 245 68', 'M271 80 C299 77 316 110 329 137'],
  rimRidges: ['M160 40 Q166 58 198 51 Q220 47 239 58', 'M100 65 C111 86 138 71 162 62', 'M74 106 Q85 126 112 105'],
  rimTips: ['M99 66 Q113 87 138 76', 'M62 160 Q71 173 92 160'],
  details: [
    'M87 160 C110 154 135 122 161 116',
    'M139 183 C154 158 174 147 197 140',
    'M259 124 C280 121 290 143 301 155',
    'M204 62 Q232 63 244 84',
  ],
  points: [[225, 141], [180, 98], [281, 163]],
  intro: 'The crown lifts off-center, and the fringe separates into short, uneven groups.',
  block: 'Lay in the main silhouette. Keep the raised sweep on top and the shorter fringe ends around the forehead.',
  overlap: 'Darken the tucked roots on either side of the part and under the overhanging fringe.',
  group: 'Brush the widest sweep across the crown, then turn two shorter groups down at the temples.',
  highlight: 'Put the broadest light where the crown lifts. Break it into shorter touches as the fringe turns downward.',
}

const shortQuarter = {
  id: 'quarter', view: '¾ front', crop: [396, 30, 706, 345], scale: 1.70, center: [550, 178],
  outline: 'M407 151 Q415 164 435 141 Q420 136 422 97 Q429 117 458 97 L474 84 Q449 81 452 55 Q464 81 496 61 C522 44 555 32 576 50 Q604 42 613 75 C639 62 664 87 676 111 Q689 139 695 131 Q696 147 683 146 Q696 188 677 200 Q681 179 666 165 C669 194 658 219 639 237 Q645 213 631 211 Q612 211 597 245 Q602 218 591 204 Q573 196 569 169 Q565 140 552 137 Q543 132 536 137 Q519 125 504 145 Q492 161 500 192 Q482 184 482 164 Q471 184 481 203 Q470 201 467 190 Q460 217 470 240 Q449 229 445 207 Q430 215 436 229 Q422 214 426 175 Q410 168 407 151Z',
  forehead: 'M447 130 Q512 91 624 140 Q650 176 639 219 C624 273 561 324 521 328 C494 321 470 279 461 250 C446 212 445 176 447 130Z',
  ear: 'M605 234 C623 196 640 213 637 228 Q635 248 615 263',
  hairline: 'M464 215 C465 188 485 169 498 154 C509 131 525 127 537 136 C549 130 564 141 567 157 Q572 194 592 205',
  groups: ['M535 131 C527 87 484 80 448 110 Q434 121 423 113',
    'M527 135 C499 116 464 138 435 163 Q422 172 413 165',
    'M542 132 C562 97 588 85 622 94 Q650 103 674 132',
    'M557 143 C576 127 599 141 613 159 Q642 188 668 179'],
  bands: ['M471 105 Q501 82 524 92', 'M446 155 Q473 135 505 126', 'M576 100 Q611 88 641 110'],
  edgeBands: ['M461 72 C488 73 520 39 549 44 Q569 45 582 62', 'M625 79 Q654 77 675 116'],
  rimRidges: ['M479 71 C507 58 528 38 551 43 Q572 45 581 57', 'M453 57 Q458 80 487 69', 'M423 100 Q432 118 455 101'],
  rimTips: ['M455 64 Q466 81 490 68', 'M410 151 Q419 163 438 145'],
  details: ['M448 175 C472 160 475 138 506 131', 'M530 117 Q540 94 534 81',
    'M567 126 C589 110 610 115 623 127', 'M596 165 Q618 186 643 187'],
  points: [[537, 135], [492, 88], [599, 176]],
  intro: 'The near side spreads wider, while the far fringe wraps quickly out of view.',
  block: 'Keep the near crown broad, tuck the far side in, and leave a small opening at the hairline.',
  overlap: 'Shade behind the forward sweep. Keep the deepest brown under the compact side groups.',
  group: 'Lift the front sweep over the part, then wrap the longer side group back around the head.',
  highlight: 'Light the crown where it lifts, and use a shorter broken light on the narrower front sweep.',
}

const shortSide = {
  id: 'side', view: 'Side', crop: [734, 27, 1053, 344], scale: 1.72, center: [892, 178],
  outline: 'M741 165 Q748 176 754 155 Q750 130 757 112 Q767 91 802 81 Q790 79 793 54 Q803 73 841 57 C874 39 903 34 929 52 Q949 50 955 78 C987 72 1015 103 1025 124 Q1033 142 1044 137 Q1039 153 1018 149 Q1040 177 1026 205 Q1024 184 1014 177 C1015 217 994 245 977 269 Q965 288 955 307 Q934 293 928 269 Q923 243 916 224 Q909 209 899 215 C885 219 881 239 870 245 Q876 226 865 214 Q846 209 837 195 C824 176 827 145 814 136 Q797 130 790 151 C782 180 784 196 796 213 Q773 209 767 185 Q756 184 758 167 Q750 175 741 165Z',
  forehead: 'M777 130 C818 111 867 129 906 158 L920 238 Q906 278 857 321 Q823 340 801 320 C777 287 772 240 782 217 Q787 186 777 130Z',
  ear: 'M881 240 Q898 204 913 219 C930 236 912 265 892 273',
  hairline: 'M783 206 C782 179 784 153 795 141 C806 131 817 133 823 151 C824 175 829 193 847 206 Q865 216 874 232',
  groups: ['M814 131 C822 91 785 85 760 109', 'M829 132 C865 94 904 101 935 118 Q978 144 1006 144',
    'M827 140 C843 172 894 184 938 165 Q969 162 993 180', 'M900 205 Q949 191 977 232 Q973 258 950 283'],
  bands: ['M763 105 Q791 90 813 107', 'M848 83 Q883 66 920 80', 'M860 152 Q894 173 932 159'],
  edgeBands: ['M804 68 C842 69 875 36 909 48 Q935 56 940 72', 'M986 101 Q1006 115 1026 140'],
  rimRidges: ['M798 60 Q809 80 846 56 Q884 36 909 46', 'M755 122 Q761 94 798 83'],
  rimTips: ['M794 57 Q804 77 830 65', 'M746 169 Q758 164 757 142'],
  details: ['M787 140 Q773 160 781 190', 'M833 143 Q853 171 896 172',
    'M876 110 Q917 109 948 138', 'M930 226 Q943 246 941 268'],
  points: [[814, 136], [875, 80], [905, 187]],
  intro: 'The forehead is a narrow strip in profile. Most of the haircut turns back from the fringe toward the nape.',
  block: 'Place the forward fringe first, then carry the larger volume around the back and taper at the nape.',
  overlap: 'Shade behind the lifted fringe and where the back groups tuck under the swept side.',
  group: 'Keep the front turn short and make the side group a longer sweep that bends back around the skull.',
  highlight: 'Break the copper light over the front lift and the longer side group. Keep the nape subdued.',
}

const shortAbove = {
  id: 'above', view: 'Above', crop: [1082, 47, 1392, 351], scale: 1.70, center: [1237, 196],
  outline: 'M1096 173 Q1105 186 1121 175 Q1105 158 1111 131 Q1119 145 1134 133 Q1122 123 1129 103 Q1137 118 1155 98 Q1154 86 1174 81 Q1177 58 1209 62 Q1199 63 1191 74 Q1216 66 1242 73 Q1267 51 1286 74 Q1311 68 1312 95 Q1332 98 1329 84 Q1343 99 1324 111 Q1361 121 1360 153 Q1367 151 1368 134 Q1379 157 1358 180 Q1378 184 1380 171 Q1386 201 1365 213 Q1360 233 1345 245 Q1350 249 1358 242 Q1351 260 1336 265 Q1320 287 1298 298 Q1304 278 1293 258 Q1277 231 1255 240 Q1238 235 1224 251 Q1208 272 1219 295 Q1202 284 1200 271 Q1193 279 1209 301 Q1190 297 1178 277 Q1176 290 1186 301 Q1172 297 1165 285 Q1148 286 1146 265 Q1126 263 1125 251 Q1106 245 1102 216 Q1110 227 1124 221 Q1095 205 1096 173Z',
  forehead: 'M1153 205 Q1233 168 1317 204 Q1322 254 1305 290 Q1274 343 1238 349 C1208 346 1174 322 1157 280 Q1147 242 1153 205Z',
  hairline: 'M1193 279 Q1202 248 1227 240 Q1243 235 1255 240 C1275 230 1294 242 1299 270',
  groups: ['M1253 230 C1251 180 1203 157 1165 181 Q1125 202 1109 195',
    'M1254 222 C1256 158 1209 118 1161 145 Q1129 169 1113 155',
    'M1258 230 C1276 195 1307 177 1357 194', 'M1255 216 C1276 162 1307 139 1359 162'],
  bands: ['M1147 179 Q1193 147 1228 178', 'M1158 130 Q1198 105 1233 139', 'M1275 184 Q1303 150 1341 164'],
  edgeBands: ['M1131 117 C1165 79 1204 64 1237 76', 'M1290 73 Q1330 101 1344 131'],
  rimRidges: ['M1164 93 C1173 84 1178 79 1189 75 Q1201 67 1224 70', 'M1130 105 Q1129 119 1152 102', 'M1110 133 Q1110 151 1134 135'],
  rimTips: ['M1098 175 Q1107 193 1130 180', 'M1110 135 Q1115 151 1136 137'],
  details: ['M1134 208 Q1173 194 1195 197', 'M1182 160 Q1219 151 1241 183',
    'M1264 207 Q1291 176 1316 178', 'M1265 136 Q1284 104 1305 109'],
  points: [[1255, 239], [1204, 117], [1322, 191]],
  intro: 'From above the crown takes up most of the view. The forehead shows under the shorter fringe.',
  block: 'Set a wide crown and a short opening below it. Keep the highest clumps spread across the skull.',
  overlap: 'Darken the part and the joins where the waves stack above the shortened fringe.',
  group: 'Paint the clumps as overlapping crosswise curves. Turn them back into the crown before they meet the part.',
  highlight: 'Use broken lights across the raised crosswise bends, with a darker break at the part.',
}

const shortBack = {
  id: 'back', view: 'Back', crop: [1428, 27, 1735, 340], scale: 1.73, center: [1580, 180],
  outline: 'M1441 149 Q1453 159 1467 145 Q1472 110 1494 99 Q1494 90 1516 86 Q1532 67 1553 59 Q1571 32 1596 42 Q1580 43 1569 58 C1586 46 1608 51 1626 60 Q1667 86 1678 56 Q1688 76 1660 86 Q1695 115 1708 95 Q1712 115 1691 121 Q1712 149 1720 137 Q1713 155 1698 151 Q1721 170 1711 195 Q1708 177 1700 172 Q1708 215 1682 238 Q1687 221 1682 216 Q1670 248 1647 270 Q1627 289 1621 309 L1614 299 Q1600 316 1595 318 L1597 308 L1580 323 Q1576 317 1565 306 L1563 319 Q1552 310 1549 299 L1543 310 Q1537 287 1519 270 Q1495 256 1482 219 Q1478 222 1481 237 Q1460 217 1466 185 Q1453 193 1455 205 Q1440 189 1455 164 Q1444 163 1441 149Z',
  ear: 'M1483 221 Q1492 253 1519 270 M1680 215 Q1674 246 1648 270 M1518 268 Q1542 288 1542 318 M1647 269 Q1627 286 1620 320',
  groups: ['M1555 101 C1518 101 1491 135 1483 174 Q1477 195 1487 213',
    'M1559 103 C1524 132 1532 189 1573 208 Q1581 214 1596 215',
    'M1561 101 C1601 108 1633 142 1625 178 Q1620 201 1609 213',
    'M1589 223 Q1607 245 1585 269 Q1575 286 1580 302'],
  bands: ['M1486 134 Q1509 108 1532 106', 'M1545 123 Q1541 172 1567 191', 'M1590 117 Q1622 145 1617 177'],
  edgeBands: ['M1471 130 Q1493 94 1530 87 Q1547 84 1567 60', 'M1622 64 Q1654 79 1675 78'],
  rimRidges: ['M1537 78 C1543 51 1568 39 1589 42', 'M1475 116 Q1496 91 1522 87', 'M1443 149 Q1454 161 1475 143'],
  rimTips: ['M1444 151 Q1458 165 1480 143', 'M1482 199 Q1480 219 1488 231'],
  details: ['M1504 158 Q1496 194 1516 213', 'M1558 116 C1550 146 1562 169 1577 179',
    'M1618 121 Q1637 151 1635 175', 'M1552 222 Q1555 251 1580 273'],
  points: [[1559, 102], [1514, 116], [1617, 213]],
  intro: 'The crown gives the rear groups a shared starting point, and the clumps narrow down toward the nape.',
  block: 'Block the round rear mass. Taper the lower silhouette into uneven ends at the nape.',
  overlap: 'Shade under the crown whorl and between the lower groups that tuck inward at the nape.',
  group: 'Turn the short clumps around the crown and overlap their narrower ends down the back.',
  highlight: 'Put short broken lights on the round outer crown groups. Let them narrow and soften toward the nape.',
}

const longFront = {
  id: 'front', view: 'Front', crop: [31, 402, 361, 849], scale: 1.27, center: [197, 626],
  outline: 'M204 417 C178 403 148 428 133 451 C112 477 111 525 91 553 Q58 581 80 609 Q111 631 72 660 C43 683 33 708 46 728 Q60 747 76 752 C100 769 94 787 66 789 Q73 815 108 808 Q95 813 98 820 Q124 837 145 830 L140 839 Q169 842 183 811 C197 780 178 755 171 725 C162 700 179 672 180 646 Q176 625 170 610 C151 590 142 564 149 532 Q157 497 169 484 C180 474 193 474 204 478 C214 473 230 478 237 489 C250 513 249 548 264 563 C262 583 249 610 240 622 Q229 651 238 680 C248 710 235 735 225 758 Q208 799 234 823 Q267 848 293 823 Q269 830 264 812 Q308 828 326 795 Q313 809 302 790 Q288 774 319 754 C344 740 357 722 349 700 C343 681 325 667 309 653 Q296 633 314 610 Q338 581 314 557 C293 532 292 510 278 474 Q252 408 204 417Z',
  forehead: 'M142 472 Q196 430 255 471 C276 515 274 570 254 597 Q241 625 207 641 Q182 641 163 611 C149 590 132 539 142 472Z',
  ear: 'M144 552 Q128 547 140 575 M263 550 Q278 552 268 577',
  hairline: 'M143 556 C153 533 156 504 169 486 Q184 467 203 477 Q220 468 236 487 C249 506 252 542 265 558',
  groups: ['M203 473 C180 430 141 473 131 519 Q119 550 97 567',
    'M126 554 C100 575 117 607 108 632 C97 667 54 685 58 717 Q69 746 102 759',
    'M206 474 C234 432 263 477 274 519 C285 551 313 559 313 593',
    'M280 563 C305 612 278 635 302 662 C331 693 334 717 306 747 Q280 767 278 792',
    'M151 599 C171 655 135 691 151 730 Q174 771 171 797'],
  bands: ['M131 503 Q146 460 182 445', 'M73 687 Q99 658 120 638', 'M282 534 Q295 559 309 576', 'M309 681 Q334 706 314 733'],
  edgeBands: ['M91 555 C118 522 116 477 150 446 Q170 425 194 421', 'M299 550 Q336 576 321 604'],
  lowerEdgeBands: ['M66 682 Q85 662 103 651', 'M317 676 Q341 695 339 713'],
  rimRidges: ['M145 446 C164 422 184 412 201 418', 'M88 559 C106 539 113 513 119 489'],
  rimTips: ['M77 574 Q72 594 89 611', 'M52 687 Q68 668 88 656', 'M65 790 Q73 807 97 802'],
  details: ['M119 566 Q102 581 107 607', 'M137 638 C128 676 99 694 104 720',
    'M266 501 Q275 532 288 545', 'M258 691 Q249 729 235 758', 'M299 680 Q317 700 315 716'],
  points: [[204, 475], [158, 459], [287, 631]],
  intro: 'Two long sections frame the hairline. Each wave bends outward, narrows, then turns back toward the neck.',
  block: 'Set the full height from part to tips. Preserve the opening between the two long groups.',
  overlap: 'Put the deepest brown just inside the face opening and below each outer wave where a lock passes behind.',
  group: 'Use long S-shaped brush passes on both sides. Widen each pass at the outward bend, then taper into the return.',
  highlight: 'Place a broad flash on a raised wave. Break the light after the bend and use a smaller flash on the next turn.',
}

const longQuarter = {
  id: 'quarter', view: '¾ front', crop: [393, 400, 711, 852], scale: 1.27, center: [550, 625],
  outline: 'M490 421 C455 429 434 456 420 489 Q404 528 410 558 Q418 581 433 591 Q450 618 426 640 C401 664 398 689 418 709 C438 725 447 740 441 754 Q436 776 415 760 Q418 783 441 779 Q450 781 441 791 Q429 808 454 826 Q442 807 462 792 Q480 781 487 763 C493 796 524 814 494 828 Q510 850 538 833 Q558 823 565 799 Q568 828 601 836 Q619 840 628 831 Q610 832 605 816 Q630 834 648 815 Q629 819 627 805 C633 788 657 782 672 775 C691 763 707 746 700 724 Q696 704 675 686 Q645 662 672 630 Q687 603 665 578 Q641 547 637 516 C626 466 606 427 568 417 Q548 411 530 413 Q513 407 490 421Z M447 524 C450 495 466 467 489 474 Q512 466 516 489 C518 524 534 553 563 568 C563 589 543 609 516 622 Q493 633 482 626 C462 614 447 576 447 524Z',
  forehead: 'M433 490 Q454 442 494 453 C523 463 511 519 548 552 Q573 573 558 601 Q526 628 491 631 C463 615 447 579 442 548 Q435 519 433 490Z',
  hairline: 'M449 534 C446 495 465 466 489 473 Q513 465 517 490 C520 529 538 549 559 565',
  groups: ['M486 470 C465 443 436 472 428 515 Q421 548 430 568',
    'M490 470 C521 428 556 449 576 492 C595 542 644 549 635 610',
    'M580 566 C605 602 571 640 531 674 C492 707 491 742 527 773 Q552 801 529 828',
    'M620 581 Q651 622 635 655 C623 690 682 710 676 754 Q666 779 639 788',
    'M462 588 C489 645 447 653 439 689 Q432 710 462 747'],
  bands: ['M441 478 Q456 449 480 443', 'M527 464 C546 470 565 500 573 515', 'M524 681 Q551 654 567 627', 'M641 698 Q668 720 662 744'],
  edgeBands: ['M417 536 Q421 481 455 448 Q482 421 517 420', 'M578 427 Q618 463 630 509'],
  lowerEdgeBands: ['M414 684 Q417 655 440 639', 'M655 686 Q682 708 681 728'],
  rimRidges: ['M457 446 C477 426 495 420 519 416', 'M416 533 Q420 488 441 464'],
  rimTips: ['M411 555 Q414 579 437 594', 'M411 673 Q414 655 434 641', 'M414 760 Q419 779 441 774'],
  exclude: 'M446 524 C447 488 471 464 489 474 Q512 466 515 489 C517 528 536 553 563 566 C566 594 547 617 532 638 C525 648 521 657 516 662 Q521 647 513 632 Q496 633 482 627 C463 616 446 569 446 524Z',
  details: ['M474 476 Q461 492 456 514', 'M542 508 Q557 543 587 551',
    'M565 605 Q558 630 529 651', 'M508 692 Q488 728 519 757', 'M619 726 Q630 757 602 787'],
  points: [[490, 473], [540, 448], [589, 595]],
  intro: 'The near wave is broad and overlaps the smaller far group. The forehead opening sits left of center.',
  block: 'Block the wider near mass first. Leave the narrow far lock and forehead opening clear.',
  overlap: 'Shade inside the far curtain and behind the near S-turn where the next locks pass underneath.',
  group: 'Turn the broad wave forward around the part, then carry it down into the longer return at the tips.',
  highlight: 'Give the broad near bend the largest highlight. Keep the farther wave broken and softer.',
}

const longSide = {
  id: 'side', view: 'Side', crop: [744, 402, 1040, 851], scale: 1.27, center: [894, 625],
  outline: 'M785 433 Q751 454 753 504 Q753 533 776 544 Q756 508 785 480 Q790 473 795 468 C796 507 814 543 848 557 Q858 587 844 620 C830 652 784 683 775 714 C766 743 792 755 808 768 Q828 789 813 808 Q800 821 786 798 Q782 816 798 825 Q817 833 837 825 Q827 833 838 839 Q861 844 884 831 L880 839 Q912 843 929 819 Q935 831 951 837 Q942 830 949 821 Q989 825 1008 793 Q1020 771 1009 747 C1041 728 1041 689 1017 666 Q996 643 1009 617 Q1028 588 1005 561 C983 536 980 506 976 482 Q961 419 906 414 C862 405 829 415 809 426 Q797 422 785 433Z',
  forehead: 'M777 456 Q793 434 804 452 Q806 506 833 536 Q855 562 855 586 Q843 614 805 628 Q781 611 776 577 Q768 561 777 542 Q785 520 772 488 Q770 465 777 456Z',
  ear: 'M835 548 Q851 547 857 562 Q856 579 845 591',
  hairline: 'M774 535 C770 512 765 490 781 464 Q792 448 799 468 C802 512 818 541 846 558',
  groups: ['M794 455 C805 424 853 432 876 456 Q910 488 934 521',
    'M799 461 C805 507 835 529 872 539 Q923 553 944 598',
    'M859 558 C898 589 867 646 823 680 C790 712 803 744 842 764 Q876 791 848 823',
    'M938 516 Q973 561 967 616 C961 660 1001 681 1006 714 Q1004 747 974 766',
    'M932 610 C929 660 875 677 876 726 Q884 766 913 779 Q937 803 913 827'],
  bands: ['M801 451 Q825 436 847 450', 'M831 503 Q847 523 876 532', 'M827 689 Q850 667 863 643', 'M958 663 Q986 682 991 713'],
  edgeBands: ['M763 510 Q749 458 792 436 Q818 424 846 426', 'M913 421 Q958 442 972 485'],
  lowerEdgeBands: ['M784 713 Q796 687 824 670', 'M989 674 Q1013 695 1016 715'],
  rimRidges: ['M759 473 Q778 432 808 429 Q830 420 844 420', 'M855 416 Q879 410 910 416'],
  rimTips: ['M756 499 Q754 520 771 535', 'M777 709 Q785 688 806 671', 'M787 803 Q796 818 819 816'],
  details: ['M813 485 Q818 514 850 529', 'M953 495 Q971 547 977 580', 'M861 622 Q853 653 820 676',
    'M831 733 Q849 755 871 761', 'M937 706 Q930 735 950 758'],
  points: [[795, 454], [857, 438], [900, 560]],
  intro: 'The far side is hidden in profile. The visible wave falls over the side before turning back into the longer lengths.',
  block: 'Keep the forehead opening narrow and place the large mass behind it. Give the tips different lengths.',
  overlap: 'Shade just behind the front curtain and under the waves that fold back against the deeper lengths.',
  group: 'Carry the longest brush pass from the crown over the temple, then turn it back in an S-curve below.',
  highlight: 'Break the light across the forward bend and the lower return. Keep the long inside fold darker.',
}

const longAbove = {
  id: 'above', view: 'Above', crop: [1070, 436, 1395, 820], scale: 1.45, center: [1231, 626],
  outline: 'M1232 450 C1213 439 1185 454 1167 468 Q1144 487 1131 517 Q1093 541 1087 577 Q1085 604 1097 624 C1068 652 1074 687 1102 699 Q1090 715 1106 734 Q1120 751 1141 749 C1154 754 1165 771 1148 775 Q1137 778 1130 765 Q1131 784 1154 787 Q1168 789 1183 780 Q1178 795 1162 797 Q1184 815 1214 794 Q1228 782 1235 767 Q1243 795 1268 806 Q1293 815 1301 798 Q1288 803 1280 793 Q1269 781 1288 771 Q1318 798 1332 777 Q1311 780 1310 764 Q1327 775 1347 760 Q1354 751 1353 743 Q1339 766 1327 745 Q1317 725 1350 712 C1388 688 1392 659 1370 628 Q1365 620 1359 616 Q1380 582 1358 552 Q1349 538 1337 530 C1322 488 1292 458 1263 452 Q1245 442 1232 450Z M1179 651 C1193 622 1208 602 1236 613 Q1262 601 1280 638 Q1291 657 1282 665 C1263 682 1248 695 1229 695 Q1205 692 1179 651Z',
  forehead: 'M1170 626 Q1200 582 1235 601 Q1270 582 1294 635 Q1300 657 1272 675 C1249 696 1236 700 1225 694 Q1194 682 1178 659Z',
  hairline: 'M1179 650 Q1193 620 1215 612 Q1226 608 1236 613 Q1254 603 1268 624 Q1280 638 1290 653',
  groups: ['M1236 601 C1215 550 1176 570 1144 605 Q1117 640 1091 632',
    'M1236 585 C1225 529 1178 526 1149 562 Q1119 594 1103 589',
    'M1239 603 C1264 553 1302 580 1328 611 Q1347 638 1371 627',
    'M1243 585 Q1258 532 1296 548 Q1334 572 1356 592',
    'M1196 682 C1183 712 1229 734 1212 771 Q1203 791 1189 795',
    'M1273 677 C1279 716 1246 740 1262 773 Q1269 786 1286 794'],
  bands: ['M1145 591 Q1170 558 1208 559', 'M1172 513 Q1200 490 1224 515', 'M1261 550 Q1290 534 1319 566', 'M1308 691 Q1345 675 1342 653'],
  edgeBands: ['M1095 577 Q1108 543 1144 515 Q1164 479 1197 463', 'M1276 460 Q1324 491 1339 534'],
  lowerEdgeBands: ['M1091 672 Q1094 688 1125 700', 'M1325 702 Q1354 686 1369 669'],
  rimRidges: ['M1145 502 Q1168 463 1206 452', 'M1091 571 Q1110 542 1132 522'],
  rimTips: ['M1095 612 Q1095 625 1110 637', 'M1084 663 Q1086 686 1105 700', 'M1134 771 Q1141 781 1158 778'],
  details: ['M1139 605 Q1160 587 1182 581', 'M1157 535 Q1191 512 1218 534',
    'M1247 581 Q1267 551 1291 553', 'M1266 686 Q1272 719 1252 743', 'M1205 700 Q1222 734 1215 757'],
  points: [[1236, 612], [1196, 500], [1301, 609]],
  intro: 'Seen from above, the part and crown dominate. The lower waves tuck around a small forehead opening.',
  block: 'Keep the crown wide and the forehead opening small. Mass the shortened lengths under the outer crown.',
  overlap: 'Deepen the center part and the recess under the lifted crown where the lengths curl back.',
  group: 'Work in arcs across the crown. Shorten the S-curves below it so the downward tilt remains clear.',
  highlight: 'Place broken lights across the crown bends, with smaller lights on the tucked lower arcs.',
}

const longBack = {
  id: 'back', view: 'Back', crop: [1407, 401, 1763, 851], scale: 1.27, center: [1582, 625],
  outline: 'M1580 417 C1551 402 1518 433 1505 458 C1493 483 1490 512 1479 545 Q1467 574 1485 592 C1473 620 1429 632 1419 659 Q1409 679 1424 696 C1430 714 1446 723 1458 733 Q1476 757 1455 769 Q1442 773 1434 750 Q1428 772 1448 781 Q1457 789 1472 783 Q1458 794 1470 806 Q1483 819 1499 819 Q1478 804 1492 786 Q1497 815 1526 825 L1514 816 Q1530 833 1556 833 Q1574 836 1582 828 Q1600 843 1627 833 Q1608 831 1606 820 Q1631 837 1651 827 Q1667 822 1674 810 Q1654 819 1649 804 Q1677 822 1698 811 Q1709 805 1714 794 Q1695 807 1682 792 Q1671 780 1689 765 C1717 747 1741 735 1747 707 Q1755 677 1721 650 Q1696 633 1680 607 C1690 586 1707 569 1695 544 Q1670 512 1661 475 C1651 440 1621 405 1580 417Z',
  groups: ['M1577 421 C1535 437 1532 484 1521 527 C1510 576 1479 610 1451 635',
    'M1578 424 C1606 468 1561 537 1572 591 C1581 639 1650 654 1658 707 Q1666 750 1619 790',
    'M1595 427 C1646 455 1627 512 1649 571 C1662 618 1715 645 1724 693 Q1730 717 1706 742',
    'M1508 586 C1457 629 1457 676 1492 715 C1525 750 1533 771 1507 810',
    'M1558 583 C1509 635 1527 676 1564 709 C1602 742 1604 787 1565 816'],
  bands: ['M1507 499 Q1518 454 1553 435', 'M1574 480 Q1580 447 1587 436', 'M1605 638 Q1642 659 1652 688', 'M1472 667 Q1476 697 1501 719'],
  edgeBands: ['M1491 537 C1507 494 1505 451 1546 429', 'M1635 449 Q1658 474 1665 508'],
  lowerEdgeBands: ['M1425 678 Q1430 650 1461 633', 'M1686 650 Q1711 669 1728 694'],
  rimRidges: ['M1517 449 C1530 430 1552 410 1577 418', 'M1481 548 Q1497 516 1504 480'],
  rimTips: ['M1476 552 Q1470 578 1486 589', 'M1421 668 Q1430 641 1454 626', 'M1435 755 Q1441 772 1460 771'],
  details: ['M1539 467 Q1525 505 1525 538', 'M1590 467 Q1588 509 1576 551',
    'M1514 614 C1502 654 1520 670 1536 689', 'M1665 641 Q1693 656 1704 690', 'M1585 747 Q1603 788 1575 811'],
  points: [[1580, 422], [1539, 464], [1582, 628]],
  intro: 'From the back, the crown feeds into several long waves without a forehead opening.',
  block: 'Place one broad waterfall of hair from crown to tips. Keep the tips uneven and leave small gaps where they curl.',
  overlap: 'Darken the recess between the inner waves. Let the deepest brown follow their bends down the length.',
  group: 'Pull long S-curves from the crown into the ends. Vary the widths as neighboring waves pass over and under.',
  highlight: 'Catch short flashes where the larger waves face the light. Break them between the crown and the lower bends.',
}

const oldShortSweep = {
  ...shortQuarter,
  view: 'Three-quarter', crop: [228, 0, 747, 393], scale: .93, center: [485, 249],
  outline: 'M241 212 Q259 230 291 207 Q264 204 262 183 Q267 164 284 160 Q258 159 251 117 Q268 146 313 117 L351 92 Q307 83 310 42 Q321 76 383 61 L410 41 Q393 41 378 20 Q397 40 444 22 C478 12 519 11 547 34 Q569 42 568 67 Q578 42 550 19 Q520 6 523 7 Q575 9 592 46 Q599 60 597 72 C633 51 666 69 678 100 Q701 128 709 157 Q720 189 738 166 Q737 194 707 197 Q727 235 710 270 Q713 246 701 235 Q704 276 682 306 Q676 316 665 318 Q666 292 652 290 Q629 294 616 325 Q606 341 595 352 Q611 316 596 281 Q583 272 569 246 Q560 264 546 273 Q567 250 570 225 Q578 188 553 181 Q531 174 522 186 C503 168 471 170 453 189 Q439 214 442 246 Q444 263 455 272 Q434 255 431 245 Q421 274 435 289 Q412 271 409 253 Q389 266 375 280 Q366 306 390 317 Q369 315 359 300 Q346 321 374 337 Q352 333 339 313 L328 330 Q316 321 315 300 L311 318 Q291 309 300 280 Q284 290 286 300 Q268 278 276 251 L265 268 Q253 251 271 230 Q252 231 241 212Z',
  forehead: 'M318 240 C346 164 460 130 529 152 Q592 163 624 236 Q642 281 621 341 Q582 422 484 446 Q405 431 359 379 Q325 343 318 240Z',
  ear: 'M613 334 Q632 290 650 291 Q668 294 663 322 Q659 350 637 364',
  exclude: 'M609 341 Q623 304 646 295 Q670 303 658 330 Q650 361 626 365Z',
  hairline: 'M338 301 C370 291 410 234 445 193 C464 169 495 168 522 186 C543 169 561 179 568 195 Q582 253 599 277',
  groups: ['M521 182 C510 104 450 66 386 103 Q323 142 271 137',
    'M513 183 C477 129 421 157 374 208 Q332 253 279 250',
    'M528 182 C559 131 605 119 641 153 Q677 194 721 187',
    'M551 178 C583 195 589 250 643 271 Q671 282 689 255'],
  bands: ['M350 116 Q409 75 457 81', 'M373 184 Q417 136 468 143', 'M560 144 Q617 135 650 176'],
  edgeBands: ['M312 62 C349 77 422 18 478 23 Q509 24 543 42', 'M609 73 Q671 79 696 131'],
  details: ['M357 256 Q399 220 423 190', 'M470 129 Q503 138 516 170',
    'M590 151 Q636 158 660 188', 'M589 237 Q613 271 642 270'],
  points: [[522, 184], [458, 77], [600, 224]],
  intro: 'Group the crown and short sides, then taper the fringe around the forehead.',
}
const lights = [
  {id: 'daylight', title: 'Daylight', background: '#fee9da', base: '#844936', shadow: '#532d2c', group: '#a15943',
    light: '#eca57a', accent: '#50292c', skin: '#f4bda7', cast: '#ba7770', pink: null},
  {id: 'side-light', title: 'Side light', background: '#493238', base: '#623d44', shadow: '#3b2535', group: '#ad6b55',
    light: '#edac73', accent: '#3c2638', skin: '#a97673', cast: '#754658', pink: null},
  {id: 'rim-light', title: 'Rim light', background: '#302538', base: '#3c252a', shadow: '#241921', group: '#5f3d39',
    light: '#ffd08a', spill: '#bf7545', accent: '#271b23', skin: '#765662', cast: '#54374e', pink: null},
  {id: 'neon', title: 'Neon', background: '#26203b', base: '#46354d', shadow: '#241d34', group: '#685263',
    light: '#73bce4', accent: '#281e35', skin: '#8a6483', cast: '#503756', pink: '#d874aa',
    blueBounce: '#466d9a', pinkBounce: '#8e466e'},
]

const point = (pose, x, y) => [
  Math.round(width / 2 + (x - pose.center[0]) * pose.scale),
  Math.round(height / 2 + (y - pose.center[1]) * pose.scale),
]
const mapped = (pose, d) => d.replace(/(-?[0-9]+) (-?[0-9]+)/g, (_, x, y) => point(pose, +x, +y).join(' '))
const posePaths = (pose, paths) => paths.map(path => mapped(pose, path))
const part = x => `M0 0H${x} Q${x + 43} 316 ${x + 14} 640H0Z`

export function hairArtwork(pose, light) {
  const outline = mapped(pose, pose.outline)
  const hairline = pose.hairline ? mapped(pose, pose.hairline) : ''
  const bands = posePaths(pose, pose.bands)
  const edges = posePaths(pose, pose.edgeBands)
  const lowerEdges = posePaths(pose, pose.lowerEdgeBands ?? [])
  const groups = posePaths(pose, pose.groups)
  const details = posePaths(pose, pose.details)
  const rim = light.id === 'rim-light'
  const rimRidges = rim ? posePaths(pose, pose.rimRidges) : []
  const rimTips = rim ? posePaths(pose, pose.rimTips) : []
  const neon = light.id === 'neon'
  const strandColor = rim || neon ? light.group : light.light
  const background = fill(full, light.background)
  const forehead = pose.forehead ? mapped(pose, pose.forehead) : ''
  const fade = pose.forehead ? `<defs><linearGradient id="hair-skin-fade" gradientUnits="userSpaceOnUse" x1="0" x2="0"
    y1="${point(pose, 0, pose.center[1] - 38)[1]}" y2="${point(pose, 0, pose.center[1] + 123)[1]}">
    <stop stop-color="${light.skin}" stop-opacity=".48"/><stop offset=".64" stop-color="${light.skin}" stop-opacity=".22"/>
    <stop offset="1" stop-color="${light.skin}" stop-opacity="0"/></linearGradient></defs>` : ''
  const prepareSkin = forehead ? `<defs><filter id="hair-prepared-soft" x="0" y="0" width="960" height="640"
    filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="8"/></filter></defs>
    ${fill(forehead, 'url(#hair-skin-fade)', 'filter="url(#hair-prepared-soft)"')}` : ''
  const backdrop = background + fade + prepareSkin +
    (pose.earFill ? fill(mapped(pose, pose.earFill), light.skin, 'opacity=".18"') : '') +
    (pose.ear ? stroke(mapped(pose, pose.ear), light.cast, 2.2, 'opacity=".19"') : '')
  const defs = `<defs><clipPath id="hair-outline">${fill(outline, 'white')}</clipPath>
    <filter id="hair-soft" x="0" y="0" width="960" height="640" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="5"/></filter>
    <linearGradient id="strand-dark"><stop stop-color="${light.accent}" stop-opacity="0"/>
    <stop offset=".44" stop-color="${light.accent}" stop-opacity=".90"/>
    <stop offset="1" stop-color="${light.accent}" stop-opacity="0"/></linearGradient>
    <linearGradient id="strand-light"><stop stop-color="${strandColor}" stop-opacity="0"/>
    <stop offset=".49" stop-color="${strandColor}" stop-opacity=".72"/>
    <stop offset="1" stop-color="${strandColor}" stop-opacity="0"/></linearGradient>
  </defs>`
  const cast = hairline ? stroke(hairline, light.cast, 16, 'filter="url(#hair-soft)" opacity=".46"') : ''
  const strand = details.at(-1)
  const darkStrands = details.slice(0, -1)
  const accent = defs + `<g clip-path="url(#hair-outline)">${darkStrands.map(d => stroke(d, 'url(#strand-dark)', 3.3)).join('')}
    ${stroke(strand, 'url(#strand-light)', 2.7)}</g>`
  return {backdrop, outline, forehead, exclude: pose.exclude && mapped(pose, pose.exclude), hairline, groups, bands, edges, lowerEdges, rimRidges, rimTips,
    darkStrands, strand, cast: defs + cast, accent}
}

function createHair(pose, light, hairLength, checkpoint = false) {
  const prefix = 'hair-' + hairLength.toLowerCase()
  const regularKey = `${prefix}-${pose.id}-${light.id}`
  const key = checkpoint ? prefix + '-checkpoint' : regularKey
  const {backdrop, outline, hairline, groups, bands, edges, lowerEdges, rimRidges, rimTips, darkStrands, strand} = hairArtwork(pose, light)
  const rim = light.id === 'rim-light'
  const neon = light.id === 'neon'
  const names = {
    base: rim ? 'Auburn base' : neon ? 'Violet brown' : 'Chestnut base', shadow: neon ? 'Deep violet' : 'Deep wine brown',
    light: rim ? 'Pale amber rim' : neon ? 'Blue light' : 'Copper light',
    accent: neon ? 'Dark violet strand' : 'Dark plum strand',
  }
  const long = hairLength === 'Long'
  const reflectionActions = [
    ...(rim ? [{title: 'Catch the exposed edges', mark: rimRidges, tool: 'soft', size: 'small', diameter: 6,
      preset: 'Fine amber edge', color: 'light',
      copy: 'Touch pale amber to the few edges that face the light from behind and above left. Lift when an overlapping lock blocks it.'}] : []),
    ...(neon ? [{title: 'Glaze magenta on the right locks', mark: [edges[1], bands.at(-1)], tool: 'soft', size: 'medium',
      preset: 'Magenta light', color: 'pink', copy: 'Glaze magenta into the raised locks on the right. Let their lower edges roll into deeper plum.'},
    {title: 'Tint the cooler shadow turns', mark: groups[1], tool: 'soft', size: 'medium',
      preset: 'Muted blue bounce', color: 'blue-bounce',
      copy: 'Blend a little muted blue into the shadow turns near the blue light. Keep the innermost overlaps dark.'},
    {title: 'Tint the warmer shadow turns', mark: groups.at(-1), tool: 'soft', size: 'medium',
      preset: 'Muted plum bounce', color: 'pink-bounce',
      copy: 'Glaze muted plum where a right-hand lock turns away from the light. Leave dark gaps between the locks.'}] : []),
    ...(neon && long ? [{title: 'Carry blue into the lower turn', mark: lowerEdges[0], tool: 'soft', size: 'medium',
      preset: names.light, color: 'light',
      copy: 'Carry a softer blue glaze across the lower left bend. Let it fade into the lock before it reaches the tip.'},
    {title: 'Carry magenta into the opposite wave', mark: lowerEdges[1], tool: 'soft', size: 'medium',
      preset: 'Magenta light', color: 'pink', copy: 'Turn a softer magenta glaze over the lower right bend. Leave the inside fold dark.'}] : []),
  ]
  const [root, crown, overlap] = pose.points.map(([x, y]) => point(pose, x, y))
  const stage = (index, id, title, fields) => ({
    id: key + '-' + id, title, zone: full, source: false, atlasStage: index, feather: 13, tool: 'soft', ...fields,
  })
  return {
    key, reference: regularKey, layerAtlas: regularKey + '-layers.webp', checkpoint,
    subject: 'Hair', unit: 'Hair', hairLength, view: pose.view, lighting: light.title,
    title: checkpoint ? `${hairLength} hair checkpoint` : `${hairLength} hair · ${pose.view}`,
    intro: pose.intro, authoredStages: true, preparedBackdrop: backdrop, background: light.background,
    outline, lines: [hairline, ...groups].filter(Boolean),
    landmarks: [[hairline ? 'Roots at the part' : 'Crown origin', 780, root[1] + 30, ...root],
      ['Main sweep', 175, crown[1] + 24, ...crown], ['Tucked group', 778, overlap[1] + 62, ...overlap]],
    base: light.base, shadow: light.shadow, light: light.light, accent: light.accent, colorLabels: names,
    swatches: [{id: 'group', color: light.group, label: 'Lock midtone'},
      ...(hairline ? [{id: 'cast', color: light.cast, label: 'Hairline shadow'}] : []),
      ...(rim ? [{id: 'spill', color: light.spill, label: 'Warm tip glow'}] : []),
      ...(neon ? [{id: 'pink', color: light.pink, label: 'Magenta light'},
        {id: 'blue-bounce', color: light.blueBounce, label: 'Muted blue bounce'},
        {id: 'pink-bounce', color: light.pinkBounce, label: 'Muted plum bounce'}] : [])],
    stages: [
      stage(0, 'mass', 'Block the main hair shape', {
        mark: groups[0], partial: part(466), size: 'large', color: 'base', preset: names.base,
        copy: pose.block, why: 'A single large shape establishes the hairstyle before smaller sections divide it.',
        lookFor: long ? 'Connected waves with their larger bends already clear.' : 'A distinct crown and fringe inside one mass.',
        avoid: 'Drawing strands while placing the overall shape.', finishedWhen: 'The silhouette holds together with a clear sweep.',
        halfway: 'One side of the large shape is filled. Continue across the remaining silhouette.',
      }),
      stage(1, 'overlaps', 'Shade the tucked overlaps', {
        mark: groups.slice(1, 3), partial: part(476), size: 'medium', color: 'shadow', preset: names.shadow,
        copy: pose.overlap + (sideLight(light) ? ' Keep the side away from the window in shadow.' : ''),
        why: 'Darker roots and tucked sections tell the viewer which locks sit underneath.',
        lookFor: hairline ? 'Deep roots and a small softened cast shadow on the forehead.' : 'Connected shadows under the inner sections.',
        avoid: 'Putting a dark outline around every group.',
        finishedWhen: 'The deepest shade sits where one group passes beneath another.',
        halfway: 'One overlap has depth. Continue into the remaining tucked groups.',
        ...(hairline ? {refine: {title: 'Soften the hairline shadow', mark: hairline, tool: 'soft', size: 'small',
          preset: 'Soft hairline shadow', color: 'cast',
          copy: 'Glaze a little shadow just on the skin below the roots. Lift away from the hairline.'}} : {}),
      }),
      stage(2, 'groups', 'Shape the larger lock groups', {
        mark: groups, partial: part(484), size: 'medium', color: 'group', preset: 'Lock midtone',
        copy: pose.group, why: 'Broad turns give the hair depth while keeping the underlying mass connected.',
        lookFor: long ? 'Different widths as the waves bend in and out.' : 'Several short curves following one round head.',
        avoid: 'Dividing the hair into equal thin strips.',
        finishedWhen: 'The major groups read before any individual strand is added.',
        halfway: 'The largest group has volume. Shape the other groups and preserve the shaded gaps.',
      }),
      stage(3, 'lights', rim ? 'Let backlight catch the outline' : neon ? 'Turn the locks through blue and magenta' : 'Add broken lights on the turns', {
        mark: rim ? rimTips : neon ? [edges[0], bands[0]] : bands,
        partial: rim ? 'M0 0H960V179 Q492 206 0 190Z' : part(474), size: rim ? 'small' : 'medium',
        color: rim ? 'spill' : 'light', preset: rim ? 'Soft amber tip' : names.light,
        copy: rim ? 'Brush soft warm amber into a few thin exposed tips where light passes through the hair. Let the glow fade into the thicker lock.' :
          neon ? 'Brush blue across the raised locks on the left. Soften each pass as it turns toward the dark center.' :
            pose.highlight + (sideLight(light) ? ' Keep the broadest light on the window side.' : ''),
        why: rim ? 'The light sits above and behind the head. It catches exposed edges and passes through thin tips.' :
          'Light follows the changing angle of each group as it bends.',
        lookFor: rim ? 'Broken pale amber edges and a softer warm glow on the thinnest tips.' :
          neon ? 'Blue across the left turns, magenta across the right and muted color in the shallow shadows.' :
            'Broken lights with the shadows between them still clear.',
        avoid: rim ? 'Carrying the rim through overlaps or washing amber across the crown.' : 'Painting a continuous stripe across the whole hairstyle.',
        finishedWhen: rim ? 'The outer lit edges taper and the inside of the hair stays dark.' : 'Each main light has a stronger center and a soft end.',
        halfway: rim ? 'The first exposed tips glow. Leave a dark break where the next lock overlaps.' :
          'The first light is placed. Continue where the next exposed turn catches light.',
        extraActions: reflectionActions,
      }),
      stage(4, 'strands', 'Taper a few strand accents', {
        mark: darkStrands, partial: part(467), feather: 5, size: 'small', tool: 'pen', color: 'accent', preset: names.accent,
        copy: long ? 'Draw a few short tapered accents along the direction of the waves. Lift early and vary their length.' :
          'Draw a few tapered strands where clumps separate. Let each mark follow the clump and lift before the end.',
        why: 'A few pressure changes add texture within the shapes already painted.',
        lookFor: 'Sparse strand marks that follow the larger curves.',
        avoid: 'Filling every group with evenly spaced lines.', finishedWhen: 'The texture supports the larger shapes and the ends taper.',
        halfway: 'A few tapered accents are in place. Add the last marks where the groups separate.',
        refine: {title: 'Lift one fine strand', mark: strand, tool: 'pen', size: 'small',
          color: rim || neon ? 'group' : 'light', preset: rim || neon ? 'Fine midtone strand' : 'Fine copper strand',
          copy: 'Follow a small curve with one lighter strand. Lift as the stroke turns away from the light.'},
      }),
    ],
  }
}

const sideLight = light => light.id === 'side-light'
const models = [
  ['Short', [shortFront, shortQuarter, shortSide, shortAbove, shortBack]],
  ['Long', [longFront, longQuarter, longSide, longAbove, longBack]],
]
export const hairPlans = models.flatMap(([hairLength, poses]) =>
  poses.flatMap(pose => lights.map(light => ({hairLength, pose, light}))))
export const legacyHairPlan = {hairLength: 'Short', pose: oldShortSweep, light: lights[0],
  key: 'short-hair-isolated', source: 'short-hair-reference.webp'}
const previousShort = createHair(oldShortSweep, lights[0], 'Short')
const [crown, tucked, groups, shine, strands] = previousShort.stages
export const legacyShortHair = {
  ...previousShort, key: 'short-hair', reference: legacyHairPlan.key, layerAtlas: legacyHairPlan.key + '-layers.webp',
  title: 'Short swept hair', subject: 'Short hair', hairLength: undefined, lighting: 'Soft daylight',
  stages: [
    {...crown, id: 'short-hair-crown', title: 'Block the crown'},
    {...groups, id: 'short-hair-fringe', title: 'Divide the fringe from the side',
      refine: {...tucked.refine, title: 'Soften the hairline shadow'},
      extraActions: [{title: 'Deepen the tucked turns', mark: tucked.mark, copy: tucked.copy, tool: 'soft',
        size: 'medium', color: tucked.color, preset: tucked.preset}]},
    {...shine, id: 'short-hair-light', title: 'Follow the lifted copper planes'},
    {...strands, id: 'short-hair-overlaps', title: 'Sharpen selected overlaps'},
  ],
}
export const hairStudies = [
  ...hairPlans.map(({pose, light, hairLength}) => createHair(pose, light, hairLength)),
  ...models.map(([hairLength, poses]) => createHair(poses[1], lights[0], hairLength, true)),
]
