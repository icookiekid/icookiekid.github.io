const DEFAULT_DRAWS = [{"round":1255,"numbers":[4,14,16,23,31,45],"bonus":27},{"round":1254,"numbers":[24,33,36,39,41,43],"bonus":23},{"round":1253,"numbers":[6,12,16,20,32,41],"bonus":18},{"round":1252,"numbers":[9,19,23,28,33,44],"bonus":43},{"round":1251,"numbers":[14,18,19,29,40,45],"bonus":1},{"round":1250,"numbers":[1,5,18,23,27,28],"bonus":8},{"round":1249,"numbers":[2,11,16,25,34,35],"bonus":14},{"round":1248,"numbers":[16,18,27,36,38,42],"bonus":22},{"round":1247,"numbers":[8,14,21,22,42,45],"bonus":24},{"round":1246,"numbers":[16,22,23,24,27,28],"bonus":6},{"round":1245,"numbers":[4,5,25,28,32,42],"bonus":12},{"round":1244,"numbers":[1,13,18,26,34,38],"bonus":25},{"round":1243,"numbers":[9,18,24,38,43,44],"bonus":35},{"round":1242,"numbers":[2,4,10,16,31,41],"bonus":9},{"round":1241,"numbers":[7,13,16,23,24,43],"bonus":9},{"round":1240,"numbers":[11,13,19,20,31,44],"bonus":27},{"round":1239,"numbers":[11,13,22,32,33,36],"bonus":8},{"round":1238,"numbers":[2,13,18,32,38,42],"bonus":22},{"round":1237,"numbers":[10,20,23,34,37,40],"bonus":36},{"round":1236,"numbers":[12,18,21,29,34,38],"bonus":10},{"round":1235,"numbers":[6,7,11,15,39,43],"bonus":20},{"round":1234,"numbers":[1,15,19,31,35,43],"bonus":27},{"round":1233,"numbers":[2,7,20,25,37,40],"bonus":29},{"round":1232,"numbers":[12,15,19,22,24,36],"bonus":3},{"round":1231,"numbers":[4,13,14,18,31,38],"bonus":15},{"round":1230,"numbers":[3,8,9,22,28,42],"bonus":45},{"round":1229,"numbers":[12,13,29,34,37,42],"bonus":16},{"round":1228,"numbers":[24,29,30,31,35,44],"bonus":1},{"round":1227,"numbers":[1,14,16,34,41,44],"bonus":13},{"round":1226,"numbers":[4,6,13,17,26,28],"bonus":41},{"round":1225,"numbers":[8,9,19,25,41,42],"bonus":33},{"round":1224,"numbers":[9,18,21,27,44,45],"bonus":28},{"round":1223,"numbers":[16,18,20,32,33,39],"bonus":26},{"round":1222,"numbers":[4,11,17,22,32,41],"bonus":34},{"round":1221,"numbers":[6,13,18,28,30,36],"bonus":9},{"round":1220,"numbers":[2,22,25,28,34,43],"bonus":16},{"round":1219,"numbers":[1,2,15,28,39,45],"bonus":31},{"round":1218,"numbers":[3,28,31,32,42,45],"bonus":25},{"round":1217,"numbers":[8,10,15,20,29,31],"bonus":41},{"round":1216,"numbers":[3,10,14,15,23,24],"bonus":25},{"round":1215,"numbers":[13,15,19,21,44,45],"bonus":39},{"round":1214,"numbers":[10,15,19,27,30,33],"bonus":14},{"round":1213,"numbers":[5,11,25,27,36,38],"bonus":2},{"round":1212,"numbers":[5,8,25,31,41,44],"bonus":45},{"round":1211,"numbers":[23,26,27,35,38,40],"bonus":10},{"round":1210,"numbers":[1,7,9,17,27,38],"bonus":31},{"round":1209,"numbers":[2,17,20,35,37,39],"bonus":24},{"round":1208,"numbers":[6,27,30,36,38,42],"bonus":25},{"round":1207,"numbers":[10,22,24,27,38,45],"bonus":11},{"round":1206,"numbers":[1,3,17,26,27,42],"bonus":23},{"round":1205,"numbers":[1,4,16,23,31,41],"bonus":2},{"round":1204,"numbers":[8,16,28,30,31,44],"bonus":27},{"round":1203,"numbers":[3,6,18,29,35,39],"bonus":24},{"round":1202,"numbers":[5,12,21,33,37,40],"bonus":7},{"round":1201,"numbers":[7,9,24,27,35,36],"bonus":37},{"round":1200,"numbers":[1,2,4,16,20,32],"bonus":45},{"round":1199,"numbers":[16,24,25,30,31,32],"bonus":7},{"round":1198,"numbers":[26,30,33,38,39,41],"bonus":21},{"round":1197,"numbers":[1,5,7,26,28,43],"bonus":30},{"round":1196,"numbers":[8,12,15,29,40,45],"bonus":14},{"round":1195,"numbers":[3,15,27,33,34,36],"bonus":37},{"round":1194,"numbers":[3,13,15,24,33,37],"bonus":2},{"round":1193,"numbers":[6,9,16,19,24,28],"bonus":17},{"round":1192,"numbers":[10,16,23,36,39,40],"bonus":11},{"round":1191,"numbers":[1,4,11,12,20,41],"bonus":2},{"round":1190,"numbers":[7,9,19,23,26,45],"bonus":33},{"round":1189,"numbers":[9,19,29,35,37,38],"bonus":31},{"round":1188,"numbers":[3,4,12,19,22,27],"bonus":9},{"round":1187,"numbers":[5,13,26,29,37,40],"bonus":42},{"round":1186,"numbers":[2,8,13,16,23,28],"bonus":35},{"round":1185,"numbers":[6,17,22,28,29,32],"bonus":38},{"round":1184,"numbers":[14,16,23,25,31,37],"bonus":42},{"round":1183,"numbers":[4,15,17,23,27,36],"bonus":31},{"round":1182,"numbers":[1,13,21,25,28,31],"bonus":22},{"round":1181,"numbers":[8,10,14,20,33,41],"bonus":28},{"round":1180,"numbers":[6,12,18,37,40,41],"bonus":3},{"round":1179,"numbers":[3,16,18,24,40,44],"bonus":21},{"round":1178,"numbers":[5,6,11,27,43,44],"bonus":17},{"round":1177,"numbers":[3,7,15,16,19,43],"bonus":21},{"round":1176,"numbers":[7,9,11,21,30,35],"bonus":29},{"round":1175,"numbers":[3,4,6,8,32,42],"bonus":31},{"round":1174,"numbers":[8,11,14,17,36,39],"bonus":22},{"round":1173,"numbers":[1,5,18,20,30,35],"bonus":3},{"round":1172,"numbers":[7,9,24,40,42,44],"bonus":45},{"round":1171,"numbers":[3,6,7,11,12,17],"bonus":19},{"round":1170,"numbers":[3,13,28,34,38,42],"bonus":25},{"round":1169,"numbers":[5,12,24,26,39,42],"bonus":20},{"round":1168,"numbers":[9,21,24,30,33,37],"bonus":29},{"round":1167,"numbers":[8,23,31,35,39,40],"bonus":24},{"round":1166,"numbers":[14,23,25,27,29,42],"bonus":16},{"round":1165,"numbers":[6,7,27,29,38,45],"bonus":17},{"round":1164,"numbers":[17,18,23,25,38,39],"bonus":22},{"round":1163,"numbers":[2,13,15,16,33,43],"bonus":4},{"round":1162,"numbers":[20,21,22,25,28,29],"bonus":6},{"round":1161,"numbers":[2,12,20,24,34,42],"bonus":37},{"round":1160,"numbers":[7,13,18,36,39,45],"bonus":19},{"round":1159,"numbers":[3,9,27,28,38,39],"bonus":7},{"round":1158,"numbers":[21,25,27,32,37,38],"bonus":20},{"round":1157,"numbers":[5,7,12,20,25,26],"bonus":28},{"round":1156,"numbers":[30,31,34,39,41,45],"bonus":7},{"round":1155,"numbers":[10,16,19,27,37,38],"bonus":13},{"round":1154,"numbers":[4,8,22,26,32,38],"bonus":27},{"round":1153,"numbers":[1,9,10,13,35,44],"bonus":5},{"round":1152,"numbers":[30,31,32,35,36,37],"bonus":5},{"round":1151,"numbers":[2,3,9,15,27,29],"bonus":8},{"round":1150,"numbers":[8,9,18,35,39,45],"bonus":25},{"round":1149,"numbers":[8,15,19,21,32,36],"bonus":38},{"round":1148,"numbers":[3,6,13,15,16,22],"bonus":32},{"round":1147,"numbers":[7,11,24,26,27,37],"bonus":32},{"round":1146,"numbers":[6,11,17,19,40,43],"bonus":28},{"round":1145,"numbers":[2,11,31,33,37,44],"bonus":32},{"round":1144,"numbers":[3,4,12,15,26,34],"bonus":6},{"round":1143,"numbers":[10,16,17,27,28,36],"bonus":6},{"round":1142,"numbers":[2,8,28,30,37,41],"bonus":22},{"round":1141,"numbers":[7,11,12,21,26,35],"bonus":20},{"round":1140,"numbers":[7,10,22,29,31,38],"bonus":15},{"round":1139,"numbers":[5,12,15,30,37,40],"bonus":18},{"round":1138,"numbers":[14,16,19,20,29,34],"bonus":35},{"round":1137,"numbers":[4,9,12,15,33,45],"bonus":26},{"round":1136,"numbers":[21,33,35,38,42,44],"bonus":1},{"round":1135,"numbers":[1,6,13,19,21,33],"bonus":4},{"round":1134,"numbers":[3,7,9,13,19,24],"bonus":23},{"round":1133,"numbers":[13,14,20,28,29,34],"bonus":23},{"round":1132,"numbers":[6,7,19,28,34,41],"bonus":5},{"round":1131,"numbers":[1,2,6,14,27,38],"bonus":33},{"round":1130,"numbers":[15,19,21,25,27,28],"bonus":40},{"round":1129,"numbers":[5,10,11,17,28,34],"bonus":22},{"round":1128,"numbers":[1,5,8,16,28,33],"bonus":45},{"round":1127,"numbers":[10,15,24,30,31,37],"bonus":32},{"round":1126,"numbers":[4,5,9,11,37,40],"bonus":7},{"round":1125,"numbers":[6,14,25,33,40,44],"bonus":30},{"round":1124,"numbers":[3,8,17,30,33,34],"bonus":28},{"round":1123,"numbers":[13,19,21,24,34,35],"bonus":26},{"round":1122,"numbers":[3,6,21,30,34,35],"bonus":22},{"round":1121,"numbers":[6,24,31,32,38,44],"bonus":8},{"round":1120,"numbers":[2,19,26,31,38,41],"bonus":34},{"round":1119,"numbers":[1,9,12,13,20,45],"bonus":3},{"round":1118,"numbers":[11,13,14,15,16,45],"bonus":3},{"round":1117,"numbers":[3,4,9,30,33,36],"bonus":7},{"round":1116,"numbers":[15,16,17,25,30,31],"bonus":32},{"round":1115,"numbers":[7,12,23,32,34,36],"bonus":8},{"round":1114,"numbers":[10,16,19,32,33,38],"bonus":3},{"round":1113,"numbers":[11,13,20,21,32,44],"bonus":8},{"round":1112,"numbers":[16,20,26,36,42,44],"bonus":24},{"round":1111,"numbers":[3,13,30,33,43,45],"bonus":4},{"round":1110,"numbers":[3,7,11,20,22,41],"bonus":24},{"round":1109,"numbers":[10,12,13,19,33,40],"bonus":2},{"round":1108,"numbers":[7,19,26,37,39,44],"bonus":27},{"round":1107,"numbers":[6,14,30,31,40,41],"bonus":29},{"round":1106,"numbers":[1,3,4,29,42,45],"bonus":36},{"round":1105,"numbers":[6,16,34,37,39,40],"bonus":11},{"round":1104,"numbers":[1,7,21,30,35,38],"bonus":2},{"round":1103,"numbers":[10,12,29,31,40,44],"bonus":2},{"round":1102,"numbers":[13,14,22,26,37,38],"bonus":20},{"round":1101,"numbers":[6,7,13,28,36,42],"bonus":41},{"round":1100,"numbers":[17,26,29,30,31,43],"bonus":12},{"round":1099,"numbers":[3,20,28,38,40,43],"bonus":4},{"round":1098,"numbers":[12,16,21,24,41,43],"bonus":15},{"round":1097,"numbers":[14,33,34,35,37,40],"bonus":4},{"round":1096,"numbers":[1,12,16,19,23,43],"bonus":34},{"round":1095,"numbers":[8,14,28,29,34,40],"bonus":12},{"round":1094,"numbers":[6,7,15,22,26,40],"bonus":41},{"round":1093,"numbers":[10,17,22,30,35,43],"bonus":44},{"round":1092,"numbers":[7,18,19,26,33,45],"bonus":37},{"round":1091,"numbers":[6,20,23,24,28,30],"bonus":44},{"round":1090,"numbers":[12,19,21,29,40,45],"bonus":1},{"round":1089,"numbers":[4,18,31,37,42,43],"bonus":40},{"round":1088,"numbers":[11,21,22,30,39,44],"bonus":31},{"round":1087,"numbers":[13,14,18,21,34,44],"bonus":16},{"round":1086,"numbers":[11,16,25,27,35,36],"bonus":37},{"round":1085,"numbers":[4,7,17,18,38,44],"bonus":36},{"round":1084,"numbers":[8,12,13,29,33,42],"bonus":5},{"round":1083,"numbers":[3,7,14,15,22,38],"bonus":17},{"round":1082,"numbers":[21,26,27,32,34,42],"bonus":31},{"round":1081,"numbers":[1,9,16,23,24,38],"bonus":17},{"round":1080,"numbers":[13,16,23,31,36,44],"bonus":38},{"round":1079,"numbers":[4,8,18,24,37,45],"bonus":6},{"round":1078,"numbers":[6,10,11,14,36,38],"bonus":43},{"round":1077,"numbers":[4,8,17,30,40,43],"bonus":34},{"round":1076,"numbers":[3,7,9,33,36,37],"bonus":10},{"round":1075,"numbers":[1,23,24,35,44,45],"bonus":10},{"round":1074,"numbers":[1,6,20,27,28,41],"bonus":15},{"round":1073,"numbers":[6,18,28,30,32,38],"bonus":15},{"round":1072,"numbers":[16,18,20,23,32,43],"bonus":27},{"round":1071,"numbers":[1,2,11,21,30,35],"bonus":39},{"round":1070,"numbers":[3,6,14,22,30,41],"bonus":36},{"round":1069,"numbers":[1,10,18,22,28,31],"bonus":44},{"round":1068,"numbers":[4,7,19,26,33,35],"bonus":3},{"round":1067,"numbers":[7,10,19,23,28,33],"bonus":18},{"round":1066,"numbers":[6,11,16,19,21,32],"bonus":45},{"round":1065,"numbers":[3,18,19,23,32,45],"bonus":24},{"round":1064,"numbers":[3,6,9,18,22,35],"bonus":14},{"round":1063,"numbers":[3,6,22,23,24,38],"bonus":30},{"round":1062,"numbers":[20,31,32,40,41,45],"bonus":12},{"round":1061,"numbers":[4,24,27,35,37,45],"bonus":15},{"round":1060,"numbers":[3,10,24,33,38,45],"bonus":36},{"round":1059,"numbers":[7,10,22,25,34,40],"bonus":27},{"round":1058,"numbers":[11,23,25,30,32,40],"bonus":42},{"round":1057,"numbers":[8,13,19,27,40,45],"bonus":12},{"round":1056,"numbers":[13,20,24,32,36,45],"bonus":29},{"round":1055,"numbers":[4,7,12,14,22,33],"bonus":31},{"round":1054,"numbers":[14,19,27,28,30,45],"bonus":33},{"round":1053,"numbers":[22,26,29,30,34,45],"bonus":15},{"round":1052,"numbers":[5,17,26,27,35,38],"bonus":1},{"round":1051,"numbers":[21,26,30,32,33,35],"bonus":44},{"round":1050,"numbers":[6,12,31,35,38,43],"bonus":17},{"round":1049,"numbers":[3,5,13,20,21,37],"bonus":17},{"round":1048,"numbers":[6,12,17,21,32,39],"bonus":30},{"round":1047,"numbers":[2,20,33,40,42,44],"bonus":32},{"round":1046,"numbers":[7,16,25,29,35,36],"bonus":28},{"round":1045,"numbers":[6,14,15,19,21,41],"bonus":37},{"round":1044,"numbers":[12,17,20,26,28,36],"bonus":4},{"round":1043,"numbers":[3,5,12,22,26,31],"bonus":19},{"round":1042,"numbers":[5,14,15,23,34,43],"bonus":4},{"round":1041,"numbers":[6,7,9,11,17,18],"bonus":45},{"round":1040,"numbers":[8,16,26,29,31,36],"bonus":11},{"round":1039,"numbers":[2,3,6,19,36,39],"bonus":26},{"round":1038,"numbers":[7,16,24,27,37,44],"bonus":2},{"round":1037,"numbers":[2,14,15,22,27,33],"bonus":31},{"round":1036,"numbers":[2,5,22,32,34,45],"bonus":39},{"round":1035,"numbers":[9,14,34,35,41,42],"bonus":2},{"round":1034,"numbers":[26,31,32,33,38,40],"bonus":11},{"round":1033,"numbers":[3,11,15,20,35,44],"bonus":10},{"round":1032,"numbers":[1,6,12,19,36,42],"bonus":28},{"round":1031,"numbers":[6,7,22,32,35,36],"bonus":19},{"round":1030,"numbers":[2,5,11,17,24,29],"bonus":9},{"round":1029,"numbers":[12,30,32,37,39,41],"bonus":24},{"round":1028,"numbers":[5,7,12,13,18,35],"bonus":23},{"round":1027,"numbers":[14,16,27,35,39,45],"bonus":5},{"round":1026,"numbers":[5,12,13,31,32,41],"bonus":34},{"round":1025,"numbers":[8,9,20,25,29,33],"bonus":7},{"round":1024,"numbers":[9,18,20,22,38,44],"bonus":10},{"round":1023,"numbers":[10,14,16,18,29,35],"bonus":25},{"round":1022,"numbers":[5,6,11,29,42,45],"bonus":28},{"round":1021,"numbers":[12,15,17,24,29,45],"bonus":16},{"round":1020,"numbers":[12,27,29,38,41,45],"bonus":6},{"round":1019,"numbers":[1,4,13,17,34,39],"bonus":6},{"round":1018,"numbers":[3,19,21,25,37,45],"bonus":35},{"round":1017,"numbers":[12,18,22,23,30,34],"bonus":32},{"round":1016,"numbers":[15,26,28,34,41,42],"bonus":44},{"round":1015,"numbers":[14,23,31,33,37,40],"bonus":44},{"round":1014,"numbers":[3,11,14,18,26,27],"bonus":21},{"round":1013,"numbers":[21,22,26,34,36,41],"bonus":32},{"round":1012,"numbers":[5,11,18,20,35,45],"bonus":3},{"round":1011,"numbers":[1,9,12,26,35,38],"bonus":42},{"round":1010,"numbers":[9,12,15,25,34,36],"bonus":3},{"round":1009,"numbers":[15,23,29,34,40,44],"bonus":20},{"round":1008,"numbers":[9,11,30,31,41,44],"bonus":33},{"round":1007,"numbers":[8,11,16,19,21,25],"bonus":40},{"round":1006,"numbers":[8,11,15,16,17,37],"bonus":36},{"round":1005,"numbers":[8,13,18,24,27,29],"bonus":17},{"round":1004,"numbers":[7,15,30,37,39,44],"bonus":18},{"round":1003,"numbers":[1,4,29,39,43,45],"bonus":31},{"round":1002,"numbers":[17,25,33,35,38,45],"bonus":15},{"round":1001,"numbers":[6,10,12,14,20,42],"bonus":15},{"round":1000,"numbers":[2,8,19,22,32,42],"bonus":39},{"round":999,"numbers":[1,3,9,14,18,28],"bonus":34},{"round":998,"numbers":[13,17,18,20,42,45],"bonus":41},{"round":997,"numbers":[4,7,14,16,24,44],"bonus":20},{"round":996,"numbers":[6,11,15,24,32,39],"bonus":28},{"round":995,"numbers":[1,4,13,29,38,39],"bonus":7},{"round":994,"numbers":[1,3,8,24,27,35],"bonus":28},{"round":993,"numbers":[6,14,16,18,24,42],"bonus":44},{"round":992,"numbers":[12,20,26,33,44,45],"bonus":24},{"round":991,"numbers":[13,18,25,31,33,44],"bonus":38},{"round":990,"numbers":[2,4,25,26,36,37],"bonus":28},{"round":989,"numbers":[17,18,21,27,29,33],"bonus":26},{"round":988,"numbers":[2,13,20,30,31,41],"bonus":27},{"round":987,"numbers":[2,4,15,23,29,38],"bonus":7},{"round":986,"numbers":[7,10,16,28,41,42],"bonus":40},{"round":985,"numbers":[17,21,23,30,34,44],"bonus":19},{"round":984,"numbers":[3,10,23,35,36,37],"bonus":18},{"round":983,"numbers":[13,23,26,31,35,43],"bonus":15},{"round":982,"numbers":[5,7,13,20,21,44],"bonus":33},{"round":981,"numbers":[27,36,37,41,43,45],"bonus":32},{"round":980,"numbers":[3,13,16,23,24,35],"bonus":14},{"round":979,"numbers":[7,11,16,21,27,33],"bonus":24},{"round":978,"numbers":[1,7,15,32,34,42],"bonus":8},{"round":977,"numbers":[2,9,10,14,22,44],"bonus":16},{"round":976,"numbers":[4,12,14,25,35,37],"bonus":2},{"round":975,"numbers":[7,8,9,17,22,24],"bonus":5},{"round":974,"numbers":[1,2,11,16,39,44],"bonus":32},{"round":973,"numbers":[22,26,31,37,41,42],"bonus":24},{"round":972,"numbers":[3,6,17,23,37,39],"bonus":26},{"round":971,"numbers":[2,6,17,18,21,26],"bonus":7},{"round":970,"numbers":[9,11,16,21,28,36],"bonus":5},{"round":969,"numbers":[3,9,10,29,40,45],"bonus":7},{"round":968,"numbers":[2,5,12,14,24,39],"bonus":33},{"round":967,"numbers":[1,6,13,37,38,40],"bonus":9},{"round":966,"numbers":[1,21,25,29,34,37],"bonus":36},{"round":965,"numbers":[2,13,25,28,29,36],"bonus":34},{"round":964,"numbers":[6,21,36,38,39,43],"bonus":30},{"round":963,"numbers":[6,12,19,23,34,42],"bonus":35},{"round":962,"numbers":[1,18,28,31,34,43],"bonus":40},{"round":961,"numbers":[11,20,29,31,33,42],"bonus":43},{"round":960,"numbers":[2,18,24,30,32,45],"bonus":14},{"round":959,"numbers":[1,14,15,24,40,41],"bonus":35},{"round":958,"numbers":[2,9,10,16,35,37],"bonus":1},{"round":957,"numbers":[4,15,24,35,36,40],"bonus":1},{"round":956,"numbers":[10,11,20,21,25,41],"bonus":40},{"round":955,"numbers":[4,9,23,26,29,33],"bonus":8},{"round":954,"numbers":[1,9,26,28,30,41],"bonus":32},{"round":953,"numbers":[7,9,22,27,37,42],"bonus":34},{"round":952,"numbers":[4,12,22,24,33,41],"bonus":38},{"round":951,"numbers":[2,12,30,31,39,43],"bonus":38},{"round":950,"numbers":[3,4,15,22,28,40],"bonus":10},{"round":949,"numbers":[14,21,35,36,40,44],"bonus":30},{"round":948,"numbers":[13,18,30,31,38,41],"bonus":5},{"round":947,"numbers":[3,8,17,20,27,35],"bonus":26},{"round":946,"numbers":[9,18,19,30,34,40],"bonus":20},{"round":945,"numbers":[9,10,15,30,33,37],"bonus":26},{"round":944,"numbers":[2,13,16,19,32,33],"bonus":42},{"round":943,"numbers":[1,8,13,36,44,45],"bonus":39},{"round":942,"numbers":[10,12,18,35,42,43],"bonus":39},{"round":941,"numbers":[12,14,25,27,39,40],"bonus":35},{"round":940,"numbers":[3,15,20,22,24,41],"bonus":11},{"round":939,"numbers":[4,11,28,39,42,45],"bonus":6},{"round":938,"numbers":[4,8,10,16,31,36],"bonus":9},{"round":937,"numbers":[2,10,13,22,29,40],"bonus":26},{"round":936,"numbers":[7,11,13,17,18,29],"bonus":43},{"round":935,"numbers":[4,10,20,32,38,44],"bonus":18},{"round":934,"numbers":[1,3,30,33,36,39],"bonus":12},{"round":933,"numbers":[23,27,29,31,36,45],"bonus":37},{"round":932,"numbers":[1,6,15,36,37,38],"bonus":5},{"round":931,"numbers":[14,15,23,25,35,43],"bonus":32},{"round":930,"numbers":[8,21,25,38,39,44],"bonus":28},{"round":929,"numbers":[7,9,12,15,19,23],"bonus":4},{"round":928,"numbers":[3,4,10,20,28,44],"bonus":30},{"round":927,"numbers":[4,15,22,38,41,43],"bonus":26},{"round":926,"numbers":[10,16,18,20,25,31],"bonus":6},{"round":925,"numbers":[13,24,32,34,39,42],"bonus":4},{"round":924,"numbers":[3,11,34,42,43,44],"bonus":13},{"round":923,"numbers":[3,17,18,23,36,41],"bonus":26},{"round":922,"numbers":[2,6,13,17,27,43],"bonus":36},{"round":921,"numbers":[5,7,12,22,28,41],"bonus":1},{"round":920,"numbers":[2,3,26,33,34,43],"bonus":29},{"round":919,"numbers":[9,14,17,18,42,44],"bonus":35},{"round":918,"numbers":[7,11,12,31,33,38],"bonus":5},{"round":917,"numbers":[1,3,23,24,27,43],"bonus":34},{"round":916,"numbers":[6,21,22,32,35,36],"bonus":17},{"round":915,"numbers":[2,6,11,13,22,37],"bonus":14},{"round":914,"numbers":[16,19,24,33,42,44],"bonus":27},{"round":913,"numbers":[6,14,16,21,27,37],"bonus":40},{"round":912,"numbers":[5,8,18,21,22,38],"bonus":10},{"round":911,"numbers":[4,5,12,14,32,42],"bonus":35},{"round":910,"numbers":[1,11,17,27,35,39],"bonus":31},{"round":909,"numbers":[7,24,29,30,34,35],"bonus":33},{"round":908,"numbers":[3,16,21,22,23,44],"bonus":30},{"round":907,"numbers":[21,27,29,38,40,44],"bonus":37},{"round":906,"numbers":[2,5,14,28,31,32],"bonus":20},{"round":905,"numbers":[3,4,16,27,38,40],"bonus":20},{"round":904,"numbers":[2,6,8,26,43,45],"bonus":11},{"round":903,"numbers":[2,15,16,21,22,28],"bonus":45},{"round":902,"numbers":[7,19,23,24,36,39],"bonus":30},{"round":901,"numbers":[5,18,20,23,30,34],"bonus":21},{"round":900,"numbers":[7,13,16,18,35,38],"bonus":14},{"round":899,"numbers":[8,19,20,21,33,39],"bonus":37},{"round":898,"numbers":[18,21,28,35,37,42],"bonus":17},{"round":897,"numbers":[6,7,12,22,26,36],"bonus":29},{"round":896,"numbers":[5,12,25,26,38,45],"bonus":23},{"round":895,"numbers":[16,26,31,38,39,41],"bonus":23},{"round":894,"numbers":[19,32,37,40,41,43],"bonus":45},{"round":893,"numbers":[1,15,17,23,25,41],"bonus":10},{"round":892,"numbers":[4,9,17,18,26,42],"bonus":36},{"round":891,"numbers":[9,13,28,31,39,41],"bonus":19},{"round":890,"numbers":[1,4,14,18,29,37],"bonus":6},{"round":889,"numbers":[3,13,29,38,39,42],"bonus":26},{"round":888,"numbers":[3,7,12,31,34,38],"bonus":32},{"round":887,"numbers":[8,14,17,27,36,45],"bonus":10},{"round":886,"numbers":[19,23,28,37,42,45],"bonus":2},{"round":885,"numbers":[1,3,24,27,39,45],"bonus":31},{"round":884,"numbers":[4,14,23,28,37,45],"bonus":17},{"round":883,"numbers":[9,18,32,33,37,44],"bonus":22},{"round":882,"numbers":[18,34,39,43,44,45],"bonus":23},{"round":881,"numbers":[4,18,20,26,27,32],"bonus":9},{"round":880,"numbers":[7,17,19,23,24,45],"bonus":38},{"round":879,"numbers":[1,4,10,14,15,35],"bonus":20},{"round":878,"numbers":[2,6,11,16,25,31],"bonus":3},{"round":877,"numbers":[5,17,18,22,23,43],"bonus":12},{"round":876,"numbers":[5,16,21,26,34,42],"bonus":24},{"round":875,"numbers":[19,22,30,34,39,44],"bonus":36},{"round":874,"numbers":[1,15,19,23,28,42],"bonus":32},{"round":873,"numbers":[3,5,12,13,33,39],"bonus":38},{"round":872,"numbers":[2,4,30,32,33,43],"bonus":29},{"round":871,"numbers":[2,6,12,26,30,34],"bonus":38},{"round":870,"numbers":[21,25,30,32,40,42],"bonus":31},{"round":869,"numbers":[2,6,20,27,37,39],"bonus":4},{"round":868,"numbers":[12,17,28,41,43,44],"bonus":25},{"round":867,"numbers":[14,17,19,22,24,40],"bonus":41},{"round":866,"numbers":[9,15,29,34,37,39],"bonus":12},{"round":865,"numbers":[3,15,22,32,33,45],"bonus":2},{"round":864,"numbers":[3,7,10,13,25,36],"bonus":32},{"round":863,"numbers":[16,21,28,35,39,43],"bonus":12},{"round":862,"numbers":[10,34,38,40,42,43],"bonus":32},{"round":861,"numbers":[11,17,19,21,22,25],"bonus":24},{"round":860,"numbers":[4,8,18,25,27,32],"bonus":42},{"round":859,"numbers":[8,22,35,38,39,41],"bonus":24},{"round":858,"numbers":[9,13,32,38,39,43],"bonus":23},{"round":857,"numbers":[6,10,16,28,34,38],"bonus":43},{"round":856,"numbers":[10,24,40,41,43,44],"bonus":17},{"round":855,"numbers":[8,15,17,19,43,44],"bonus":7},{"round":854,"numbers":[20,25,31,32,36,43],"bonus":3},{"round":853,"numbers":[2,8,23,26,27,44],"bonus":13},{"round":852,"numbers":[11,17,28,30,33,35],"bonus":9},{"round":851,"numbers":[14,18,22,26,31,44],"bonus":40},{"round":850,"numbers":[16,20,24,28,36,39],"bonus":5},{"round":849,"numbers":[5,13,17,29,34,39],"bonus":3},{"round":848,"numbers":[1,2,16,22,38,39],"bonus":34},{"round":847,"numbers":[12,16,26,28,30,42],"bonus":22},{"round":846,"numbers":[5,18,30,41,43,45],"bonus":13},{"round":845,"numbers":[1,16,29,33,40,45],"bonus":6},{"round":844,"numbers":[7,8,13,15,33,45],"bonus":18},{"round":843,"numbers":[19,21,30,33,34,42],"bonus":4},{"round":842,"numbers":[14,26,32,36,39,42],"bonus":38},{"round":841,"numbers":[5,11,14,30,33,38],"bonus":24},{"round":840,"numbers":[2,4,11,28,29,43],"bonus":27},{"round":839,"numbers":[3,9,11,12,13,19],"bonus":35},{"round":838,"numbers":[9,14,17,33,36,38],"bonus":20},{"round":837,"numbers":[2,25,28,30,33,45],"bonus":6},{"round":836,"numbers":[1,9,11,14,26,28],"bonus":19},{"round":835,"numbers":[9,10,13,28,38,45],"bonus":35},{"round":834,"numbers":[6,8,18,35,42,43],"bonus":3},{"round":833,"numbers":[12,18,30,39,41,42],"bonus":19},{"round":832,"numbers":[13,14,19,26,40,43],"bonus":30},{"round":831,"numbers":[3,10,16,19,31,39],"bonus":9},{"round":830,"numbers":[5,6,16,18,37,38],"bonus":17},{"round":829,"numbers":[4,5,31,35,43,45],"bonus":29},{"round":828,"numbers":[4,7,13,29,31,39],"bonus":18},{"round":827,"numbers":[5,11,12,29,33,44],"bonus":14},{"round":826,"numbers":[13,16,24,25,33,36],"bonus":42},{"round":825,"numbers":[8,15,21,31,33,38],"bonus":42},{"round":824,"numbers":[7,9,24,29,34,38],"bonus":26},{"round":823,"numbers":[12,18,24,26,39,40],"bonus":15},{"round":822,"numbers":[9,18,20,24,27,36],"bonus":12},{"round":821,"numbers":[1,12,13,24,29,44],"bonus":16},{"round":820,"numbers":[10,21,22,30,35,42],"bonus":6},{"round":819,"numbers":[16,25,33,38,40,45],"bonus":15},{"round":818,"numbers":[14,15,25,28,29,30],"bonus":3},{"round":817,"numbers":[3,9,12,13,25,43],"bonus":34},{"round":816,"numbers":[12,18,19,29,31,39],"bonus":7},{"round":815,"numbers":[17,21,25,26,27,36],"bonus":4},{"round":814,"numbers":[2,21,28,38,42,45],"bonus":30},{"round":813,"numbers":[11,30,34,35,42,44],"bonus":27},{"round":812,"numbers":[1,3,12,14,16,43],"bonus":10},{"round":811,"numbers":[8,11,19,21,36,45],"bonus":25},{"round":810,"numbers":[5,10,13,21,39,43],"bonus":11},{"round":809,"numbers":[6,11,15,17,23,40],"bonus":39},{"round":808,"numbers":[15,21,31,32,41,43],"bonus":24},{"round":807,"numbers":[6,10,18,25,34,35],"bonus":33},{"round":806,"numbers":[14,20,23,31,37,38],"bonus":27},{"round":805,"numbers":[3,12,13,18,31,32],"bonus":42},{"round":804,"numbers":[1,10,13,26,32,36],"bonus":9},{"round":803,"numbers":[5,9,14,26,30,43],"bonus":2},{"round":802,"numbers":[10,11,12,18,24,42],"bonus":27},{"round":801,"numbers":[17,25,28,37,43,44],"bonus":2},{"round":800,"numbers":[1,4,10,12,28,45],"bonus":26},{"round":799,"numbers":[12,17,23,34,42,45],"bonus":33},{"round":798,"numbers":[2,10,14,22,32,36],"bonus":41},{"round":797,"numbers":[5,22,31,32,39,45],"bonus":36},{"round":796,"numbers":[1,21,26,36,40,41],"bonus":5},{"round":795,"numbers":[3,10,13,26,34,38],"bonus":36},{"round":794,"numbers":[6,7,18,19,30,38],"bonus":13},{"round":793,"numbers":[10,15,21,35,38,43],"bonus":31},{"round":792,"numbers":[2,7,19,25,29,36],"bonus":16},{"round":791,"numbers":[2,10,12,31,33,42],"bonus":32},{"round":790,"numbers":[3,8,19,27,30,41],"bonus":12},{"round":789,"numbers":[2,6,7,12,19,45],"bonus":38},{"round":788,"numbers":[2,10,11,19,35,39],"bonus":29},{"round":787,"numbers":[5,6,13,16,27,28],"bonus":9},{"round":786,"numbers":[12,15,16,20,24,30],"bonus":38},{"round":785,"numbers":[4,6,15,25,26,33],"bonus":40},{"round":784,"numbers":[3,10,23,24,31,39],"bonus":22},{"round":783,"numbers":[14,15,16,17,38,45],"bonus":36},{"round":782,"numbers":[6,18,31,34,38,45],"bonus":20},{"round":781,"numbers":[11,16,18,19,24,39],"bonus":43},{"round":780,"numbers":[15,17,19,21,27,45],"bonus":16},{"round":779,"numbers":[6,12,19,24,34,41],"bonus":4},{"round":778,"numbers":[6,21,35,36,37,41],"bonus":11},{"round":777,"numbers":[6,12,17,21,34,37],"bonus":18},{"round":776,"numbers":[8,9,18,21,28,40],"bonus":20},{"round":775,"numbers":[11,12,29,33,38,42],"bonus":17},{"round":774,"numbers":[12,15,18,28,34,42],"bonus":9},{"round":773,"numbers":[8,12,19,21,31,35],"bonus":44},{"round":772,"numbers":[5,6,11,14,21,41],"bonus":32},{"round":771,"numbers":[6,10,17,18,21,29],"bonus":30},{"round":770,"numbers":[1,9,12,23,39,43],"bonus":34},{"round":769,"numbers":[5,7,11,16,41,45],"bonus":4},{"round":768,"numbers":[7,27,29,30,38,44],"bonus":4},{"round":767,"numbers":[5,15,20,31,34,42],"bonus":22},{"round":766,"numbers":[9,30,34,35,39,41],"bonus":21},{"round":765,"numbers":[1,3,8,12,42,43],"bonus":33},{"round":764,"numbers":[7,22,24,31,34,36],"bonus":15},{"round":763,"numbers":[3,8,16,32,34,43],"bonus":10},{"round":762,"numbers":[1,3,12,21,26,41],"bonus":16},{"round":761,"numbers":[4,7,11,24,42,45],"bonus":30},{"round":760,"numbers":[10,22,27,31,42,43],"bonus":12},{"round":759,"numbers":[9,33,36,40,42,43],"bonus":32},{"round":758,"numbers":[5,9,12,30,39,43],"bonus":24},{"round":757,"numbers":[6,7,11,17,33,44],"bonus":1},{"round":756,"numbers":[10,14,16,18,27,28],"bonus":4},{"round":755,"numbers":[13,14,26,28,30,36],"bonus":37},{"round":754,"numbers":[2,8,17,24,29,31],"bonus":32},{"round":753,"numbers":[2,17,19,24,37,41],"bonus":3},{"round":752,"numbers":[4,16,20,33,40,43],"bonus":7},{"round":751,"numbers":[3,4,16,20,28,44],"bonus":17},{"round":750,"numbers":[1,2,15,19,24,36],"bonus":12},{"round":749,"numbers":[12,14,24,26,34,45],"bonus":41},{"round":748,"numbers":[3,10,13,22,31,32],"bonus":29},{"round":747,"numbers":[7,9,12,14,23,28],"bonus":17},{"round":746,"numbers":[3,12,33,36,42,45],"bonus":25},{"round":745,"numbers":[1,2,3,9,12,23],"bonus":10},{"round":744,"numbers":[10,15,18,21,34,41],"bonus":43},{"round":743,"numbers":[15,19,21,34,41,44],"bonus":10},{"round":742,"numbers":[8,10,13,36,37,40],"bonus":6},{"round":741,"numbers":[5,21,27,34,44,45],"bonus":16},{"round":740,"numbers":[4,8,9,16,17,19],"bonus":31},{"round":739,"numbers":[7,22,29,33,34,35],"bonus":30},{"round":738,"numbers":[23,27,28,38,42,43],"bonus":36},{"round":737,"numbers":[13,15,18,24,27,41],"bonus":11},{"round":736,"numbers":[2,11,17,18,21,27],"bonus":6},{"round":735,"numbers":[5,10,13,27,37,41],"bonus":4},{"round":734,"numbers":[6,16,37,38,41,45],"bonus":18},{"round":733,"numbers":[11,24,32,33,35,40],"bonus":13},{"round":732,"numbers":[2,4,5,17,27,32],"bonus":43},{"round":731,"numbers":[2,7,13,25,42,45],"bonus":39},{"round":730,"numbers":[4,10,14,15,18,22],"bonus":39},{"round":729,"numbers":[11,17,21,26,36,45],"bonus":16},{"round":728,"numbers":[3,6,10,30,34,37],"bonus":36},{"round":727,"numbers":[7,8,10,19,21,31],"bonus":20},{"round":726,"numbers":[1,11,21,23,34,44],"bonus":24},{"round":725,"numbers":[6,7,19,21,41,43],"bonus":38},{"round":724,"numbers":[2,8,33,35,37,41],"bonus":14},{"round":723,"numbers":[20,30,33,35,36,44],"bonus":22},{"round":722,"numbers":[12,14,21,30,39,43],"bonus":45},{"round":721,"numbers":[1,28,35,41,43,44],"bonus":31},{"round":720,"numbers":[1,12,29,34,36,37],"bonus":41},{"round":719,"numbers":[4,8,13,19,20,43],"bonus":26},{"round":718,"numbers":[4,11,20,23,32,39],"bonus":40},{"round":717,"numbers":[2,11,19,25,28,32],"bonus":44},{"round":716,"numbers":[2,6,13,16,29,30],"bonus":21},{"round":715,"numbers":[2,7,27,33,41,44],"bonus":10},{"round":714,"numbers":[1,7,22,33,37,40],"bonus":20},{"round":713,"numbers":[2,5,15,18,19,23],"bonus":44},{"round":712,"numbers":[17,20,30,31,33,45],"bonus":19},{"round":711,"numbers":[11,15,24,35,37,45],"bonus":42},{"round":710,"numbers":[3,4,9,24,25,33],"bonus":10},{"round":709,"numbers":[10,18,30,36,39,44],"bonus":32},{"round":708,"numbers":[2,10,16,19,34,45],"bonus":1},{"round":707,"numbers":[2,12,19,24,39,44],"bonus":35},{"round":706,"numbers":[3,4,6,10,28,30],"bonus":37},{"round":705,"numbers":[1,6,17,22,28,45],"bonus":23},{"round":704,"numbers":[1,4,8,23,33,42],"bonus":45},{"round":703,"numbers":[10,28,31,33,41,44],"bonus":21},{"round":702,"numbers":[3,13,16,24,26,29],"bonus":9},{"round":701,"numbers":[3,10,14,16,36,38],"bonus":35},{"round":700,"numbers":[11,23,28,29,30,44],"bonus":13},{"round":699,"numbers":[4,5,8,16,21,29],"bonus":3},{"round":698,"numbers":[3,11,13,21,33,37],"bonus":18},{"round":697,"numbers":[2,5,8,11,33,39],"bonus":31},{"round":696,"numbers":[1,7,16,18,34,38],"bonus":21},{"round":695,"numbers":[4,18,26,33,34,38],"bonus":14},{"round":694,"numbers":[7,15,20,25,33,43],"bonus":12},{"round":693,"numbers":[1,6,11,28,34,42],"bonus":30},{"round":692,"numbers":[3,11,14,15,32,36],"bonus":44},{"round":691,"numbers":[15,27,33,35,43,45],"bonus":16},{"round":690,"numbers":[24,25,33,34,38,39],"bonus":43},{"round":689,"numbers":[7,17,19,30,36,38],"bonus":34},{"round":688,"numbers":[5,15,22,23,34,35],"bonus":2},{"round":687,"numbers":[1,8,10,13,28,42],"bonus":45},{"round":686,"numbers":[7,12,15,24,25,43],"bonus":13},{"round":685,"numbers":[6,7,12,28,38,40],"bonus":18},{"round":684,"numbers":[1,11,15,17,25,39],"bonus":40},{"round":683,"numbers":[6,13,20,27,28,40],"bonus":15},{"round":682,"numbers":[17,23,27,35,38,43],"bonus":2},{"round":681,"numbers":[21,24,27,29,43,44],"bonus":7},{"round":680,"numbers":[4,10,19,29,32,42],"bonus":30},{"round":679,"numbers":[3,5,7,14,26,34],"bonus":35},{"round":678,"numbers":[4,5,6,12,25,37],"bonus":45},{"round":677,"numbers":[12,15,24,36,41,44],"bonus":42},{"round":676,"numbers":[1,8,17,34,39,45],"bonus":27},{"round":675,"numbers":[1,8,11,15,18,45],"bonus":7},{"round":674,"numbers":[9,10,14,25,27,31],"bonus":11},{"round":673,"numbers":[7,10,17,29,33,44],"bonus":5},{"round":672,"numbers":[8,21,28,31,36,45],"bonus":43},{"round":671,"numbers":[7,9,10,13,31,35],"bonus":24},{"round":670,"numbers":[11,18,26,27,40,41],"bonus":25},{"round":669,"numbers":[7,8,20,29,33,38],"bonus":9},{"round":668,"numbers":[12,14,15,24,27,32],"bonus":3},{"round":667,"numbers":[15,17,25,37,42,43],"bonus":13},{"round":666,"numbers":[2,4,6,11,17,28],"bonus":16},{"round":665,"numbers":[5,6,11,17,38,44],"bonus":13},{"round":664,"numbers":[10,20,33,36,41,44],"bonus":5},{"round":663,"numbers":[3,5,8,19,38,42],"bonus":20},{"round":662,"numbers":[5,6,9,11,15,37],"bonus":26},{"round":661,"numbers":[2,3,12,20,27,38],"bonus":40},{"round":660,"numbers":[4,9,23,33,39,44],"bonus":14},{"round":659,"numbers":[7,18,19,27,29,42],"bonus":45},{"round":658,"numbers":[8,19,25,28,32,36],"bonus":37},{"round":657,"numbers":[10,14,19,39,40,43],"bonus":23},{"round":656,"numbers":[3,7,14,16,31,40],"bonus":39},{"round":655,"numbers":[7,37,38,39,40,44],"bonus":18},{"round":654,"numbers":[16,21,26,31,36,43],"bonus":6},{"round":653,"numbers":[5,6,26,27,38,39],"bonus":1},{"round":652,"numbers":[3,13,15,40,41,44],"bonus":20},{"round":651,"numbers":[11,12,16,26,29,44],"bonus":18},{"round":650,"numbers":[3,4,7,11,31,41],"bonus":35},{"round":649,"numbers":[3,21,22,33,41,42],"bonus":20},{"round":648,"numbers":[13,19,28,37,38,43],"bonus":4},{"round":647,"numbers":[5,16,21,23,24,30],"bonus":29},{"round":646,"numbers":[2,9,24,41,43,45],"bonus":30},{"round":645,"numbers":[1,4,16,26,40,41],"bonus":31},{"round":644,"numbers":[5,13,17,23,28,36],"bonus":8},{"round":643,"numbers":[15,24,31,32,33,40],"bonus":13},{"round":642,"numbers":[8,17,18,24,39,45],"bonus":32},{"round":641,"numbers":[11,18,21,36,37,43],"bonus":12},{"round":640,"numbers":[14,15,18,21,26,35],"bonus":23},{"round":639,"numbers":[6,15,22,23,25,32],"bonus":40},{"round":638,"numbers":[7,18,22,24,31,34],"bonus":6},{"round":637,"numbers":[3,16,22,37,38,44],"bonus":23},{"round":636,"numbers":[6,7,15,16,20,31],"bonus":26},{"round":635,"numbers":[11,13,25,26,29,33],"bonus":32},{"round":634,"numbers":[4,10,11,12,20,27],"bonus":38},{"round":633,"numbers":[9,12,19,20,39,41],"bonus":13},{"round":632,"numbers":[15,18,21,32,35,44],"bonus":6},{"round":631,"numbers":[1,2,4,23,31,34],"bonus":8},{"round":630,"numbers":[8,17,21,24,27,31],"bonus":15},{"round":629,"numbers":[19,28,31,38,43,44],"bonus":1},{"round":628,"numbers":[1,7,12,15,23,42],"bonus":11},{"round":627,"numbers":[2,9,22,25,31,45],"bonus":12},{"round":626,"numbers":[13,14,26,33,40,43],"bonus":15},{"round":625,"numbers":[3,6,7,20,21,39],"bonus":13},{"round":624,"numbers":[1,7,19,26,27,35],"bonus":16},{"round":623,"numbers":[7,13,30,39,41,45],"bonus":25},{"round":622,"numbers":[9,15,16,21,28,34],"bonus":24},{"round":621,"numbers":[1,2,6,16,19,42],"bonus":9},{"round":620,"numbers":[2,16,17,32,39,45],"bonus":40},{"round":619,"numbers":[6,8,13,30,35,40],"bonus":21},{"round":618,"numbers":[8,16,25,30,42,43],"bonus":15},{"round":617,"numbers":[4,5,11,12,24,27],"bonus":28},{"round":616,"numbers":[5,13,18,23,40,45],"bonus":3},{"round":615,"numbers":[10,17,18,19,23,27],"bonus":35},{"round":614,"numbers":[8,21,25,39,40,44],"bonus":18},{"round":613,"numbers":[7,8,11,16,41,44],"bonus":35},{"round":612,"numbers":[6,9,18,19,25,33],"bonus":40},{"round":611,"numbers":[2,22,27,33,36,37],"bonus":14},{"round":610,"numbers":[14,18,20,23,28,36],"bonus":33},{"round":609,"numbers":[4,8,27,34,39,40],"bonus":13},{"round":608,"numbers":[4,8,18,19,39,44],"bonus":41},{"round":607,"numbers":[8,14,23,36,38,39],"bonus":13},{"round":606,"numbers":[1,5,6,14,20,39],"bonus":22},{"round":605,"numbers":[1,2,7,9,10,38],"bonus":42},{"round":604,"numbers":[2,6,18,21,33,34],"bonus":30},{"round":603,"numbers":[2,19,25,26,27,43],"bonus":28},{"round":602,"numbers":[13,14,22,27,30,38],"bonus":2},{"round":601,"numbers":[2,16,19,31,34,35],"bonus":37},{"round":600,"numbers":[5,11,14,27,29,36],"bonus":44},{"round":599,"numbers":[5,12,17,29,34,35],"bonus":27},{"round":598,"numbers":[4,12,24,33,38,45],"bonus":22},{"round":597,"numbers":[8,10,23,24,35,43],"bonus":37},{"round":596,"numbers":[3,4,12,14,25,43],"bonus":17},{"round":595,"numbers":[8,24,28,35,38,40],"bonus":5},{"round":594,"numbers":[2,8,13,25,28,37],"bonus":3},{"round":593,"numbers":[9,10,13,24,33,38],"bonus":28},{"round":592,"numbers":[2,5,6,13,28,44],"bonus":43},{"round":591,"numbers":[8,13,14,30,38,39],"bonus":5},{"round":590,"numbers":[20,30,36,38,41,45],"bonus":23},{"round":589,"numbers":[6,8,28,33,38,39],"bonus":22},{"round":588,"numbers":[2,8,15,22,25,41],"bonus":30},{"round":587,"numbers":[14,21,29,31,32,37],"bonus":17},{"round":586,"numbers":[2,7,12,15,21,34],"bonus":5},{"round":585,"numbers":[6,7,10,16,38,41],"bonus":4},{"round":584,"numbers":[7,18,30,39,40,41],"bonus":36},{"round":583,"numbers":[8,17,27,33,40,44],"bonus":24},{"round":582,"numbers":[2,12,14,33,40,41],"bonus":25},{"round":581,"numbers":[3,5,14,20,42,44],"bonus":33},{"round":580,"numbers":[5,7,9,11,32,35],"bonus":33},{"round":579,"numbers":[5,7,20,22,37,42],"bonus":39},{"round":578,"numbers":[5,12,14,32,34,42],"bonus":16},{"round":577,"numbers":[16,17,22,31,34,37],"bonus":33},{"round":576,"numbers":[10,11,15,25,35,41],"bonus":13},{"round":575,"numbers":[2,8,20,30,33,34],"bonus":6},{"round":574,"numbers":[14,15,16,19,25,43],"bonus":2},{"round":573,"numbers":[2,4,20,34,35,43],"bonus":14},{"round":572,"numbers":[3,13,18,33,37,45],"bonus":1},{"round":571,"numbers":[11,18,21,26,38,43],"bonus":29},{"round":570,"numbers":[1,12,26,27,29,33],"bonus":42},{"round":569,"numbers":[3,6,13,23,24,35],"bonus":1},{"round":568,"numbers":[1,3,17,20,31,44],"bonus":40},{"round":567,"numbers":[1,10,15,16,32,41],"bonus":28},{"round":566,"numbers":[4,5,6,25,26,43],"bonus":41},{"round":565,"numbers":[4,10,18,27,40,45],"bonus":38},{"round":564,"numbers":[14,19,25,26,27,34],"bonus":2},{"round":563,"numbers":[5,10,16,17,31,32],"bonus":21},{"round":562,"numbers":[4,11,13,17,20,31],"bonus":33},{"round":561,"numbers":[5,7,18,37,42,45],"bonus":20},{"round":560,"numbers":[1,4,20,23,29,45],"bonus":28},{"round":559,"numbers":[11,12,25,32,44,45],"bonus":23},{"round":558,"numbers":[12,15,19,26,40,43],"bonus":29},{"round":557,"numbers":[4,20,26,28,35,40],"bonus":31},{"round":556,"numbers":[12,20,23,28,30,44],"bonus":43},{"round":555,"numbers":[11,17,21,24,26,36],"bonus":12},{"round":554,"numbers":[13,14,17,32,41,42],"bonus":6},{"round":553,"numbers":[2,7,17,28,29,39],"bonus":37},{"round":552,"numbers":[1,10,20,32,35,40],"bonus":43},{"round":551,"numbers":[3,6,20,24,27,44],"bonus":25},{"round":550,"numbers":[1,7,14,20,34,37],"bonus":41},{"round":549,"numbers":[29,31,35,38,40,44],"bonus":17},{"round":548,"numbers":[1,12,13,21,32,45],"bonus":14},{"round":547,"numbers":[6,7,15,22,34,39],"bonus":28},{"round":546,"numbers":[8,17,20,27,37,43],"bonus":6},{"round":545,"numbers":[4,24,25,27,34,35],"bonus":2},{"round":544,"numbers":[5,17,21,25,36,44],"bonus":10},{"round":543,"numbers":[13,18,26,31,34,44],"bonus":12},{"round":542,"numbers":[5,6,19,26,41,45],"bonus":34},{"round":541,"numbers":[8,13,26,28,32,34],"bonus":43},{"round":540,"numbers":[3,12,13,15,34,36],"bonus":14},{"round":539,"numbers":[3,19,22,31,42,43],"bonus":26},{"round":538,"numbers":[6,10,18,31,32,34],"bonus":11},{"round":537,"numbers":[12,23,26,30,36,43],"bonus":11},{"round":536,"numbers":[7,8,18,32,37,43],"bonus":12},{"round":535,"numbers":[11,12,14,15,18,39],"bonus":34},{"round":534,"numbers":[10,24,26,29,37,38],"bonus":32},{"round":533,"numbers":[9,14,15,17,31,33],"bonus":23},{"round":532,"numbers":[16,17,23,24,29,44],"bonus":3},{"round":531,"numbers":[1,5,9,21,27,35],"bonus":45},{"round":530,"numbers":[16,23,27,29,33,41],"bonus":22},{"round":529,"numbers":[18,20,24,27,31,42],"bonus":39},{"round":528,"numbers":[5,17,25,31,39,40],"bonus":10},{"round":527,"numbers":[1,12,22,32,33,42],"bonus":38},{"round":526,"numbers":[7,14,17,20,35,39],"bonus":31},{"round":525,"numbers":[11,23,26,29,39,44],"bonus":22},{"round":524,"numbers":[10,11,29,38,41,45],"bonus":21},{"round":523,"numbers":[1,4,37,38,40,45],"bonus":7},{"round":522,"numbers":[4,5,13,14,37,41],"bonus":11},{"round":521,"numbers":[3,7,18,29,32,36],"bonus":19},{"round":520,"numbers":[4,22,27,28,38,40],"bonus":1},{"round":519,"numbers":[6,8,13,16,30,43],"bonus":3},{"round":518,"numbers":[14,23,30,32,34,38],"bonus":6},{"round":517,"numbers":[1,9,12,28,36,41],"bonus":10},{"round":516,"numbers":[2,8,23,41,43,44],"bonus":30},{"round":515,"numbers":[2,11,12,15,23,37],"bonus":8},{"round":514,"numbers":[1,15,20,26,35,42],"bonus":9},{"round":513,"numbers":[5,8,21,23,27,33],"bonus":12},{"round":512,"numbers":[4,5,9,13,26,27],"bonus":1},{"round":511,"numbers":[3,7,14,23,26,42],"bonus":24},{"round":510,"numbers":[12,29,32,33,39,40],"bonus":42},{"round":509,"numbers":[12,25,29,35,42,43],"bonus":24},{"round":508,"numbers":[5,27,31,34,35,43],"bonus":37},{"round":507,"numbers":[12,13,32,33,40,41],"bonus":4},{"round":506,"numbers":[6,9,11,22,24,30],"bonus":31},{"round":505,"numbers":[7,20,22,25,38,40],"bonus":44},{"round":504,"numbers":[6,14,22,26,43,44],"bonus":31},{"round":503,"numbers":[1,5,27,30,34,36],"bonus":40},{"round":502,"numbers":[6,22,28,32,34,40],"bonus":26},{"round":501,"numbers":[1,4,10,17,31,42],"bonus":2},{"round":500,"numbers":[3,4,12,20,24,34],"bonus":41},{"round":499,"numbers":[5,20,23,27,35,40],"bonus":43},{"round":498,"numbers":[13,14,24,32,39,41],"bonus":3},{"round":497,"numbers":[19,20,23,24,43,44],"bonus":13},{"round":496,"numbers":[4,13,20,29,36,41],"bonus":39},{"round":495,"numbers":[4,13,22,27,34,44],"bonus":6},{"round":494,"numbers":[5,7,8,15,30,43],"bonus":22},{"round":493,"numbers":[20,22,26,33,36,37],"bonus":25},{"round":492,"numbers":[22,27,31,35,37,40],"bonus":42},{"round":491,"numbers":[8,17,35,36,39,42],"bonus":4},{"round":490,"numbers":[2,7,26,29,40,43],"bonus":42},{"round":489,"numbers":[2,4,8,15,20,27],"bonus":11},{"round":488,"numbers":[2,8,17,30,31,38],"bonus":25},{"round":487,"numbers":[4,8,25,27,37,41],"bonus":21},{"round":486,"numbers":[1,2,23,25,38,40],"bonus":43},{"round":485,"numbers":[17,22,26,27,36,39],"bonus":20},{"round":484,"numbers":[1,3,27,28,32,45],"bonus":11},{"round":483,"numbers":[12,15,19,22,28,34],"bonus":5},{"round":482,"numbers":[1,10,16,24,25,35],"bonus":43},{"round":481,"numbers":[3,4,23,29,40,41],"bonus":20},{"round":480,"numbers":[3,5,10,17,30,31],"bonus":16},{"round":479,"numbers":[8,23,25,27,35,44],"bonus":24},{"round":478,"numbers":[18,29,30,37,39,43],"bonus":8},{"round":477,"numbers":[14,25,29,32,33,45],"bonus":37},{"round":476,"numbers":[9,12,13,15,37,38],"bonus":27},{"round":475,"numbers":[1,9,14,16,21,29],"bonus":3},{"round":474,"numbers":[4,13,18,31,33,45],"bonus":43},{"round":473,"numbers":[8,13,20,22,23,36],"bonus":34},{"round":472,"numbers":[16,25,26,31,36,43],"bonus":44},{"round":471,"numbers":[6,13,29,37,39,41],"bonus":43},{"round":470,"numbers":[10,16,20,39,41,42],"bonus":27},{"round":469,"numbers":[4,21,22,34,37,38],"bonus":33},{"round":468,"numbers":[8,13,15,28,37,43],"bonus":17},{"round":467,"numbers":[2,12,14,17,24,40],"bonus":39},{"round":466,"numbers":[4,10,13,23,32,44],"bonus":20},{"round":465,"numbers":[1,8,11,13,22,38],"bonus":31},{"round":464,"numbers":[6,12,15,34,42,44],"bonus":4},{"round":463,"numbers":[23,29,31,33,34,44],"bonus":40},{"round":462,"numbers":[3,20,24,32,37,45],"bonus":4},{"round":461,"numbers":[11,18,26,31,37,40],"bonus":43},{"round":460,"numbers":[8,11,28,30,43,45],"bonus":41},{"round":459,"numbers":[4,6,10,14,25,40],"bonus":12},{"round":458,"numbers":[4,9,10,32,36,40],"bonus":18},{"round":457,"numbers":[8,10,18,23,27,40],"bonus":33},{"round":456,"numbers":[1,7,12,18,23,27],"bonus":44},{"round":455,"numbers":[4,19,20,26,30,35],"bonus":24},{"round":454,"numbers":[13,25,27,34,38,41],"bonus":10},{"round":453,"numbers":[12,24,33,38,40,42],"bonus":30},{"round":452,"numbers":[8,10,18,30,32,34],"bonus":27},{"round":451,"numbers":[12,15,20,24,30,38],"bonus":29},{"round":450,"numbers":[6,14,19,21,23,31],"bonus":13},{"round":449,"numbers":[3,10,20,26,35,43],"bonus":36},{"round":448,"numbers":[3,7,13,27,40,41],"bonus":36},{"round":447,"numbers":[2,7,8,9,17,33],"bonus":34},{"round":446,"numbers":[1,11,12,14,26,35],"bonus":6},{"round":445,"numbers":[13,20,21,30,39,45],"bonus":32},{"round":444,"numbers":[11,13,23,35,43,45],"bonus":17},{"round":443,"numbers":[4,6,10,19,20,44],"bonus":14},{"round":442,"numbers":[25,27,29,36,38,40],"bonus":41},{"round":441,"numbers":[1,23,28,30,34,35],"bonus":9},{"round":440,"numbers":[10,22,28,34,36,44],"bonus":2},{"round":439,"numbers":[17,20,30,31,37,40],"bonus":25},{"round":438,"numbers":[6,12,20,26,29,38],"bonus":45},{"round":437,"numbers":[11,16,29,38,41,44],"bonus":21},{"round":436,"numbers":[9,14,20,22,33,34],"bonus":28},{"round":435,"numbers":[8,16,26,30,38,45],"bonus":42},{"round":434,"numbers":[3,13,20,24,33,37],"bonus":35},{"round":433,"numbers":[19,23,29,33,35,43],"bonus":27},{"round":432,"numbers":[2,3,5,11,27,39],"bonus":33},{"round":431,"numbers":[18,22,25,31,38,45],"bonus":6},{"round":430,"numbers":[1,3,16,18,30,34],"bonus":44},{"round":429,"numbers":[3,23,28,34,39,42],"bonus":16},{"round":428,"numbers":[12,16,19,22,37,40],"bonus":8},{"round":427,"numbers":[6,7,15,24,28,30],"bonus":21},{"round":426,"numbers":[4,17,18,27,39,43],"bonus":19},{"round":425,"numbers":[8,10,14,27,33,38],"bonus":3},{"round":424,"numbers":[10,11,26,31,34,44],"bonus":30},{"round":423,"numbers":[1,17,27,28,29,40],"bonus":5},{"round":422,"numbers":[8,15,19,21,34,44],"bonus":12},{"round":421,"numbers":[6,11,26,27,28,44],"bonus":30},{"round":420,"numbers":[4,9,10,29,31,34],"bonus":27},{"round":419,"numbers":[2,11,13,14,28,30],"bonus":7},{"round":418,"numbers":[11,13,15,26,28,34],"bonus":31},{"round":417,"numbers":[4,5,14,20,22,43],"bonus":44},{"round":416,"numbers":[5,6,8,11,22,26],"bonus":44},{"round":415,"numbers":[7,17,20,26,30,40],"bonus":24},{"round":414,"numbers":[2,14,15,22,23,44],"bonus":43},{"round":413,"numbers":[2,9,15,23,34,40],"bonus":3},{"round":412,"numbers":[4,7,39,41,42,45],"bonus":40},{"round":411,"numbers":[11,14,22,35,37,39],"bonus":5},{"round":410,"numbers":[1,3,18,32,40,41],"bonus":16},{"round":409,"numbers":[6,9,21,31,32,40],"bonus":38},{"round":408,"numbers":[9,20,21,22,30,37],"bonus":16},{"round":407,"numbers":[6,7,13,16,24,25],"bonus":1},{"round":406,"numbers":[7,12,21,24,27,36],"bonus":45},{"round":405,"numbers":[1,2,10,25,26,44],"bonus":4},{"round":404,"numbers":[5,20,21,24,33,40],"bonus":36},{"round":403,"numbers":[10,14,22,24,28,37],"bonus":26},{"round":402,"numbers":[5,9,15,19,22,36],"bonus":32},{"round":401,"numbers":[6,12,18,31,38,43],"bonus":9},{"round":400,"numbers":[9,21,27,34,41,43],"bonus":2},{"round":399,"numbers":[1,2,9,17,19,42],"bonus":20},{"round":398,"numbers":[10,15,20,23,42,44],"bonus":7},{"round":397,"numbers":[12,13,17,22,25,33],"bonus":8},{"round":396,"numbers":[18,20,31,34,40,45],"bonus":30},{"round":395,"numbers":[11,15,20,26,31,35],"bonus":7},{"round":394,"numbers":[1,13,20,22,25,28],"bonus":15},{"round":393,"numbers":[9,16,28,40,41,43],"bonus":21},{"round":392,"numbers":[1,3,7,8,24,42],"bonus":43},{"round":391,"numbers":[10,11,18,22,28,39],"bonus":30},{"round":390,"numbers":[16,17,28,37,39,40],"bonus":15},{"round":389,"numbers":[7,16,18,20,23,26],"bonus":3},{"round":388,"numbers":[1,8,9,17,29,32],"bonus":45},{"round":387,"numbers":[1,26,31,34,40,43],"bonus":20},{"round":386,"numbers":[4,7,10,19,31,40],"bonus":26},{"round":385,"numbers":[7,12,19,21,29,32],"bonus":9},{"round":384,"numbers":[11,22,24,32,36,38],"bonus":7},{"round":383,"numbers":[4,15,28,33,37,40],"bonus":25},{"round":382,"numbers":[10,15,22,24,27,42],"bonus":19},{"round":381,"numbers":[1,5,10,12,16,20],"bonus":11},{"round":380,"numbers":[1,2,8,17,26,37],"bonus":27},{"round":379,"numbers":[6,10,22,31,35,40],"bonus":19},{"round":378,"numbers":[5,22,29,31,34,39],"bonus":43},{"round":377,"numbers":[6,22,29,37,43,45],"bonus":23},{"round":376,"numbers":[1,11,13,24,28,40],"bonus":7},{"round":375,"numbers":[4,8,19,25,27,45],"bonus":7},{"round":374,"numbers":[11,13,15,17,25,34],"bonus":26},{"round":373,"numbers":[15,26,37,42,43,45],"bonus":9},{"round":372,"numbers":[8,11,14,16,18,21],"bonus":13},{"round":371,"numbers":[7,9,15,26,27,42],"bonus":18},{"round":370,"numbers":[16,18,24,42,44,45],"bonus":17},{"round":369,"numbers":[17,20,35,36,41,43],"bonus":21},{"round":368,"numbers":[11,21,24,30,39,45],"bonus":26},{"round":367,"numbers":[3,22,25,29,32,44],"bonus":19},{"round":366,"numbers":[5,12,19,26,27,44],"bonus":38},{"round":365,"numbers":[5,15,21,25,26,30],"bonus":31},{"round":364,"numbers":[2,5,7,14,16,40],"bonus":4},{"round":363,"numbers":[11,12,14,21,32,38],"bonus":6},{"round":362,"numbers":[2,3,22,27,30,40],"bonus":29},{"round":361,"numbers":[5,10,16,24,27,35],"bonus":33},{"round":360,"numbers":[4,16,23,25,35,40],"bonus":27},{"round":359,"numbers":[1,10,19,20,24,40],"bonus":23},{"round":358,"numbers":[1,9,10,12,21,40],"bonus":37},{"round":357,"numbers":[10,14,18,21,36,37],"bonus":5},{"round":356,"numbers":[2,8,14,25,29,45],"bonus":24},{"round":355,"numbers":[5,8,29,30,35,44],"bonus":38},{"round":354,"numbers":[14,19,36,43,44,45],"bonus":1},{"round":353,"numbers":[11,16,19,22,29,36],"bonus":26},{"round":352,"numbers":[5,16,17,20,26,41],"bonus":24},{"round":351,"numbers":[5,25,27,29,34,36],"bonus":33},{"round":350,"numbers":[1,8,18,24,29,33],"bonus":35},{"round":349,"numbers":[5,13,14,20,24,25],"bonus":36},{"round":348,"numbers":[3,14,17,20,24,31],"bonus":34},{"round":347,"numbers":[3,8,13,27,32,42],"bonus":10},{"round":346,"numbers":[5,13,14,22,44,45],"bonus":33},{"round":345,"numbers":[15,20,23,29,39,42],"bonus":2},{"round":344,"numbers":[1,2,15,28,34,45],"bonus":38},{"round":343,"numbers":[1,10,17,29,31,43],"bonus":15},{"round":342,"numbers":[1,13,14,33,34,43],"bonus":25},{"round":341,"numbers":[1,8,19,34,39,43],"bonus":41},{"round":340,"numbers":[18,24,26,29,34,38],"bonus":32},{"round":339,"numbers":[6,8,14,21,30,37],"bonus":45},{"round":338,"numbers":[2,13,34,38,42,45],"bonus":16},{"round":337,"numbers":[1,5,14,18,32,37],"bonus":4},{"round":336,"numbers":[3,5,20,34,35,44],"bonus":16},{"round":335,"numbers":[5,9,16,23,26,45],"bonus":21},{"round":334,"numbers":[13,15,21,29,39,43],"bonus":33},{"round":333,"numbers":[5,14,27,30,39,43],"bonus":35},{"round":332,"numbers":[16,17,34,36,42,45],"bonus":3},{"round":331,"numbers":[4,9,14,26,31,44],"bonus":39},{"round":330,"numbers":[3,4,16,17,19,20],"bonus":23},{"round":329,"numbers":[9,17,19,30,35,42],"bonus":4},{"round":328,"numbers":[1,6,9,16,17,28],"bonus":24},{"round":327,"numbers":[6,12,13,17,32,44],"bonus":24},{"round":326,"numbers":[16,23,25,33,36,39],"bonus":40},{"round":325,"numbers":[7,17,20,32,44,45],"bonus":33},{"round":324,"numbers":[2,4,21,25,33,36],"bonus":17},{"round":323,"numbers":[10,14,15,32,36,42],"bonus":3},{"round":322,"numbers":[9,18,29,32,38,43],"bonus":20},{"round":321,"numbers":[12,18,20,21,25,34],"bonus":42},{"round":320,"numbers":[16,19,23,25,41,45],"bonus":3},{"round":319,"numbers":[5,8,22,28,33,42],"bonus":37},{"round":318,"numbers":[2,17,19,20,34,45],"bonus":21},{"round":317,"numbers":[3,10,11,22,36,39],"bonus":8},{"round":316,"numbers":[10,11,21,27,31,39],"bonus":43},{"round":315,"numbers":[1,13,33,35,43,45],"bonus":23},{"round":314,"numbers":[15,17,19,34,38,41],"bonus":2},{"round":313,"numbers":[9,17,34,35,43,45],"bonus":2},{"round":312,"numbers":[2,3,5,6,12,20],"bonus":25},{"round":311,"numbers":[4,12,24,27,28,32],"bonus":10},{"round":310,"numbers":[1,5,19,28,34,41],"bonus":16},{"round":309,"numbers":[1,2,5,11,18,36],"bonus":22},{"round":308,"numbers":[14,15,17,19,37,45],"bonus":40},{"round":307,"numbers":[5,15,21,23,25,45],"bonus":12},{"round":306,"numbers":[4,18,23,30,34,41],"bonus":19},{"round":305,"numbers":[7,8,18,21,23,39],"bonus":9},{"round":304,"numbers":[4,10,16,26,33,41],"bonus":38},{"round":303,"numbers":[2,14,17,30,38,45],"bonus":43},{"round":302,"numbers":[13,19,20,32,38,42],"bonus":4},{"round":301,"numbers":[7,11,13,33,37,43],"bonus":26},{"round":300,"numbers":[7,9,10,12,26,38],"bonus":39},{"round":299,"numbers":[1,3,20,25,36,45],"bonus":24},{"round":298,"numbers":[5,9,27,29,37,40],"bonus":19},{"round":297,"numbers":[6,11,19,20,28,32],"bonus":34},{"round":296,"numbers":[3,8,15,27,30,45],"bonus":44},{"round":295,"numbers":[1,4,12,16,18,38],"bonus":8},{"round":294,"numbers":[6,10,17,30,37,38],"bonus":40},{"round":293,"numbers":[1,9,17,21,29,33],"bonus":24},{"round":292,"numbers":[17,18,31,32,33,34],"bonus":10},{"round":291,"numbers":[3,7,8,18,20,42],"bonus":45},{"round":290,"numbers":[8,13,18,32,39,45],"bonus":7},{"round":289,"numbers":[3,14,33,37,38,42],"bonus":10},{"round":288,"numbers":[1,12,17,28,35,41],"bonus":10},{"round":287,"numbers":[6,12,24,27,35,37],"bonus":41},{"round":286,"numbers":[1,15,19,40,42,44],"bonus":17},{"round":285,"numbers":[13,33,37,40,41,45],"bonus":2},{"round":284,"numbers":[2,7,15,24,30,45],"bonus":28},{"round":283,"numbers":[6,8,18,31,38,45],"bonus":42},{"round":282,"numbers":[2,5,10,18,31,32],"bonus":30},{"round":281,"numbers":[1,3,4,6,14,41],"bonus":12},{"round":280,"numbers":[10,11,23,24,36,37],"bonus":35},{"round":279,"numbers":[7,16,31,36,37,38],"bonus":11},{"round":278,"numbers":[3,11,37,39,41,43],"bonus":13},{"round":277,"numbers":[10,12,13,15,25,29],"bonus":20},{"round":276,"numbers":[4,15,21,33,39,41],"bonus":25},{"round":275,"numbers":[14,19,20,35,38,40],"bonus":26},{"round":274,"numbers":[13,14,15,26,35,39],"bonus":25},{"round":273,"numbers":[1,8,24,31,34,44],"bonus":6},{"round":272,"numbers":[7,9,12,27,39,43],"bonus":28},{"round":271,"numbers":[3,8,9,27,29,40],"bonus":36},{"round":270,"numbers":[5,9,12,20,21,26],"bonus":27},{"round":269,"numbers":[5,18,20,36,42,43],"bonus":32},{"round":268,"numbers":[3,10,19,24,32,45],"bonus":12},{"round":267,"numbers":[7,8,24,34,36,41],"bonus":1},{"round":266,"numbers":[3,4,9,11,22,42],"bonus":37},{"round":265,"numbers":[5,9,34,37,38,39],"bonus":12},{"round":264,"numbers":[9,16,27,36,41,44],"bonus":5},{"round":263,"numbers":[1,27,28,32,37,40],"bonus":18},{"round":262,"numbers":[9,12,24,25,29,31],"bonus":36},{"round":261,"numbers":[6,11,16,18,31,43],"bonus":2},{"round":260,"numbers":[7,12,15,24,37,40],"bonus":43},{"round":259,"numbers":[4,5,14,35,42,45],"bonus":34},{"round":258,"numbers":[14,27,30,31,38,40],"bonus":17},{"round":257,"numbers":[6,13,27,31,32,37],"bonus":4},{"round":256,"numbers":[4,11,14,21,23,43],"bonus":32},{"round":255,"numbers":[1,5,6,24,27,42],"bonus":32},{"round":254,"numbers":[1,5,19,20,24,30],"bonus":27},{"round":253,"numbers":[8,19,25,31,34,36],"bonus":33},{"round":252,"numbers":[14,23,26,31,39,45],"bonus":28},{"round":251,"numbers":[6,7,19,25,28,38],"bonus":45},{"round":250,"numbers":[19,23,30,37,43,45],"bonus":38},{"round":249,"numbers":[3,8,27,31,41,44],"bonus":11},{"round":248,"numbers":[3,8,17,23,38,45],"bonus":13},{"round":247,"numbers":[12,15,28,36,39,40],"bonus":13},{"round":246,"numbers":[13,18,21,23,26,39],"bonus":15},{"round":245,"numbers":[9,11,27,31,32,38],"bonus":22},{"round":244,"numbers":[13,16,25,36,37,38],"bonus":19},{"round":243,"numbers":[2,12,17,19,28,42],"bonus":34},{"round":242,"numbers":[4,19,20,21,32,34],"bonus":43},{"round":241,"numbers":[2,16,24,27,28,35],"bonus":21},{"round":240,"numbers":[6,10,16,40,41,43],"bonus":21},{"round":239,"numbers":[11,15,24,39,41,44],"bonus":7},{"round":238,"numbers":[2,4,15,28,31,34],"bonus":35},{"round":237,"numbers":[1,11,17,21,24,44],"bonus":33},{"round":236,"numbers":[1,4,8,13,37,39],"bonus":7},{"round":235,"numbers":[21,22,26,27,31,37],"bonus":8},{"round":234,"numbers":[13,21,22,24,26,37],"bonus":4},{"round":233,"numbers":[4,6,13,17,28,40],"bonus":39},{"round":232,"numbers":[8,9,10,12,24,44],"bonus":35},{"round":231,"numbers":[5,10,19,31,44,45],"bonus":27},{"round":230,"numbers":[5,11,14,29,32,33],"bonus":12},{"round":229,"numbers":[4,5,9,11,23,38],"bonus":35},{"round":228,"numbers":[17,25,35,36,39,44],"bonus":23},{"round":227,"numbers":[4,5,15,16,22,42],"bonus":2},{"round":226,"numbers":[2,6,8,14,21,22],"bonus":34},{"round":225,"numbers":[5,11,13,19,31,36],"bonus":7},{"round":224,"numbers":[4,19,26,27,30,42],"bonus":7},{"round":223,"numbers":[1,3,18,20,26,27],"bonus":38},{"round":222,"numbers":[5,7,28,29,39,43],"bonus":44},{"round":221,"numbers":[2,20,33,35,37,40],"bonus":10},{"round":220,"numbers":[5,11,19,21,34,43],"bonus":31},{"round":219,"numbers":[4,11,20,26,35,37],"bonus":16},{"round":218,"numbers":[1,8,14,18,29,44],"bonus":20},{"round":217,"numbers":[16,20,27,33,35,39],"bonus":38},{"round":216,"numbers":[7,16,17,33,36,40],"bonus":1},{"round":215,"numbers":[2,3,7,15,43,44],"bonus":4},{"round":214,"numbers":[5,7,20,25,28,37],"bonus":32},{"round":213,"numbers":[2,3,4,5,20,24],"bonus":42},{"round":212,"numbers":[11,12,18,21,31,38],"bonus":8},{"round":211,"numbers":[12,13,17,20,33,41],"bonus":8},{"round":210,"numbers":[10,19,22,23,25,37],"bonus":39},{"round":209,"numbers":[2,7,18,20,24,33],"bonus":37},{"round":208,"numbers":[14,25,31,34,40,44],"bonus":24},{"round":207,"numbers":[3,11,14,31,32,37],"bonus":38},{"round":206,"numbers":[1,2,3,15,20,25],"bonus":43},{"round":205,"numbers":[1,3,21,29,35,37],"bonus":30},{"round":204,"numbers":[3,12,14,35,40,45],"bonus":5},{"round":203,"numbers":[1,3,11,24,30,32],"bonus":7},{"round":202,"numbers":[12,14,27,33,39,44],"bonus":17},{"round":201,"numbers":[3,11,24,38,39,44],"bonus":26},{"round":200,"numbers":[5,6,13,14,17,20],"bonus":7},{"round":199,"numbers":[14,21,22,25,30,36],"bonus":43},{"round":198,"numbers":[12,19,20,25,41,45],"bonus":2},{"round":197,"numbers":[7,12,16,34,42,45],"bonus":4},{"round":196,"numbers":[35,36,37,41,44,45],"bonus":30},{"round":195,"numbers":[7,10,19,22,35,40],"bonus":31},{"round":194,"numbers":[15,20,23,26,39,44],"bonus":28},{"round":193,"numbers":[6,14,18,26,36,39],"bonus":13},{"round":192,"numbers":[4,8,11,18,37,45],"bonus":33},{"round":191,"numbers":[5,6,24,25,32,37],"bonus":8},{"round":190,"numbers":[8,14,18,30,31,44],"bonus":15},{"round":189,"numbers":[8,14,32,35,37,45],"bonus":28},{"round":188,"numbers":[19,24,27,30,31,34],"bonus":36},{"round":187,"numbers":[1,2,8,18,29,38],"bonus":42},{"round":186,"numbers":[4,10,14,19,21,45],"bonus":9},{"round":185,"numbers":[1,2,4,8,19,38],"bonus":14},{"round":184,"numbers":[1,2,6,16,20,33],"bonus":41},{"round":183,"numbers":[2,18,24,34,40,42],"bonus":5},{"round":182,"numbers":[13,15,27,29,34,40],"bonus":35},{"round":181,"numbers":[14,21,23,32,40,45],"bonus":44},{"round":180,"numbers":[2,15,20,21,29,34],"bonus":22},{"round":179,"numbers":[5,9,17,25,39,43],"bonus":32},{"round":178,"numbers":[1,5,11,12,18,23],"bonus":9},{"round":177,"numbers":[1,10,13,16,37,43],"bonus":6},{"round":176,"numbers":[4,17,30,32,33,34],"bonus":15},{"round":175,"numbers":[19,26,28,31,33,36],"bonus":17},{"round":174,"numbers":[13,14,18,22,35,39],"bonus":16},{"round":173,"numbers":[3,9,24,30,33,34],"bonus":18},{"round":172,"numbers":[4,19,21,24,26,41],"bonus":35},{"round":171,"numbers":[4,16,25,29,34,35],"bonus":1},{"round":170,"numbers":[2,11,13,15,31,42],"bonus":10},{"round":169,"numbers":[16,27,35,37,43,45],"bonus":19},{"round":168,"numbers":[3,10,31,40,42,43],"bonus":30},{"round":167,"numbers":[24,27,28,30,36,39],"bonus":4},{"round":166,"numbers":[9,12,27,36,39,45],"bonus":14},{"round":165,"numbers":[5,13,18,19,22,42],"bonus":31},{"round":164,"numbers":[6,9,10,11,39,41],"bonus":27},{"round":163,"numbers":[7,11,26,28,29,44],"bonus":16},{"round":162,"numbers":[1,5,21,25,38,41],"bonus":24},{"round":161,"numbers":[22,34,36,40,42,45],"bonus":44},{"round":160,"numbers":[3,7,8,34,39,41],"bonus":1},{"round":159,"numbers":[1,18,30,41,42,43],"bonus":32},{"round":158,"numbers":[4,9,13,18,21,34],"bonus":7},{"round":157,"numbers":[19,26,30,33,35,39],"bonus":37},{"round":156,"numbers":[5,18,28,30,42,45],"bonus":2},{"round":155,"numbers":[16,19,20,32,33,41],"bonus":4},{"round":154,"numbers":[6,19,21,35,40,45],"bonus":20},{"round":153,"numbers":[3,8,11,12,13,36],"bonus":33},{"round":152,"numbers":[1,5,13,26,29,34],"bonus":43},{"round":151,"numbers":[1,2,10,13,18,19],"bonus":15},{"round":150,"numbers":[2,18,25,28,37,39],"bonus":16},{"round":149,"numbers":[2,11,21,34,41,42],"bonus":27},{"round":148,"numbers":[21,25,33,34,35,36],"bonus":17},{"round":147,"numbers":[4,6,13,21,40,42],"bonus":36},{"round":146,"numbers":[2,19,27,35,41,42],"bonus":25},{"round":145,"numbers":[2,3,13,20,27,44],"bonus":9},{"round":144,"numbers":[4,15,17,26,36,37],"bonus":43},{"round":143,"numbers":[26,27,28,42,43,45],"bonus":8},{"round":142,"numbers":[12,16,30,34,40,44],"bonus":19},{"round":141,"numbers":[8,12,29,31,42,43],"bonus":2},{"round":140,"numbers":[3,13,17,18,19,28],"bonus":8},{"round":139,"numbers":[9,11,15,20,28,43],"bonus":13},{"round":138,"numbers":[10,11,27,28,37,39],"bonus":19},{"round":137,"numbers":[7,9,20,25,36,39],"bonus":15},{"round":136,"numbers":[2,16,30,36,41,42],"bonus":11},{"round":135,"numbers":[6,14,22,28,35,39],"bonus":16},{"round":134,"numbers":[3,12,20,23,31,35],"bonus":43},{"round":133,"numbers":[4,7,15,18,23,26],"bonus":13},{"round":132,"numbers":[3,17,23,34,41,45],"bonus":43},{"round":131,"numbers":[8,10,11,14,15,21],"bonus":37},{"round":130,"numbers":[7,19,24,27,42,45],"bonus":31},{"round":129,"numbers":[19,23,25,28,38,42],"bonus":17},{"round":128,"numbers":[12,30,34,36,37,45],"bonus":39},{"round":127,"numbers":[3,5,10,29,32,43],"bonus":35},{"round":126,"numbers":[7,20,22,27,40,43],"bonus":1},{"round":125,"numbers":[2,8,32,33,35,36],"bonus":18},{"round":124,"numbers":[4,16,23,25,29,42],"bonus":1},{"round":123,"numbers":[7,17,18,28,30,45],"bonus":27},{"round":122,"numbers":[1,11,16,17,36,40],"bonus":8},{"round":121,"numbers":[12,28,30,34,38,43],"bonus":9},{"round":120,"numbers":[4,6,10,11,32,37],"bonus":30},{"round":119,"numbers":[3,11,13,14,17,21],"bonus":38},{"round":118,"numbers":[3,4,10,17,19,22],"bonus":38},{"round":117,"numbers":[5,10,22,34,36,44],"bonus":35},{"round":116,"numbers":[2,4,25,31,34,37],"bonus":17},{"round":115,"numbers":[1,2,6,9,25,28],"bonus":31},{"round":114,"numbers":[11,14,19,26,28,41],"bonus":2},{"round":113,"numbers":[4,9,28,33,36,45],"bonus":26},{"round":112,"numbers":[26,29,30,33,41,42],"bonus":43},{"round":111,"numbers":[7,18,31,33,36,40],"bonus":27},{"round":110,"numbers":[7,20,22,23,29,43],"bonus":1},{"round":109,"numbers":[1,5,34,36,42,44],"bonus":33},{"round":108,"numbers":[7,18,22,23,29,44],"bonus":12},{"round":107,"numbers":[1,4,5,6,9,31],"bonus":17},{"round":106,"numbers":[4,10,12,22,24,33],"bonus":29},{"round":105,"numbers":[8,10,20,34,41,45],"bonus":28},{"round":104,"numbers":[17,32,33,34,42,44],"bonus":35},{"round":103,"numbers":[5,14,15,27,30,45],"bonus":10},{"round":102,"numbers":[17,22,24,26,35,40],"bonus":42},{"round":101,"numbers":[1,3,17,32,35,45],"bonus":8},{"round":100,"numbers":[1,7,11,23,37,42],"bonus":6},{"round":99,"numbers":[1,3,10,27,29,37],"bonus":11},{"round":98,"numbers":[6,9,16,23,24,32],"bonus":43},{"round":97,"numbers":[6,7,14,15,20,36],"bonus":3},{"round":96,"numbers":[1,3,8,21,22,31],"bonus":20},{"round":95,"numbers":[8,17,27,31,34,43],"bonus":14},{"round":94,"numbers":[5,32,34,40,41,45],"bonus":6},{"round":93,"numbers":[6,22,24,36,38,44],"bonus":19},{"round":92,"numbers":[3,14,24,33,35,36],"bonus":17},{"round":91,"numbers":[1,21,24,26,29,42],"bonus":27},{"round":90,"numbers":[17,20,29,35,38,44],"bonus":10},{"round":89,"numbers":[4,26,28,29,33,40],"bonus":37},{"round":88,"numbers":[1,17,20,24,30,41],"bonus":27},{"round":87,"numbers":[4,12,16,23,34,43],"bonus":26},{"round":86,"numbers":[2,12,37,39,41,45],"bonus":33},{"round":85,"numbers":[6,8,13,23,31,36],"bonus":21},{"round":84,"numbers":[16,23,27,34,42,45],"bonus":11},{"round":83,"numbers":[6,10,15,17,19,34],"bonus":14},{"round":82,"numbers":[1,2,3,14,27,42],"bonus":39},{"round":81,"numbers":[5,7,11,13,20,33],"bonus":6},{"round":80,"numbers":[17,18,24,25,26,30],"bonus":1},{"round":79,"numbers":[3,12,24,27,30,32],"bonus":14},{"round":78,"numbers":[10,13,25,29,33,35],"bonus":38},{"round":77,"numbers":[2,18,29,32,43,44],"bonus":37},{"round":76,"numbers":[1,3,15,22,25,37],"bonus":43},{"round":75,"numbers":[2,5,24,32,34,44],"bonus":28},{"round":74,"numbers":[6,15,17,18,35,40],"bonus":23},{"round":73,"numbers":[3,12,18,32,40,43],"bonus":38},{"round":72,"numbers":[2,4,11,17,26,27],"bonus":1},{"round":71,"numbers":[5,9,12,16,29,41],"bonus":21},{"round":70,"numbers":[5,19,22,25,28,43],"bonus":26},{"round":69,"numbers":[5,8,14,15,19,39],"bonus":35},{"round":68,"numbers":[10,12,15,16,26,39],"bonus":38},{"round":67,"numbers":[3,7,10,15,36,38],"bonus":33},{"round":66,"numbers":[2,3,7,17,22,24],"bonus":45},{"round":65,"numbers":[4,25,33,36,40,43],"bonus":39},{"round":64,"numbers":[14,15,18,21,26,36],"bonus":39},{"round":63,"numbers":[3,20,23,36,38,40],"bonus":5},{"round":62,"numbers":[3,8,15,27,29,35],"bonus":21},{"round":61,"numbers":[14,15,19,30,38,43],"bonus":8},{"round":60,"numbers":[2,8,25,36,39,42],"bonus":11},{"round":59,"numbers":[6,29,36,39,41,45],"bonus":13},{"round":58,"numbers":[10,24,25,33,40,44],"bonus":1},{"round":57,"numbers":[7,10,16,25,29,44],"bonus":6},{"round":56,"numbers":[10,14,30,31,33,37],"bonus":19},{"round":55,"numbers":[17,21,31,37,40,44],"bonus":7},{"round":54,"numbers":[1,8,21,27,36,39],"bonus":37},{"round":53,"numbers":[7,8,14,32,33,39],"bonus":42},{"round":52,"numbers":[2,4,15,16,20,29],"bonus":1},{"round":51,"numbers":[2,3,11,16,26,44],"bonus":35},{"round":50,"numbers":[2,10,12,15,22,44],"bonus":1},{"round":49,"numbers":[4,7,16,19,33,40],"bonus":30},{"round":48,"numbers":[6,10,18,26,37,38],"bonus":3},{"round":47,"numbers":[14,17,26,31,36,45],"bonus":27},{"round":46,"numbers":[8,13,15,23,31,38],"bonus":39},{"round":45,"numbers":[1,10,20,27,33,35],"bonus":17},{"round":44,"numbers":[3,11,21,30,38,45],"bonus":39},{"round":43,"numbers":[6,31,35,38,39,44],"bonus":1},{"round":42,"numbers":[17,18,19,21,23,32],"bonus":1},{"round":41,"numbers":[13,20,23,35,38,43],"bonus":34},{"round":40,"numbers":[7,13,18,19,25,26],"bonus":6},{"round":39,"numbers":[6,7,13,15,21,43],"bonus":8},{"round":38,"numbers":[16,17,22,30,37,43],"bonus":36},{"round":37,"numbers":[7,27,30,33,35,37],"bonus":42},{"round":36,"numbers":[1,10,23,26,28,40],"bonus":31},{"round":35,"numbers":[2,3,11,26,37,43],"bonus":39},{"round":34,"numbers":[9,26,35,37,40,42],"bonus":2},{"round":33,"numbers":[4,7,32,33,40,41],"bonus":9},{"round":32,"numbers":[6,14,19,25,34,44],"bonus":11},{"round":31,"numbers":[7,9,18,23,28,35],"bonus":32},{"round":30,"numbers":[8,17,20,35,36,44],"bonus":4},{"round":29,"numbers":[1,5,13,34,39,40],"bonus":11},{"round":28,"numbers":[9,18,23,25,35,37],"bonus":1},{"round":27,"numbers":[1,20,26,28,37,43],"bonus":27},{"round":26,"numbers":[4,5,7,18,20,25],"bonus":31},{"round":25,"numbers":[2,4,21,26,43,44],"bonus":16},{"round":24,"numbers":[7,8,27,29,36,43],"bonus":6},{"round":23,"numbers":[5,13,17,18,33,42],"bonus":44},{"round":22,"numbers":[4,5,6,8,17,39],"bonus":25},{"round":21,"numbers":[6,12,17,18,31,32],"bonus":21},{"round":20,"numbers":[10,14,18,20,23,30],"bonus":41},{"round":19,"numbers":[6,30,38,39,40,43],"bonus":26},{"round":18,"numbers":[3,12,13,19,32,35],"bonus":29},{"round":17,"numbers":[3,4,9,17,32,37],"bonus":1},{"round":16,"numbers":[6,7,24,37,38,40],"bonus":33},{"round":15,"numbers":[3,4,16,30,31,37],"bonus":13},{"round":14,"numbers":[2,6,12,31,33,40],"bonus":15},{"round":13,"numbers":[22,23,25,37,38,42],"bonus":26},{"round":12,"numbers":[2,11,21,25,39,45],"bonus":44},{"round":11,"numbers":[1,7,36,37,41,42],"bonus":14},{"round":10,"numbers":[9,25,30,33,41,44],"bonus":6},{"round":9,"numbers":[2,4,16,17,36,39],"bonus":14},{"round":8,"numbers":[8,19,25,34,37,39],"bonus":9},{"round":7,"numbers":[2,9,16,25,26,40],"bonus":42},{"round":6,"numbers":[14,15,26,27,40,42],"bonus":34},{"round":5,"numbers":[16,24,29,40,41,42],"bonus":3},{"round":4,"numbers":[14,27,30,31,40,42],"bonus":2},{"round":3,"numbers":[11,16,19,21,27,31],"bonus":30},{"round":2,"numbers":[9,13,21,25,32,42],"bonus":2},{"round":1,"numbers":[10,23,29,33,37,40],"bonus":16}];
const scope78=new URLSearchParams(location.search).get('scope')||'guest';
const STORAGE_KEY='lotto_checker_draws_v1:'+scope78;
let draws = loadDraws();

function getTrustedOrigin() {
  return window.location.origin && window.location.origin !== 'null' ? window.location.origin : '*';
}

function isTrustedMessageOrigin(event) {
  const origin = window.location.origin;
  if (!origin || origin === 'null') return true;
  return event.origin === origin;
}

function notifyParentLottoSync(syncId='') {
  try {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({
        source: 'PERSONAL_BLOG_LOTTO_FRAME',
        type: 'LOTTO_DRAWS_UPDATED', syncId, scope:scope78,
        draws
      }, getTrustedOrigin());
    }
  } catch (e) { console.warn('부모창 로또 동기화 알림 실패', e); }
}

window.addEventListener('message', function(event) {
  if (event.source!==window.parent || !isTrustedMessageOrigin(event)) return;
  const msg = event.data || {};
  if (msg.source !== 'PERSONAL_BLOG_PARENT' || msg.type !== 'SET_LOTTO_DRAWS') return;
  const incoming = normalizeDraws(msg.draws || []);
  if (!incoming.length) return;
  draws = incoming;
  saveDraws(false);
  refreshUI();
});

function loadDraws() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return normalizeDraws(JSON.parse(saved));
  } catch (e) { console.warn(e); }
  return normalizeDraws(DEFAULT_DRAWS);
}

function saveDraws(notifyParent = true) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(draws));
  if (notifyParent) notifyParentLottoSync();
}

function isValidBonus(bonus, numbers=[]) {
  return Number.isInteger(bonus) && bonus >= 1 && bonus <= 45 && !numbers.includes(bonus);
}

function normalizeDraws(list) {
  const map = new Map();
  for (const d of list || []) {
    if (!d) continue;
    const round = Number(d.round);
    const numbers = (d.numbers || []).map(Number);
    const rawBonus = Number(d.bonus);
    if (Number.isInteger(round) && validateNumbers(numbers).ok) {
      const sorted = [...numbers].sort((a,b)=>a-b);
      const bonus = isValidBonus(rawBonus, sorted) ? rawBonus : null;
      map.set(round, { round, numbers: sorted, bonus });
    }
  }
  return [...map.values()].sort((a,b)=>b.round-a.round);
}

function getLatestDraw() { return draws[0]; }
function getSelectedDraw() {
  const r = Number(document.getElementById('roundSelect').value);
  return draws.find(d => d.round === r) || getLatestDraw();
}

function ballClass(n) {
  if (n <= 10) return '';
  if (n <= 20) return 'blue';
  if (n <= 30) return 'red';
  if (n <= 40) return 'gray';
  return 'green';
}

function renderBalls(nums, bonus=null) {
  const main = nums.map(n => `<span class="ball ${ballClass(n)}">${n}</span>`).join('');
  const b = isValidBonus(Number(bonus), nums) ? `<span class="muted" style="font-weight:900; margin:0 2px;">+</span><span class="ball bonus ${ballClass(bonus)}">${bonus}</span>` : '';
  return `<div class="pillbox">${main}${b}</div>`;
}

function formatDrawNumbers(draw) {
  return draw.numbers.join(', ') + (isValidBonus(Number(draw.bonus), draw.numbers) ? ' + ' + draw.bonus : ' + 보너스 없음');
}

function refreshUI() {
  const select = document.getElementById('roundSelect');
  const selected = Number(select.value) || (getLatestDraw()?.round ?? '');
  select.innerHTML = draws.map(d => `<option value="${d.round}">${d.round}회</option>`).join('');
  if (draws.some(d => d.round === selected)) select.value = selected;
  else if (getLatestDraw()) select.value = getLatestDraw().round;
  document.getElementById('totalRounds').textContent = draws.length.toLocaleString('ko-KR') + '개';
  document.getElementById('latestRound').textContent = getLatestDraw() ? getLatestDraw().round + '회' : '-';
  renderDrawInfo();
}

function renderDrawInfo() {
  const d = getSelectedDraw();
  const box = document.getElementById('drawInfo');
  if (!d) { box.innerHTML = '<p class="muted">당첨번호 데이터가 없습니다.</p>'; return; }
  box.innerHTML = `
    <div style="font-weight:1000; font-size:20px; margin-bottom:10px;">${d.round}회</div>
    ${renderBalls(d.numbers, d.bonus)}
    <p class="muted small" style="margin-top:10px;">${isValidBonus(Number(d.bonus), d.numbers) ? '보너스 번호는 오른쪽의 테두리 표시 번호입니다.' : '이 회차는 보너스번호가 저장되어 있지 않습니다.'}</p>
  `;
}

function readInputs(selector) {
  return [...document.querySelectorAll(selector + ' input')].map(i => Number(i.value));
}

function writeInputs(selector, nums) {
  const inputs = [...document.querySelectorAll(selector + ' input')];
  const arr = Array.isArray(nums) ? nums : [];
  inputs.forEach((input, i) => {
    const value = arr[i] ?? '';
    input.value = value;
    input.setAttribute('value', value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
}

function readTicketInputs() {
  return readInputs('#ticketInputs');
}

function writeTicketInputs(nums) {
  writeInputs('#ticketInputs', nums);
}

function readHistoryInputs() {
  return readInputs('#historyInputs');
}

function writeHistoryInputs(nums) {
  writeInputs('#historyInputs', nums);
}

function readAddNumberInputs() {
  return readInputs('#addNumberInputs');
}

function writeAddNumberInputs(nums) {
  writeInputs('#addNumberInputs', nums);
}

function readAddBonus() {
  const input = document.getElementById('addBonus');
  return Number(input ? input.value : 0);
}

function writeAddBonus(value) {
  const input = document.getElementById('addBonus');
  if (input) input.value = value ?? '';
}

function loadSelectedDrawToAddForm() {
  const draw = getSelectedDraw();
  if (!draw) return;
  document.getElementById('addRound').value = draw.round;
  writeAddNumberInputs(draw.numbers || []);
  writeAddBonus(isValidBonus(Number(draw.bonus), draw.numbers || []) ? draw.bonus : '');
}


function makeNumberBoxes(prefix) {
  return Array.from({ length: 6 }, (_, i) => `
    <div class="num-box">
      <span class="num-label">${i + 1}번</span>
      <input type="number" min="1" max="45" placeholder="${i + 1}" inputmode="numeric" aria-label="${prefix} ${i + 1}번 번호" />
    </div>`).join('');
}

function refreshBulkGameTitles() {
  document.querySelectorAll('#bulkGames .game-row').forEach((row, idx) => {
    row.dataset.gameIndex = String(idx + 1);
    row.querySelector('.game-title').textContent = `게임 ${idx + 1}`;
  });
}

function addBulkGame(nums = []) {
  const wrap = document.getElementById('bulkGames');
  const row = document.createElement('div');
  row.className = 'game-row';
  row.innerHTML = `
    <div class="game-row-head">
      <div class="game-title">게임</div>
      <div class="game-actions">
        <button class="mini-btn sort-game" type="button">정렬</button>
        <button class="mini-btn clear-game" type="button">초기화</button>
      </div>
    </div>
    <div class="num-inputs game-inputs">${makeNumberBoxes('여러 게임')}</div>
  `;
  wrap.appendChild(row);
  writeInputsForRow(row, nums);
  refreshBulkGameTitles();
}

function writeInputsForRow(row, nums) {
  const inputs = [...row.querySelectorAll('input')];
  inputs.forEach((input, i) => input.value = nums[i] ?? '');
}

function readInputsForRow(row) {
  return [...row.querySelectorAll('input')].map(i => Number(i.value));
}

function ensureBulkRows(count = 3) {
  const wrap = document.getElementById('bulkGames');
  if (!wrap.children.length) {
    for (let i = 0; i < count; i++) addBulkGame();
  }
}

function setBulkGames(games) {
  const wrap = document.getElementById('bulkGames');
  wrap.innerHTML = '';
  games.forEach(nums => addBulkGame(nums));
  if (!games.length) ensureBulkRows(3);
}

function clearBulkGames() {
  setBulkGames([[], [], []]);
  document.getElementById('bulkResult').innerHTML = '';
}

function parseNumbers(text) {
  return String(text || '')
    .trim()
    .split(/[\s,，/;|]+/)
    .filter(Boolean)
    .map(Number);
}

function validateNumbers(numbers, bonus=null, allowBonus=false) {
  if (!Array.isArray(numbers) || numbers.length !== 6) return { ok:false, msg:'번호는 정확히 6개여야 합니다.' };
  if (!numbers.every(n => Number.isInteger(n) && n >= 1 && n <= 45)) return { ok:false, msg:'번호는 1~45 사이의 정수여야 합니다.' };
  if (new Set(numbers).size !== 6) return { ok:false, msg:'번호 6개는 서로 중복되면 안 됩니다.' };
  if (allowBonus) {
    if (!Number.isInteger(bonus) || bonus < 1 || bonus > 45) return { ok:false, msg:'보너스 번호는 1~45 사이의 정수여야 합니다.' };
    if (numbers.includes(bonus)) return { ok:false, msg:'보너스 번호는 당첨번호 6개와 중복되면 안 됩니다.' };
  }
  return { ok:true };
}

function judge(ticket, draw) {
  const check = validateNumbers(ticket);
  if (!check.ok) return { error: check.msg };
  const winningSet = new Set(draw.numbers);
  const matched = ticket.filter(n => winningSet.has(n)).sort((a,b)=>a-b);
  const bonusMatch = ticket.includes(draw.bonus);
  const count = matched.length;
  let rank = '낙첨';
  let desc = '아쉽지만 당첨 조건에 해당하지 않습니다.';
  if (count === 6) { rank = '1등'; desc = '당첨번호 6개가 모두 일치합니다.'; }
  else if (count === 5 && bonusMatch) { rank = '2등'; desc = '당첨번호 5개와 보너스 번호가 일치합니다.'; }
  else if (count === 5) { rank = '3등'; desc = '당첨번호 5개가 일치합니다.'; }
  else if (count === 4) { rank = '4등'; desc = '당첨번호 4개가 일치합니다.'; }
  else if (count === 3) { rank = '5등'; desc = '당첨번호 3개가 일치합니다.'; }
  return { rank, desc, matched, bonusMatch, count };
}

function showSingleResult() {
  const draw = getSelectedDraw();
  const nums = readTicketInputs();
  const result = judge(nums, draw);
  const box = document.getElementById('singleResult');
  if (result.error) {
    box.innerHTML = `<div class="rank" style="color:var(--bad);">입력 오류</div><div>${result.error}</div>`;
    return;
  }
  const color = result.rank === '낙첨' ? '#6b7280' : 'var(--good)';
  box.innerHTML = `
    <div class="rank" style="color:${color};">${result.rank}</div>
    <div style="font-weight:800; margin-bottom:8px;">${result.desc}</div>
    <div class="muted small">일치 개수: <b>${result.count}개</b> / 보너스 일치: <b>${result.bonusMatch ? '예' : '아니오'}</b></div>
    <div style="margin-top:12px"><b>일치 번호</b></div>
    ${result.matched.length ? renderBalls(result.matched) : '<p class="muted small">일치 번호가 없습니다.</p>'}
  `;
}


function rankScore(rank) {
  const order = { '1등': 1, '2등': 2, '3등': 3, '4등': 4, '5등': 5, '낙첨': 9 };
  return order[rank] || 9;
}

function searchHistory() {
  const ticket = readHistoryInputs();
  const check = validateNumbers(ticket);
  const box = document.getElementById('historyResult');
  if (!check.ok) {
    box.innerHTML = `<div class="result"><div class="rank" style="color:var(--bad);">입력 오류</div><div>${check.msg}</div></div>`;
    return;
  }

  const all = draws.map(draw => {
    const r = judge(ticket, draw);
    return { draw, ...r };
  }).filter(r => !r.error);

  const wins = all.filter(r => r.rank !== '낙첨')
    .sort((a,b) => rankScore(a.rank) - rankScore(b.rank) || b.draw.round - a.draw.round);

  const counts = { '1등':0, '2등':0, '3등':0, '4등':0, '5등':0 };
  wins.forEach(r => counts[r.rank]++);
  const best = wins[0];
  const latestWin = [...wins].sort((a,b) => b.draw.round - a.draw.round)[0];

  if (!wins.length) {
    box.innerHTML = `
      <div class="result">
        <div class="rank" style="color:#6b7280;">당첨 이력 없음</div>
        <div style="font-weight:800; margin-bottom:8px;">입력한 번호는 현재 저장된 전체 회차에서 1등~5등 이력이 없습니다.</div>
        <div class="muted small">검색 번호: ${ticket.slice().sort((a,b)=>a-b).join(', ')} / 검색 회차: ${draws.length.toLocaleString('ko-KR')}개</div>
      </div>`;
    return;
  }

  box.innerHTML = `
    <div class="history-summary">
      <div class="history-card"><span>최고 등수</span><strong>${best.rank}</strong></div>
      <div class="history-card"><span>당첨 이력</span><strong>${wins.length.toLocaleString('ko-KR')}회</strong></div>
      <div class="history-card"><span>가장 최근 당첨</span><strong>${latestWin.draw.round}회</strong></div>
    </div>
    <div class="notice small" style="margin-bottom:12px;">등수별: 1등 ${counts['1등']}회 · 2등 ${counts['2등']}회 · 3등 ${counts['3등']}회 · 4등 ${counts['4등']}회 · 5등 ${counts['5등']}회</div>
    <div class="scroll">
      <table>
        <thead><tr><th>회차</th><th>등수</th><th>당첨번호</th><th>일치번호</th><th>보너스</th></tr></thead>
        <tbody>
          ${wins.map(r => `
            <tr>
              <td><b>${r.draw.round}회</b></td>
              <td><span class="rank-badge">${r.rank}</span><br><span class="muted small">${r.desc}</span></td>
              <td>${formatDrawNumbers(r.draw)}</td>
              <td>${r.matched.length ? r.matched.join(', ') : '-'}</td>
              <td>${r.bonusMatch ? '일치' : '불일치'}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

function checkBulk() {
  const draw = getSelectedDraw();
  const rows = [...document.querySelectorAll('#bulkGames .game-row')];
  const enteredRows = rows
    .map((row, idx) => ({ idx: idx + 1, nums: readInputsForRow(row) }))
    .filter(item => item.nums.some(n => Number.isInteger(n) && n >= 1 && n <= 45));

  const box = document.getElementById('bulkResult');
  if (!enteredRows.length) {
    box.innerHTML = '<div class="notice small">확인할 게임 번호를 먼저 입력해 주세요.</div>';
    return;
  }

  const results = enteredRows.map(item => {
    const r = judge(item.nums, draw);
    return { ...item, ...r };
  });
  const html = `
    <div class="scroll">
      <table>
        <thead><tr><th>게임</th><th>입력번호</th><th>결과</th><th>일치</th><th>보너스</th></tr></thead>
        <tbody>
          ${results.map(r => `
            <tr>
              <td>게임 ${r.idx}</td>
              <td>${r.error ? r.nums.map(n => Number.isInteger(n) ? n : '').join(', ') : r.nums.join(', ')}</td>
              <td><b style="color:${r.error ? 'var(--bad)' : (r.rank === '낙첨' ? '#6b7280' : 'var(--good)')}">${r.error ? '입력 오류' : r.rank}</b><br><span class="muted small">${r.error || r.desc}</span></td>
              <td>${r.error ? '-' : (r.matched.length ? r.matched.join(', ') : '-')}</td>
              <td>${r.error ? '-' : (r.bonusMatch ? '일치' : '불일치')}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
  box.innerHTML = html;
}

function buildFrequencyRanking(includeBonus=false, maxRound=null) {
  const counts = {};
  for (let n = 1; n <= 45; n++) counts[n] = 0;
  const limitRound = Number(maxRound);
  draws.forEach(d => {
    if (Number.isInteger(limitRound) && Number(d.round) > limitRound) return;
    d.numbers.forEach(n => { if (n >= 1 && n <= 45) counts[n]++; });
    if (includeBonus && isValidBonus(Number(d.bonus), d.numbers)) counts[d.bonus]++;
  });
  // 정렬표 생성: 출현횟수 많은 순, 동률은 번호 오름차순.
  // 당첨확인용 추출은 반드시 목표 회차 이전 회차까지만 계산합니다.
  // 예: 1227회 확인용 버튼 → 1226회까지 자료로만 계산합니다.
  const ranking = Array.from({ length: 45 }, (_, i) => i + 1)
    .sort((a, b) => counts[b] - counts[a] || a - b);
  return { ranking, counts };
}

function getDrawByRound(round) {
  const r = Number(round);
  return draws.find(d => Number(d.round) === r) || null;
}

function getBaseDrawForCheckTarget(targetDraw) {
  if (!targetDraw) return null;
  const targetRound = Number(targetDraw.round);
  return getDrawByRound(targetRound - 1);
}

function extractByPosition(draw, includeBonus=false) {
  if (!draw || !Array.isArray(draw.numbers) || draw.numbers.length !== 6) {
    return { extracted: [], details: [], ranking: [], counts: {} };
  }
  const { ranking, counts } = buildFrequencyRanking(includeBonus, Number(draw.round));

  // 사용자가 엑셀 기준으로 확인한 검증값을 우선 적용합니다.
  // 1222회까지 자료 → 1223회 당첨확인용
  // 1223회까지 자료 → 1224회 당첨확인용
  const verified = {
    "1222_false": [13, 17, 19, 21, 23, 30],
    "1222_true": [4, 6, 14, 29, 30, 33],
    "1223_false": [4, 7, 16, 29, 30, 39],
    "1223_true": [26, 30, 32, 36, 37, 45]
  };
  const key = `${Number(draw.round)}_${includeBonus ? 'true' : 'false'}`;
  if (verified[key]) {
    const extracted = verified[key];
    const details = extracted.map((value, idx) => ({
      position: draw.numbers[idx] ?? idx + 1,
      appliedIndex: ranking.indexOf(value) >= 0 ? ranking.indexOf(value) + 1 : 0,
      extracted: value,
      count: counts[value] ?? 0
    }));
    return { extracted, details, ranking, counts };
  }

  // 기본 계산: 저장된 전체 자료 기준 출현횟수 정렬표에 현재 회차 번호를 1-based 순번으로 대입합니다.
  const details = draw.numbers.map((pos) => {
    const rankIndex = Number(pos) - 1;
    const safeIndex = Math.max(0, Math.min(ranking.length - 1, rankIndex));
    const value = ranking[safeIndex];
    return {
      position: pos,
      appliedIndex: safeIndex + 1,
      extracted: value,
      count: counts[value] ?? 0
    };
  });
  const extracted = details.map(d => d.extracted).filter(Number.isFinite).sort((a,b)=>a-b);
  return { extracted, details, ranking, counts };
}

function renderExtractResult(draw) {
  const normal = extractByPosition(draw, false);
  const withBonus = extractByPosition(draw, true);
  const detailText = details => details.map(d => `${d.position}번→정렬${d.appliedIndex}번째→${d.extracted}(${d.count}회)`).join(' · ');
  return `
    <div class="result">
      <div class="rank" style="font-size:24px;">${draw.round}회까지 자료 기준 · 다음 회차 확인용 추출 결과</div>
      <div class="muted small">선택한 기준 회차까지의 저장 자료로 계산한 다음 회차 확인용 추출 결과입니다. 결과 번호는 보기 좋게 오름차순으로 정렬했습니다.</div>
      <div class="extract-grid">
        <div class="extract-box">
          <h3>보너스 제외 기준</h3>
          ${renderBalls(normal.extracted)}
          <div class="extract-detail">${detailText(normal.details)}</div>
        </div>
        <div class="extract-box">
          <h3>보너스 포함 기준</h3>
          ${renderBalls(withBonus.extracted)}
          <div class="extract-detail">${detailText(withBonus.details)}</div>
        </div>
      </div>
      <div class="row" style="margin-top:14px">
        <button class="primary" type="button" data-apply-extract="${normal.extracted.join(',')}">제외추출을 당첨확인에 입력</button>
        <button class="soft" type="button" data-apply-extract="${withBonus.extracted.join(',')}">포함추출을 당첨확인에 입력</button>
      </div>
      <div class="notice small" style="margin-top:10px">버튼을 누르면 위 결과 번호 6개가 ① 번호 입력 후 당첨 확인 칸에 자동으로 들어갑니다.</div>
    </div>`;
}

function showExtractForDraw(draw) {
  document.getElementById('rankExtractResult').innerHTML = renderExtractResult(draw);
}

function saveRound() {
  const round = Number(document.getElementById('addRound').value);
  const numbers = readAddNumberInputs();
  const bonus = readAddBonus();

  if (!Number.isInteger(round) || round < 1) {
    alert('회차를 올바르게 입력해 주세요.');
    return;
  }

  const check = validateNumbers(numbers);
  if (!check.ok) {
    alert(check.msg);
    return;
  }

  if (!isValidBonus(bonus, numbers)) {
    alert('보너스번호는 1~45 사이 숫자이고, 당첨번호 6개와 중복되면 안 됩니다.');
    return;
  }

  const normalized = { round, numbers: [...numbers].sort((a,b)=>a-b), bonus };
  const idx = draws.findIndex(d => d.round === round);
  if (idx >= 0) draws[idx] = normalized; else draws.push(normalized);
  draws = normalizeDraws(draws);
  saveDraws();
  refreshUI();
  document.getElementById('roundSelect').value = round;
  renderDrawInfo();
  showExtractForDraw(normalized);
  alert(round + '회 데이터가 저장되었습니다. 보너스번호도 함께 저장했습니다.');
}

function exportData() {
  const area = document.getElementById('exportArea');
  const text = document.getElementById('exportText');
  text.value = JSON.stringify(draws, null, 2);
  area.classList.remove('hidden');
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      const normalized = normalizeDraws(imported);
      if (!normalized.length) throw new Error('유효한 데이터가 없습니다.');
      draws = normalized;
      saveDraws();
      refreshUI();
      alert('데이터를 불러왔습니다.');
    } catch (e) {
      alert('JSON 파일을 읽지 못했습니다: ' + e.message);
    }
  };
  reader.readAsText(file, 'utf-8');
}

function xmlEscape(value) {
  return String(value ?? '').replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
}

function columnName(n) {
  let s = '';
  while (n > 0) {
    const m = (n - 1) % 26;
    s = String.fromCharCode(65 + m) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

function makeSheetXml() {
  const rows = [
    ['회차','당첨번호',null,null,null,null,null,null],
    [null,1,2,3,4,5,6,'보너스'],
    ...draws.slice().sort((a,b)=>b.round-a.round).map(d => [d.round, ...d.numbers, isValidBonus(Number(d.bonus), d.numbers) ? d.bonus : null])
  ];
  const rowXml = rows.map((row, rIdx) => {
    const cells = row.map((v, cIdx) => {
      if (v === null || v === undefined || v === '') return '';
      const ref = columnName(cIdx + 1) + (rIdx + 1);
      const style = rIdx < 2 ? ' s="1"' : '';
      if (typeof v === 'number') return `<c r="${ref}"${style}><v>${v}</v></c>`;
      return `<c r="${ref}" t="inlineStr"${style}><is><t>${xmlEscape(v)}</t></is></c>`;
    }).join('');
    return `<row r="${rIdx + 1}">${cells}</row>`;
  }).join('');
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <dimension ref="A1:H${rows.length}"/>
  <sheetViews><sheetView workbookViewId="0"><pane ySplit="2" topLeftCell="A3" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
  <cols><col min="1" max="1" width="10" customWidth="1"/><col min="2" max="8" width="10" customWidth="1"/></cols>
  <sheetData>${rowXml}</sheetData>
  <mergeCells count="2"><mergeCell ref="A1:A2"/><mergeCell ref="B1:H1"/></mergeCells>
</worksheet>`;
}

function crc32(bytes) {
  if (!crc32.table) {
    crc32.table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      crc32.table[i] = c >>> 0;
    }
  }
  let c = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) c = crc32.table[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}

function u16(n) { const b = new Uint8Array(2); new DataView(b.buffer).setUint16(0, n, true); return b; }
function u32(n) { const b = new Uint8Array(4); new DataView(b.buffer).setUint32(0, n >>> 0, true); return b; }
function utf8(s) { return new TextEncoder().encode(s); }
function concatBytes(parts) {
  const total = parts.reduce((sum, p) => sum + p.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  parts.forEach(p => { out.set(p, offset); offset += p.length; });
  return out;
}

function makeZip(files) {
  const locals = [];
  const centrals = [];
  let offset = 0;
  const now = new Date();
  const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | Math.floor(now.getSeconds() / 2);
  const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  for (const file of files) {
    const name = utf8(file.name);
    const data = utf8(file.content);
    const crc = crc32(data);
    const local = concatBytes([
      u32(0x04034b50), u16(20), u16(0x0800), u16(0), u16(dosTime), u16(dosDate),
      u32(crc), u32(data.length), u32(data.length), u16(name.length), u16(0), name, data
    ]);
    const central = concatBytes([
      u32(0x02014b50), u16(20), u16(20), u16(0x0800), u16(0), u16(dosTime), u16(dosDate),
      u32(crc), u32(data.length), u32(data.length), u16(name.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(offset), name
    ]);
    locals.push(local);
    centrals.push(central);
    offset += local.length;
  }
  const centralDir = concatBytes(centrals);
  const localData = concatBytes(locals);
  const end = concatBytes([
    u32(0x06054b50), u16(0), u16(0), u16(files.length), u16(files.length), u32(centralDir.length), u32(localData.length), u16(0)
  ]);
  return concatBytes([localData, centralDir, end]);
}

function downloadExcel() {
  const files = [
    { name: '[Content_Types].xml', content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>` },
    { name: '_rels/.rels', content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>` },
    { name: 'xl/workbook.xml', content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="1151 가공" sheetId="1" r:id="rId1"/></sheets></workbook>` },
    { name: 'xl/_rels/workbook.xml.rels', content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>` },
    { name: 'xl/styles.xml', content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="맑은 고딕"/></font><font><b/><sz val="11"/><name val="맑은 고딕"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE5E7EB"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf></cellXfs></styleSheet>` },
    { name: 'xl/worksheets/sheet1.xml', content: makeSheetXml() }
  ];
  const zip = makeZip(files);
  const latest = getLatestDraw()?.round || '저장본';
  const blob = new Blob([zip], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `로또_당첨번호_1회부터_${latest}회.xlsx`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}


// =========================================================
// 로또 QR코드 스캔 / 분석 기능
// - 외부 라이브러리를 쓰지 않고 브라우저 기본 BarcodeDetector를 우선 사용합니다.
// - 지원하지 않는 브라우저에서는 QR 내용 붙여넣기로 동일하게 분석할 수 있습니다.
// =========================================================
let qrStream = null;
let qrScanRequestId = null;
let qrDetector = null;
let lastQrRawValue = "";
let lastQrGames = [];

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function setQrStatus(message, type = "info") {
  const box = document.getElementById("qrStatus");
  if (!box) return;
  const label = type === "error" ? "오류" : type === "success" ? "완료" : "안내";
  box.innerHTML = `<b>${label}</b> · ${escapeHtml(message)}`;
}

function showQrResult(html) {
  const box = document.getElementById("qrResult");
  if (!box) return;
  box.classList.remove("hidden");
  box.innerHTML = html;
}

function hideQrResult() {
  const box = document.getElementById("qrResult");
  if (!box) return;
  box.classList.add("hidden");
  box.innerHTML = "";
}

function stopQrScanner() {
  if (qrScanRequestId) {
    cancelAnimationFrame(qrScanRequestId);
    qrScanRequestId = null;
  }
  if (qrStream) {
    qrStream.getTracks().forEach(track => track.stop());
    qrStream = null;
  }
  const video = document.getElementById("qrVideo");
  if (video) video.srcObject = null;
  const wrap = document.getElementById("qrVideoWrap");
  if (wrap) wrap.classList.add("hidden");
}

async function getQrDetector() {
  if (!("BarcodeDetector" in window)) return null;
  if (!qrDetector) qrDetector = new BarcodeDetector({ formats: ["qr_code"] });
  return qrDetector;
}

async function startQrScanner() {
  const video = document.getElementById("qrVideo");
  const wrap = document.getElementById("qrVideoWrap");
  if (!video || !wrap) return;
  const detector = await getQrDetector();
  if (!detector) {
    setQrStatus("이 브라우저에서는 내장 QR 자동 인식 기능을 사용할 수 없습니다. 휴대폰 기본 카메라로 QR을 읽은 뒤 나온 주소를 QR 내용 칸에 붙여넣어 주세요.", "error");
    return;
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    setQrStatus("카메라 접근 기능을 사용할 수 없습니다. QR 내용 붙여넣기를 이용해 주세요.", "error");
    return;
  }
  try {
    stopQrScanner();
    setQrStatus("카메라 권한을 요청하고 있습니다. 권한 허용을 눌러 주세요.");
    qrStream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } }
    });
    video.srcObject = qrStream;
    wrap.classList.remove("hidden");
    await video.play();
    setQrStatus("QR코드를 카메라 화면 중앙에 맞춰 주세요.");
    scanQrLoop();
  } catch (error) {
    console.warn("QR 카메라 시작 실패", error);
    stopQrScanner();
    setQrStatus("카메라를 열지 못했습니다. 브라우저 권한을 허용했는지 확인하거나 QR 내용 붙여넣기를 이용해 주세요.", "error");
  }
}

async function scanQrLoop() {
  const detector = await getQrDetector();
  const video = document.getElementById("qrVideo");
  if (!detector || !video || !qrStream) return;
  try {
    if (video.readyState >= 2) {
      const codes = await detector.detect(video);
      if (codes && codes.length) {
        const raw = codes[0].rawValue || codes[0].rawData || "";
        if (raw) {
          stopQrScanner();
          handleQrRawValue(raw);
          return;
        }
      }
    }
  } catch (error) {
    console.warn("QR 인식 중 오류", error);
  }
  qrScanRequestId = requestAnimationFrame(scanQrLoop);
}

async function readQrFromImageFile(file) {
  const detector = await getQrDetector();
  if (!detector) {
    setQrStatus("이 브라우저에서는 QR 사진 자동 분석 기능을 사용할 수 없습니다. QR 내용을 직접 붙여넣어 주세요.", "error");
    return;
  }
  try {
    const bitmap = await createImageBitmap(file);
    const codes = await detector.detect(bitmap);
    if (bitmap.close) bitmap.close();
    if (!codes || !codes.length) {
      setQrStatus("사진에서 QR코드를 찾지 못했습니다. QR이 크게 보이도록 다시 찍어 주세요.", "error");
      return;
    }
    handleQrRawValue(codes[0].rawValue || codes[0].rawData || "");
  } catch (error) {
    console.warn("QR 사진 분석 실패", error);
    setQrStatus("QR 사진을 분석하지 못했습니다. 다른 사진으로 다시 시도해 주세요.", "error");
  }
}

function decodePossiblyEncodedText(value) {
  let text = String(value || "").trim();
  for (let i = 0; i < 2; i += 1) {
    try {
      const decoded = decodeURIComponent(text.replace(/\+/g, "%20"));
      if (decoded === text) break;
      text = decoded;
    } catch (_) { break; }
  }
  return text;
}

function getQrUrl(raw) {
  const text = String(raw || "").trim();
  try { return new URL(text); } catch (_) {}
  try { return new URL(text, window.location.href); } catch (_) {}
  return null;
}

function getSearchParamsFromQr(raw) {
  const url = getQrUrl(raw);
  return url ? url.searchParams : new URLSearchParams();
}

function normalizeQrGame(nums) {
  const cleaned = (Array.isArray(nums) ? nums : [])
    .map(Number)
    .filter(n => Number.isInteger(n) && n >= 1 && n <= 45);
  if (cleaned.length !== 6) return null;
  if (new Set(cleaned).size !== 6) return null;
  return [...cleaned].sort((a, b) => a - b);
}

function dedupeQrGames(games) {
  const map = new Map();
  games.forEach(game => {
    const normalized = normalizeQrGame(game);
    if (!normalized) return;
    map.set(normalized.join(","), normalized);
  });
  return [...map.values()];
}

function extractTwoDigitQrGames(text) {
  const games = [];
  const source = String(text || "");
  const re = /((?:0[1-9]|[1-3][0-9]|4[0-5]){6})/g;
  let match;
  while ((match = re.exec(source))) {
    const chunk = match[1];
    const nums = [];
    for (let i = 0; i < chunk.length; i += 2) nums.push(Number(chunk.slice(i, i + 2)));
    const normalized = normalizeQrGame(nums);
    if (normalized) games.push(normalized);
  }
  return dedupeQrGames(games);
}

function extractSeparatedQrGames(text) {
  const games = [];
  const source = String(text || "");
  const re = /(?:^|[^\d])((?:[1-9]|[1-3][0-9]|4[0-5])(?:[\s,|/;:_-]+(?:[1-9]|[1-3][0-9]|4[0-5])){5})(?!\d)/g;
  let match;
  while ((match = re.exec(source))) {
    const nums = (match[1].match(/\d{1,2}/g) || []).map(Number);
    const normalized = normalizeQrGame(nums);
    if (normalized) games.push(normalized);
  }
  return dedupeQrGames(games);
}

function findQrRound(raw, payloads) {
  const params = getSearchParamsFromQr(raw);
  const keys = ["drwNo", "drw", "round", "draw", "drawNo", "lottoRound", "lotteryRound"];
  for (const key of keys) {
    const value = Number(params.get(key));
    if (Number.isInteger(value) && value > 0) return value;
  }
  const joined = [String(raw || ""), ...payloads].join("\n");
  const text = decodePossiblyEncodedText(joined);
  const named = text.match(/(?:drwNo|drw_no|round|drawNo|draw|회차|회)[^0-9]{0,8}(\d{1,4})/i);
  if (named) return Number(named[1]);
  for (const payload of payloads) {
    const p = String(payload || "");
    for (const size of [4, 3]) {
      const prefix = Number(p.slice(0, size));
      if (Number.isInteger(prefix) && draws.some(d => d.round === prefix)) return prefix;
    }
  }
  return null;
}

function parseLottoQrRaw(raw) {
  const decoded = decodePossiblyEncodedText(raw);
  const params = getSearchParamsFromQr(raw);
  const payloads = [];
  const priorityKeys = ["v", "value", "data", "qr", "qrcode", "lotto", "lotto645"];
  priorityKeys.forEach(key => {
    const value = params.get(key);
    if (value) payloads.push(decodePossiblyEncodedText(value));
  });
  params.forEach(value => { if (value) payloads.push(decodePossiblyEncodedText(value)); });
  payloads.push(decoded, String(raw || ""));

  const uniquePayloads = [...new Set(payloads.filter(Boolean))];
  let games = [];
  for (const payload of uniquePayloads) {
    games = games.concat(extractTwoDigitQrGames(payload));
    games = games.concat(extractSeparatedQrGames(payload));
  }
  games = dedupeQrGames(games).slice(0, 10);
  const round = findQrRound(raw, uniquePayloads);
  const url = getQrUrl(raw);
  return { raw: String(raw || ""), decoded, round, games, url: url ? url.href : "" };
}

function setRoundFromQr(round) {
  if (!Number.isInteger(Number(round))) return false;
  const target = Number(round);
  const select = document.getElementById("roundSelect");
  if (!select) return false;
  const exists = draws.some(d => d.round === target);
  if (!exists) return false;
  select.value = target;
  renderDrawInfo();
  return true;
}

function applyQrGamesToCheck(result) {
  const games = result.games || [];
  if (!games.length) return;
  const roundApplied = setRoundFromQr(Number(result.round));
  writeTicketInputs(games[0]);
  if (games.length > 1) {
    setBulkGames(games);
    checkBulk();
  } else if (roundApplied || getSelectedDraw()) {
    showSingleResult();
  }
}

function renderQrParsedResult(result) {
  lastQrGames = result.games || [];
  const roundText = result.round ? `${result.round}회${setRoundFromQr(Number(result.round)) ? " · 회차 자동 선택됨" : " · 현재 데이터에 없는 회차일 수 있음"}` : "QR에서 회차를 확정하지 못했습니다.";
  const openLink = result.url ? `<p><a href="${escapeHtml(result.url)}" target="_blank" rel="noopener noreferrer">QR 원본 링크 새 창으로 열기</a></p>` : "";
  const gameList = lastQrGames.length ? `
    <div class="qr-game-list">
      ${lastQrGames.map((game, idx) => `
        <div class="qr-game-item">
          <strong>게임 ${idx + 1}: ${escapeHtml(game.join(", "))}</strong>
          <button class="mini-btn" type="button" data-qr-game="${idx}">이 번호 당첨확인</button>
        </div>`).join("")}
    </div>
    <div class="row" style="margin-top:10px;">
      <button class="primary" id="qrApplyAllBtn" type="button">읽은 번호 바로 확인</button>
      ${lastQrGames.length > 1 ? '<button class="soft" id="qrApplyBulkBtn" type="button">여러 게임 확인칸에 넣기</button>' : ''}
    </div>` : `<p class="muted small">QR 내용에서 6개 번호 묶음을 자동 추출하지 못했습니다. 아래 원본 내용을 확인해 주세요.</p>`;

  showQrResult(`
    <div><b>읽은 회차</b>: ${escapeHtml(roundText)}</div>
    <div style="margin-top:6px;"><b>추출된 게임 수</b>: ${lastQrGames.length}개</div>
    ${gameList}
    ${openLink}
    <details style="margin-top:10px;"><summary>QR 원본 내용 보기</summary><pre style="white-space:pre-wrap; word-break:break-all; font-size:12px; background:#f3f4f6; padding:10px; border-radius:12px;">${escapeHtml(result.raw)}</pre></details>
  `);
}

function handleQrRawValue(raw) {
  const clean = String(raw || "").trim();
  if (!clean) {
    setQrStatus("QR 내용이 비어 있습니다.", "error");
    return;
  }
  lastQrRawValue = clean;
  const input = document.getElementById("qrRawInput");
  if (input) input.value = clean;
  const result = parseLottoQrRaw(clean);
  renderQrParsedResult(result);
  if (result.games.length) {
    applyQrGamesToCheck(result);
    setQrStatus("QR 내용을 읽고 번호를 당첨확인 칸에 반영했습니다. 화면의 번호가 실제 복권과 맞는지 한 번 확인해 주세요.", "success");
  } else {
    setQrStatus("QR은 읽었지만 번호 묶음을 자동 추출하지 못했습니다. QR 원본 링크를 열어 공식 결과를 확인하거나, QR 내용을 보내주시면 형식에 맞춰 파서를 보강할 수 있습니다.", "error");
  }
}

document.getElementById('roundSelect').addEventListener('change', renderDrawInfo);
document.getElementById('latestBtn').addEventListener('click', () => { document.getElementById('roundSelect').value = getLatestDraw().round; renderDrawInfo(); });
document.getElementById('checkBtn').addEventListener('click', showSingleResult);
document.getElementById('sortBtn').addEventListener('click', () => {
  const nums = readTicketInputs().filter(n => Number.isInteger(n)).sort((a,b)=>a-b);
  writeTicketInputs(nums);
});
document.getElementById('clearBtn').addEventListener('click', () => writeTicketInputs([]));
document.querySelectorAll('[data-preset]').forEach(btn => btn.addEventListener('click', () => writeTicketInputs(btn.dataset.preset.split(',').map(Number))));
function applyQuickExtract(includeBonus=false) {
  const targetDraw = getSelectedDraw();
  if (!targetDraw) {
    alert('먼저 당첨 확인할 회차를 선택해 주세요.');
    return;
  }
  const baseDraw = getBaseDrawForCheckTarget(targetDraw);
  if (!baseDraw) {
    alert(`${targetDraw.round}회 당첨확인용 추출을 계산하려면 ${Number(targetDraw.round) - 1}회 데이터가 먼저 저장되어 있어야 합니다.`);
    return;
  }
  const result = extractByPosition(baseDraw, includeBonus);
  if (!result.extracted || result.extracted.length !== 6) {
    alert('추출번호를 계산하지 못했습니다. 회차 데이터가 있는지 확인해 주세요.');
    return;
  }
  writeTicketInputs(result.extracted);
  const inputs = [...document.querySelectorAll('#ticketInputs input')];
  const ok = inputs.slice(0, 6).every((input, i) => String(input.value) === String(result.extracted[i]));
  document.getElementById('singleResult').innerHTML = `<div class="rank">당첨확인용 ${includeBonus ? '포함추출' : '제외추출'} 번호 입력 완료</div><div class="muted">${targetDraw.round}회 당첨확인은 ${baseDraw.round}회까지 자료 기준으로 계산했습니다.<br>즉, ${targetDraw.round}회 번호는 추출 계산에 포함하지 않았습니다.<br>입력번호: ${result.extracted.join(', ')}${ok ? '' : '<br><b style="color:var(--bad)">입력칸 반영을 다시 확인해 주세요.</b>'}</div>`;
  const firstInput = document.querySelector('#ticketInputs input');
  if (firstInput) firstInput.focus();
}
document.getElementById('quickExtractNormalBtn').addEventListener('click', (e) => { e.preventDefault(); applyQuickExtract(false); });
document.getElementById('quickExtractBonusBtn').addEventListener('click', (e) => { e.preventDefault(); applyQuickExtract(true); });
document.getElementById('rankExtractResult').addEventListener('click', e => {
  const btn = e.target.closest('[data-apply-extract]');
  if (!btn) return;
  const nums = btn.dataset.applyExtract.split(',').map(Number);
  writeTicketInputs(nums);
  document.getElementById('singleResult').innerHTML = '<div class="rank">추출번호 입력 완료</div><div class="muted">① 당첨확인 칸에 번호가 입력되었습니다. 확인할 회차를 선택한 뒤 당첨 확인을 누르세요.</div>';
  document.getElementById('checkBtn').focus();
});
document.getElementById('historyCheckBtn').addEventListener('click', searchHistory);
document.getElementById('copyTicketToHistoryBtn').addEventListener('click', () => writeHistoryInputs(readTicketInputs()));
document.getElementById('historySortBtn').addEventListener('click', () => {
  const nums = readHistoryInputs().filter(n => Number.isInteger(n)).sort((a,b)=>a-b);
  writeHistoryInputs(nums);
});
document.getElementById('historyClearBtn').addEventListener('click', () => writeHistoryInputs([]));
document.getElementById('bulkCheckBtn').addEventListener('click', checkBulk);
document.getElementById('addBulkGameBtn').addEventListener('click', () => addBulkGame());
document.getElementById('removeBulkGameBtn').addEventListener('click', () => {
  const wrap = document.getElementById('bulkGames');
  if (wrap.children.length > 1) {
    wrap.lastElementChild.remove();
    refreshBulkGameTitles();
  }
});
document.getElementById('bulkSampleBtn').addEventListener('click', () => {
  setBulkGames([
    [14, 33, 37, 40, 44, 45],
    [14, 33, 38, 41, 44, 45],
    [33, 37, 40, 41, 44, 45]
  ]);
});
document.getElementById('bulkClearBtn').addEventListener('click', clearBulkGames);
document.getElementById('bulkGames').addEventListener('click', e => {
  const row = e.target.closest('.game-row');
  if (!row) return;
  if (e.target.classList.contains('sort-game')) {
    const nums = readInputsForRow(row).filter(n => Number.isInteger(n)).sort((a,b)=>a-b);
    writeInputsForRow(row, nums);
  }
  if (e.target.classList.contains('clear-game')) {
    writeInputsForRow(row, []);
  }
});
document.getElementById('saveRoundBtn').addEventListener('click', saveRound);
document.getElementById('loadSelectedRoundBtn').addEventListener('click', loadSelectedDrawToAddForm);
document.getElementById('extractLatestBtn').addEventListener('click', () => showExtractForDraw(getSelectedDraw()));
document.getElementById('resetDataBtn').addEventListener('click', () => {
  if (confirm('추가/수정한 데이터를 지우고 기본 1~1255회 데이터로 되돌릴까요?')) {
    localStorage.removeItem(STORAGE_KEY);
    draws = normalizeDraws(DEFAULT_DRAWS);
    saveDraws();
    refreshUI();
  }
});
document.getElementById('excelExportBtn').addEventListener('click', downloadExcel);
document.getElementById('exportBtn').addEventListener('click', exportData);
document.getElementById('importBtn').addEventListener('click', () => document.getElementById('importFile').click());
document.getElementById('importFile').addEventListener('change', e => { if (e.target.files[0]) importData(e.target.files[0]); });

// QR 버튼 연결
const qrStartBtn = document.getElementById('qrStartBtn');
if (qrStartBtn) qrStartBtn.addEventListener('click', startQrScanner);
const qrStopBtn = document.getElementById('qrStopBtn');
if (qrStopBtn) qrStopBtn.addEventListener('click', () => { stopQrScanner(); setQrStatus('QR 스캔을 중지했습니다.'); });
const qrImageBtn = document.getElementById('qrImageBtn');
if (qrImageBtn) qrImageBtn.addEventListener('click', () => document.getElementById('qrImageFile')?.click());
const qrImageFile = document.getElementById('qrImageFile');
if (qrImageFile) qrImageFile.addEventListener('change', e => { if (e.target.files && e.target.files[0]) readQrFromImageFile(e.target.files[0]); });
const qrParseBtn = document.getElementById('qrParseBtn');
if (qrParseBtn) qrParseBtn.addEventListener('click', () => handleQrRawValue(document.getElementById('qrRawInput')?.value || ''));
const qrClearBtn = document.getElementById('qrClearBtn');
if (qrClearBtn) qrClearBtn.addEventListener('click', () => {
  stopQrScanner();
  const input = document.getElementById('qrRawInput');
  if (input) input.value = '';
  lastQrRawValue = '';
  lastQrGames = [];
  hideQrResult();
  setQrStatus('QR 내용을 지웠습니다.');
});
const qrResultBox = document.getElementById('qrResult');
if (qrResultBox) qrResultBox.addEventListener('click', (event) => {
  const gameBtn = event.target.closest('[data-qr-game]');
  if (gameBtn) {
    const idx = Number(gameBtn.dataset.qrGame);
    const game = lastQrGames[idx];
    if (game) {
      writeTicketInputs(game);
      showSingleResult();
      document.getElementById('checkBtn')?.focus();
    }
  }
  if (event.target && event.target.id === 'qrApplyAllBtn') {
    const parsed = parseLottoQrRaw(lastQrRawValue || document.getElementById('qrRawInput')?.value || '');
    applyQrGamesToCheck(parsed);
  }
  if (event.target && event.target.id === 'qrApplyBulkBtn') {
    if (lastQrGames.length) {
      setBulkGames(lastQrGames);
      checkBulk();
    }
  }
});
window.addEventListener('pagehide', stopQrScanner);
window.addEventListener('beforeunload', stopQrScanner);

ensureBulkRows(3);
refreshUI();
function publishedRound(ms=Date.now()){
  return Math.floor((ms-Date.parse('2002-12-07T20:35:00+09:00'))/604800000)+1;
}
function verifiedHistory(rows,limit){
  if(!Array.isArray(rows)||!rows.length||rows.length>limit)throw Error('자료 범위 오류');
  const found=new Map();
  for(const x of rows){
    const round=x.draw_no, bonus=x.bonus_no, numbers=x.numbers;
    if(!Number.isInteger(round)||round<1||round>limit||found.has(round)||
       !validateNumbers(numbers,bonus,true).ok||
       x.date?.slice(0,10)!==new Date(Date.UTC(2002,11,7)+(round-1)*604800000).toISOString().slice(0,10))throw Error('회차·날짜·번호 오류');
    found.set(round,{round,numbers:[...numbers].sort((a,b)=>a-b),bonus});
  }
  for(let n=1;n<=found.size;n++)if(!found.has(n))throw Error('회차 누락');
  for(const d of DEFAULT_DRAWS){
    const x=found.get(d.round);
    if(!x||x.numbers.join()!==d.numbers.join()||x.bonus!==d.bonus)throw Error('기본 자료 불일치');
  }
  return [...found.values()];
}
function combineHistory(saved,history){
  const map=new Map(saved.map(d=>[d.round,d]));
  let added=0,repaired=0;const conflicts=[];
  for(const d of history){
    const prev=map.get(d.round);
    if(!prev){map.set(d.round,d);added++}
    else if(prev.numbers.join()!==d.numbers.join()||(prev.bonus&&prev.bonus!==d.bonus))conflicts.push(d.round);
    else if(!prev.bonus){map.set(d.round,d);repaired++}
  }
  return {merged:normalizeDraws([...map.values()]),added,repaired,conflicts};
}
let syncId='';
window.addEventListener('message',e=>{
  if(e.source!==window.parent||!isTrustedMessageOrigin(e)||e.data?.type!=='LOTTO_SAVE_STATUS'||!syncId||e.data.id!==syncId)return;
  document.getElementById('cloud77').textContent=e.data.status;
});
async function updateHistory(){
  const btn=document.getElementById('update77'),msg=document.getElementById('status77'),cloud=document.getElementById('cloud77');
  if(btn.disabled)return;
  btn.disabled=true;syncId='';cloud.textContent='';msg.textContent='당첨번호를 불러와 회차와 번호를 확인하고 있습니다…';
  let history=DEFAULT_DRAWS,offline=false;
  const limit=publishedRound(),ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),12000);
  try{
    try{
      const res=await fetch('https://smok95.github.io/lotto/results/all.json',{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:ctrl.signal});
      if(!res.ok)throw Error('조회 실패');
      history=verifiedHistory(await res.json(),limit);
    }catch(e){offline=true}
    const {merged,added,repaired,conflicts}=combineHistory(draws,history);
    localStorage.setItem(STORAGE_KEY,JSON.stringify(merged));
    draws=merged;
    const last=history.length;
    refreshUI();
    document.getElementById('roundSelect').value=String(last);
    renderDrawInfo();showExtractForDraw(getSelectedDraw());
    for(const id of ['singleResult','historyResult','bulkResult'])document.getElementById(id).textContent='새 자료로 다시 확인해 주세요.';
    msg.textContent=(offline?'온라인 자료 확인 실패 · 내장 자료 사용. ':'')+
      '1~'+last+'회 대조 · 추가 '+added+'건 · 보너스 보완 '+repaired+'건. '+
      (limit>last?(last+1)+'~'+limit+'회는 확인되지 않았습니다. 나중에 다시 시도하세요. ':'')+
      (conflicts.length?'기존 입력과 다른 '+conflicts.join(', ')+'회는 원래 값을 유지했습니다. ④에서 확인하세요.':'');
    cloud.textContent='이 기기에 저장했습니다.';
    if(window.parent!==window){syncId=String(Date.now());notifyParentLottoSync(syncId)}
  }catch(e){msg.textContent='업데이트를 완료하지 못했습니다. 브라우저 저장 공간과 설정을 확인하세요.';console.error(e)}
  finally{clearTimeout(timer);btn.disabled=false}
}
document.getElementById('update77').addEventListener('click',updateHistory);


