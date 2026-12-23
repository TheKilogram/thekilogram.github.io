(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=[[`path`,{d:`M5 12h14`}],[`path`,{d:`m12 5 7 7-7 7`}]],t=[[`path`,{d:`M8 2v3`}],[`path`,{d:`M16 2v3`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`}],[`path`,{d:`M3 9h18`}],[`path`,{d:`M8 13h.01`}],[`path`,{d:`M12 13h.01`}],[`path`,{d:`M16 13h.01`}],[`path`,{d:`M8 17h.01`}],[`path`,{d:`M12 17h.01`}],[`path`,{d:`M16 17h.01`}]],n=[[`path`,{d:`m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8`}],[`path`,{d:`M7 14h.01`}],[`path`,{d:`M17 14h.01`}],[`rect`,{width:`18`,height:`8`,x:`3`,y:`10`,rx:`2`}],[`path`,{d:`M5 18v2`}],[`path`,{d:`M19 18v2`}]],r=[[`path`,{d:`M5 21v-6`}],[`path`,{d:`M12 21V3`}],[`path`,{d:`M19 21V9`}]],i=[[`path`,{d:`M20 6 9 17l-5-5`}]],a=[[`path`,{d:`m6 9 6 6 6-6`}]],o=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5`}],[`path`,{d:`M12 17h.01`}]],s=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`line`,{x1:`22`,x2:`18`,y1:`12`,y2:`12`}],[`line`,{x1:`6`,x2:`2`,y1:`12`,y2:`12`}],[`line`,{x1:`12`,x2:`12`,y1:`6`,y2:`2`}],[`line`,{x1:`12`,x2:`12`,y1:`22`,y2:`18`}]],c=[[`path`,{d:`M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528`}]],l=[[`path`,{d:`M10 8h.01`}],[`path`,{d:`M12 12h.01`}],[`path`,{d:`M14 8h.01`}],[`path`,{d:`M16 12h.01`}],[`path`,{d:`M18 8h.01`}],[`path`,{d:`M6 8h.01`}],[`path`,{d:`M7 16h10`}],[`path`,{d:`M8 12h.01`}],[`rect`,{width:`20`,height:`16`,x:`2`,y:`4`,rx:`2`}]],u=[[`path`,{d:`M3 5h.01`}],[`path`,{d:`M3 12h.01`}],[`path`,{d:`M3 19h.01`}],[`path`,{d:`M8 5h13`}],[`path`,{d:`M8 12h13`}],[`path`,{d:`M8 19h13`}]],d=[[`path`,{d:`M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`}],[`circle`,{cx:`12`,cy:`10`,r:`3`}]],f=[[`path`,{d:`M5 12h14`}]],p=[[`path`,{d:`M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z`}],[`circle`,{cx:`13.5`,cy:`6.5`,r:`.5`,fill:`currentColor`}],[`circle`,{cx:`17.5`,cy:`10.5`,r:`.5`,fill:`currentColor`}],[`circle`,{cx:`6.5`,cy:`12.5`,r:`.5`,fill:`currentColor`}],[`circle`,{cx:`8.5`,cy:`7.5`,r:`.5`,fill:`currentColor`}]],m=[[`path`,{d:`M5 12h14`}],[`path`,{d:`M12 5v14`}]],h=[[`path`,{d:`M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15`}],[`circle`,{cx:`18`,cy:`19`,r:`3`}],[`circle`,{cx:`6`,cy:`5`,r:`3`}]],g=[[`circle`,{cx:`18`,cy:`5`,r:`3`}],[`circle`,{cx:`6`,cy:`12`,r:`3`}],[`circle`,{cx:`18`,cy:`19`,r:`3`}],[`line`,{x1:`8.59`,x2:`15.42`,y1:`13.51`,y2:`17.49`}],[`line`,{x1:`15.41`,x2:`8.59`,y1:`6.51`,y2:`10.49`}]],_=[[`path`,{d:`m18 14 4 4-4 4`}],[`path`,{d:`m18 2 4 4-4 4`}],[`path`,{d:`M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22`}],[`path`,{d:`M2 6h1.972a4 4 0 0 1 3.6 2.2`}],[`path`,{d:`M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45`}]],v=[[`path`,{d:`M9 14 4 9l5-5`}],[`path`,{d:`M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11`}]],y=[[`path`,{d:`M18 6 6 18`}],[`path`,{d:`m6 6 12 12`}]],b={};for(let e of`nog 31.34 110.94
bld 35.97 114.84
mol 41.48 90.49
rck2 41.78 89.69
hanm 39.71 91.36
ashb 35.7 79.81
ann 38.98 76.49 Annapolis MD
sc 40.79 77.86 State_College PA
sea 47.61 122.33 Seattle WA
tac 47.25 122.44 Tacoma WA
pdx 45.52 122.68 Portland OR
eug 44.05 123.09 Eugene OR
med 42.33 122.87
red 40.59 122.39
sac 38.58 121.49 Sacramento CA
stk 37.95 121.29 Stockton CA
wad 42.43 87.94
musk 43.23 86.25
sf 37.77 122.42 San_Francisco CA
trc 37.74 121.43
ket 36 120
grape 34.94 118.93
la 34.05 118.24 Los_Angeles CA
snd 32.72 117.16 San_Diego CA
bar 34.89 117.02 Barstow CA
sb 34.1 117.3 San_Bernardino CA
indio 33.72 116.22
bkr 35.27 116.07
lvg 36.17 115.14 Las_Vegas NV
sgu 37.1 113.58
cove 38.58 112.59
slc 40.76 111.89 Salt_Lake_City UT
ogd 41.22 111.97 Ogden UT
tre 41.72 112.18
poc 42.87 112.44 Pocatello ID
ida 43.49 112.03 Idaho_Falls ID
but 46 112.54 Butte MT
hel 46.59 112.03 Helena MT
gft 47.5 111.3 Great_Falls MT
mis 46.87 114
spo 47.66 117.43 Spokane WA
rit 47.13 118.38
ell 46.99 120.55
yak 46.6 120.51
her 45.84 119.29
pen 45.67 118.79
boi 43.62 116.2 Boise ID
twi 42.56 114.46
bur 42.54 113.79
ren 39.53 119.81 Reno NV
win 40.97 117.74
elk 40.83 115.76
yuma 32.69 114.62
phx 33.45 112.07 Phoenix AZ
csg 32.88 111.75
tuc 32.22 110.97 Tucson AZ
fla 35.2 111.65 Flagstaff AZ
kin 35.19 114.05
need 34.85 114.61
gal 35.53 108.74
lrds 32.35 108.71
lc 32.31 106.78 Las_Cruces NM
abq 35.08 106.65 Albuquerque NM
sfe 35.69 105.94 Santa_Fe NM
rat 36.9 104.44
pue 38.25 104.61 Pueblo CO
cos 38.83 104.82 Colorado_Springs CO
den 39.74 104.99 Denver CO
ftc 40.59 105.08 Fort_Collins CO
gjt 39.06 108.55 Grand_Junction CO
vai 39.64 106.37
grr 38.99 110.16
che 41.14 104.82 Cheyenne WY
cas 42.85 106.32 Casper WY
buf 44.35 106.7
bil 45.78 108.5 Billings MT
boz 45.68 111.04 Bozeman MT
grv 41.53 109.47
raw 41.79 107.24
lar 41.31 105.59
rp 44.08 103.23 Rapid_City SD
sxf 43.55 96.73 Sioux_Falls SD
bis 46.8 100.78 Bismarck ND
far 46.88 96.79 Fargo ND
gl 47.1 104.72
gf 47.93 97.03 Grand_Forks ND
sx 42.5 96.4 Sioux_City IA
oma 41.26 95.94 Omaha NE
lin 40.81 96.7 Lincoln NE
gi 40.92 98.34
np 41.14 100.76
jbr 41.02 102.31
str 40.63 103.21
hay 38.88 99.32
sal 38.84 97.61 Salina KS
tpk 39.05 95.68 Topeka KS
kc 39.1 94.58 Kansas_City MO
emp 38.4 96.18
wic 37.69 97.34 Wichita KS

okc 35.47 97.52 Oklahoma_City OK
tul 36.15 95.99 Tulsa OK

jop 37.08 94.51 Joplin MO
sgf 37.21 93.29 Springfield MO
clm 38.95 92.33 Columbia MO
stl 38.63 90.2 St._Louis MO
msp 44.98 93.27 Minneapolis MN
dul 46.79 92.1 Duluth MN
alb 43.65 93.37
roc 43.94 92.44
scl 45.56 94.16
eau 44.81 91.5
tom 43.98 90.5
mad 43.07 89.4 Madison WI
mil 43.04 87.91 Milwaukee WI
gb 44.51 88.02 Green_Bay WI
apl 44.26 88.41
bel 42.51 89.03
rck 42.27 89.09 Rockford IL
prt 43.54 89.46
wau 44.96 89.63
dsm 41.59 93.62 Des_Moines IA
ic 41.66 91.53 Iowa_City IA
dav 41.52 90.58 Davenport IA
las 41.33 89.09
chi 41.88 87.63 Chicago IL
jol 41.53 88.08 Joliet IL
peo 40.69 89.59 Peoria IL
blo 40.48 88.99 Bloomington IL
spi 39.8 89.64 Springfield IL
cha 40.12 88.24 Champaign IL
eff 39.12 88.54
mtv 38.32 88.9
pnl 37.99 88.93
sik 36.88 89.59
elp 31.76 106.49 El_Paso TX
van 31.04 104.83
fst 30.89 102.88
sat 29.42 98.49 San_Antonio TX
cor 27.8 97.4 Corpus_Christi TX
lrd 27.53 99.48 Laredo TX
aus 30.27 97.74 Austin TX
wac 31.55 97.15 Waco TX
dal 32.78 96.8 Dallas TX
dt 33.21 97.13
abi 32.45 99.73 Abilene TX
mid 32 102.08
ama 35.22 101.83 Amarillo TX
lub 33.58 101.86 Lubbock TX
hou 29.76 95.37 Houston TX
glv 29.3 94.8
bmt 30.08 94.13
txk 33.43 94.04 Texarkana TX
shv 32.53 93.75 Shreveport LA
lft 30.22 92.02 Lafayette LA
btr 30.45 91.19 Baton_Rouge LA
no 29.95 90.07 New_Orleans LA
sli 30.28 89.78
ham 30.5 90.46
jaxm 32.3 90.18 Jackson MS
mer 32.36 88.7 Meridian MS
mem 35.15 90.05 Memphis TN
lr 34.75 92.29 Little_Rock AR
fs 35.44 94.31
fay 36.06 94.16 Fayetteville AR
mob 30.69 88.04 Mobile AL
penf 30.43 87.22 Pensacola FL
tal 30.44 84.28 Tallahassee FL
lak 30.19 82.64
jax 30.33 81.66 Jacksonville FL
day 29.21 81.02 Daytona_Beach FL
orl 28.54 81.38 Orlando FL
tam 27.95 82.46 Tampa FL
nap 26.14 81.8
mia 25.76 80.19 Miami FL
ftl 26.12 80.14 Fort_Lauderdale FL
mac 32.84 83.63 Macon GA
sav 32.08 81.09 Savannah GA
atl 33.75 84.39 Atlanta GA
aug 33.47 81.97 Augusta GA
mon 32.38 86.31 Montgomery AL
bir 33.52 86.8 Birmingham AL
tus 33.21 87.57 Tuscaloosa AL
dct 34.6 86.95
cht 35.05 85.31 Chattanooga TN
nas 36.16 86.78 Nashville TN
knx 35.96 83.92 Knoxville TN
dan 36 83.42
tri 36.53 82.51
pad 37.08 88.6 Paducah KY
bg 36.99 86.44 Bowling_Green KY
lou 38.25 85.76 Louisville KY
lex 38.04 84.5 Lexington KY
evn 38.15 87.55
indy 39.77 86.16 Indianapolis IN
fw 41.08 85.14 Fort_Wayne IN
gar 41.59 87.35
por 41.58 87.17
sou 41.68 86.25 South_Bend IN
ang 41.7 85
det 42.33 83.05 Detroit MI
lan 42.73 84.56 Lansing MI
fln 43.01 83.69 Flint MI
hur 42.98 82.42
kz 42.29 85.59 Kalamazoo MI
btc 42.3 85.19
bhr 42.1 86.45
gr 42.96 85.67 Grand_Rapids MI
bay 43.6 83.89
soo 46.5 84.35
tol 41.65 83.54 Toledo OH
cin 39.1 84.51 Cincinnati OH
dyt 39.76 84.19 Dayton OH
col 39.96 83 Columbus OH
cle 41.5 81.69 Cleveland OH
akr 41.08 81.52 Akron OH
lor 41.45 82.18
strg 41.31 81.82
rich 41.26 81.64
you 41.1 80.65 Youngstown OH
cam 40.03 81.59
can 40.8 81.38
whl 40.07 80.72 Wheeling WV
chw 38.35 81.63 Charleston WV
bck 37.78 81.19
mor 39.63 79.95 Morgantown WV
hun 38.42 82.45
clt 35.23 80.84 Charlotte NC
ash 35.6 82.55 Asheville NC
winv 36.1 80.24 Winston-Salem NC
stv 35.78 80.89
gso 36.07 79.79 Greensboro NC
dur 36 78.9 Durham NC
ral 35.78 78.64 Raleigh NC
ben 35.38 78.55
wil 34.23 77.94 Wilmington NC
fync 35.06 78.88
flo 34.2 79.76 Florence SC
colsc 34 81.03 Columbia SC
gvl 34.85 82.4 Greenville SC
spa 34.95 81.93 Spartanburg SC
chs 32.78 79.93 Charleston SC
sn 33.49 80.48
wyt 36.95 81.08
roa 37.27 79.94 Roanoke VA
sta 38.15 79.07
ric 37.54 77.44 Richmond VA
pet 37.23 77.4 Petersburg VA
nor 36.85 76.29 Norfolk VA
midv 39.03 78.27
dc 38.91 77.04 Washington DC
bal 39.29 76.61 Baltimore MD
fre 39.41 77.41 Frederick MD
hag 39.64 77.72 Hagerstown MD
han 39.7 78.18
pit 40.44 80 Pittsburgh PA
was 40.17 80.25
nb 40.15 79.54
bdf 40.02 78.5
har 40.27 76.88 Harrisburg PA
phi 39.95 75.16 Philadelphia PA
all 40.6 75.49 Allentown PA
scr 41.41 75.66 Scranton PA
haz 40.96 76
jon 40.45 76.55
eri 42.13 80.09 Erie PA
gro 41.2 80.1
nyt 40.71 74.01 New_York NY
trk 40.22 74.74
nwa 40.74 74.17 Newark NJ
pocp 41.04 75.62
bufn 42.89 78.88 Buffalo NY
rny 43.16 77.61 Rochester NY
syr 43.05 76.15 Syracuse NY
bng 42.1 75.91 Binghamton NY
albny 42.65 73.76 Albany NY
nbg 41.5 74.01
plt 44.7 73.45
nh 41.31 72.93 New_Haven CT
ht 41.76 72.67 Hartford CT
spr 42.1 72.59 Springfield MA
wor 42.14 72.06
bos 42.36 71.06 Boston MA
pro 41.82 71.41 Providence RI
con 43.21 71.54 Concord NH
wh 43.65 72.32
btv 44.48 73.21 Burlington VT
stj 44.42 72.02
prtme 43.66 70.26 Portland ME
ban 44.8 68.77 Bangor ME
sanYsidro 32.54 117.03
blaine 49 122.76
sweetgrass 49 111.96
pembina 49 97.24
watertown 43.98 75.92
wellesley 44.35 75.98
champlain 45 73.45
highgate 45 73.08
derby 45 72.09
houlton 46.13 67.78
rockingham 34.94 79.84
stokesdale 36.24 79.93
aledo 32.74 97.59
santaMonica 34.01 118.49`.split(`
`)){if(!e.trim())continue;let[t,n,r,i=``,a=``]=e.trim().split(/\s+/);b[t]={lon:-Number(r),lat:Number(n),name:i.replaceAll(`_`,` `),state:a}}var x={},S={},C=[];for(let e of`90 sea ell rit spo mis but boz bil buf rp sxf alb roc tom prt mad bel rck chi gar por sou ang tol lor cle eri bufn rny syr albny spr wor bos
80 sf sac ren win elk slc grv raw lar che jbr np gi lin oma dsm ic dav mol las jol gar por sou ang tol lor strg rich you gro haz pocp nyt
40 bar need kin fla gal abq ama okc fs lr mem nas knx dan ash stv winv gso dur ral ben wil
10 santaMonica la sb indio phx csg tuc lrds lc elp van fst sat hou bmt lft btr no sli mob penf tal lak jax
70 cove grr gjt vai den hay sal tpk kc clm stl eff indy dyt col cam whl was nb bdf han hag fre bal
95 mia ftl day jax sav sn flo fync ben pet ric dc bal phi trk nwa nyt nh pro bos prtme ban houlton
75 mia ftl nap tam lak mac atl cht knx lex cin dyt tol det fln bay soo
94 bil gl bis far scl msp eau tom prt mad mil wad chi gar por bhr kz btc det hur
5 sanYsidro snd la grape ket trc stk sac red med eug pdx tac sea blaine
35 lrd sat aus wac dal dt okc wic emp kc dsm alb msp dul
15 snd sb bar bkr lvg sgu cove slc ogd tre poc ida but hel gft sweetgrass
20 van mid abi dal shv jaxm mer tus bir atl aug colsc flo
65 mob mon bir dct nas bg lou indy gar
25 lc abq sfe rat pue cos den ftc che cas buf
81 dan tri wyt roa sta midv hag har jon haz scr bng syr watertown wellesley
55 no ham jaxm mem sik stl spi blo jol chi
85 mon atl gvl spa clt gso dur pet
64 stl mtv evn lou lex hun chw bck sta ric nor
29 kc oma sx sxf far gf pembina
77 colsc clt stv wyt bck chw cam can akr rich cle
44 okc tul jop sgf stl
84w pdx her pen boi twi bur tre ogd
59 sli mer tus bir cht
76e you pit nb bdf har phi
69n evn indy fw ang btc lan fln hur
49s lft shv
49n fs fay jop kc
30 aledo dal txk lr
24 pnl pad nas cht
71 lou cin col strg cle
79 chw mor was pit gro eri
39 blo las rck2 rck bel mad prt wau
57 sik pnl mtv eff cha chi
26 tri ash spa colsc sn chs
91 nh ht spr wh stj derby
74w dav mol peo blo cha indy cin
45 glv hou dal
41 wad mil apl gb
84e scr nbg ht wor
87 nyt nbg albny plt champlain
22 mem bir
96 musk gr lan det
43 bel mil gb
93 bos con stj
89 con wh btv highgate
88e bng albny
72 hanm spi cha
8 snd yuma csg
88w mol rck2 chi
78 jon all nwa nyt
82 ell yak her
16 mac sav
76w den str jbr
12 btr ham sli
17 phx fla
86w bur poc
68 mor han
37 cor sat
4 tam orl day
27 lub ama
66 midv dc
83 bal har
19 nog tuc
11 bld lvg
73 stokesdale gso ashb rockingham
97 ann bal
99 bdf sc`.split(`
`)){if(!e.trim())continue;let[t,...n]=e.trim().split(/\s+/);C.push(t),x[t]=n;for(let e of n)(S[e]??=[]).push(t)}var w=e=>parseInt(e,10),T=e=>`I-`+w(e),E=Object.keys(b).filter(e=>b[e].name&&S[e]),D=Object.fromEntries(C.map(e=>[e,function(e){return C.filter(t=>t!==e&&x[t].some(t=>S[t].includes(e)))}(e)])),O=(e,t)=>t.length?D[t.at(-1)]:S[e.from],k=(e,t)=>S[e.to].includes(t.at(-1)),A=(e,t)=>Math.round(100*e/t);function ee({from:e,to:t}){let n=S[e].map(e=>[e]),r=new Set(S[e]);for(let e of n){let i=e.at(-1);if(S[t].includes(i))return e;for(let t of D[i])r.has(t)||(r.add(t),n.push([...e,t]))}throw Error(`Disconnected metros`)}function te(e,t){let n=e.from;return t.flatMap((r,i)=>{let a=x[r],o=t[i+1],s=a.indexOf(n);if(!o&&!k(e,t))return[];let c=o?a.filter(e=>S[e].includes(o)).sort((e,t)=>Math.abs(a.indexOf(e)-s)-Math.abs(a.indexOf(t)-s))[0]:e.to,l=a.indexOf(c);return n=c,[s<=l?a.slice(s,l+1):a.slice(l,s+1).reverse()]})}function ne(e,t){let n=e.trim().match(/^(?:interstate|i)?[ -]*(\d{1,3})(?:[ -]*(east|west|north|south|[ewns]))?$/i);if(!n)return[];let[,r,i]=n;return t.filter(e=>w(e)===Number(r)&&(!i||e.endsWith(i[0].toLowerCase())))}function re(e=new Date){return Math.floor(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5)}var j=[];for(let e of E)if(!(S[e].length<2))for(let t of E){let n=b[e],r=b[t];Math.hypot((n.lon-r.lon)*.77,n.lat-r.lat)<9||S[e].some(e=>S[t].includes(e))||j.push({from:e,to:t})}for(var ie=((e,t)=>t?ie(t,e%t):e),ae=Math.round(j.length*.61803399);ie(ae,j.length)!==1;)ae++;var oe=j.findIndex(e=>e.from===`den`&&e.to===`atl`),se=re(new Date(2026,11,22));function ce(e){return j[((oe+(e-se)*ae)%j.length+j.length)%j.length]}function le(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function ue(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function de(e){let t,n,r;e.length===2?(t=e===le||e===ue?e:et,r=n=e):(t=le,n=(t,n)=>le(e(t),n),r=(t,n)=>e(t)-n);function i(e,r,i=0,a=e.length){if(i<a){if(t(r,r)!==0)return a;do{let t=i+a>>>1;n(e[t],r)<0?i=t+1:a=t}while(i<a)}return i}return{left:i,center:function(e,t,n=0,a=e.length){let o=i(e,t,n,a-1);return o>n&&r(e[o-1],t)>-r(e[o],t)?o-1:o},right:function(e,r,i=0,a=e.length){if(i<a){if(t(r,r)!==0)return a;do{let t=i+a>>>1;n(e[t],r)<=0?i=t+1:a=t}while(i<a)}return i}}}function et(){return 0}var tt=de(le);tt.right,tt.left,de(function(e){return e===null?NaN:+e}).center;var nt=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,n=0;for(let r=0;r<this._n&&r<32;r++){let i=t[r],a=e+i,o=Math.abs(e)<Math.abs(i)?e-(a-i):i-(a-e);o&&(t[n++]=o),e=a}return t[n]=e,this._n=n+1,this}valueOf(){let e=this._partials,t=this._n,n,r,i,a=0;if(t>0){for(a=e[--t];t>0&&(n=a,r=e[--t],a=n+r,!(i=r-(a-n))););t>0&&(i<0&&e[t-1]<0||i>0&&e[t-1]>0)&&(r=i*2,n=a+r,r==n-a&&(a=n))}return a}};function*rt(e){for(let t of e)yield*t}function it(e){return Array.from(rt(e))}var M=1e-6,at=1e-12,N=Math.PI,P=N/2,ot=N/4,F=N*2,I=180/N,L=N/180,R=Math.abs,st=Math.atan,ct=Math.atan2,z=Math.cos,B=Math.sin,lt=Math.sign||function(e){return e>0?1:e<0?-1:0},V=Math.sqrt;function ut(e){return e>1?0:e<-1?N:Math.acos(e)}function H(e){return e>1?P:e<-1?-P:Math.asin(e)}function dt(){}function en(e,t){e&&nn.hasOwnProperty(e.type)&&nn[e.type](e,t)}var tn={Feature:function(e,t){en(e.geometry,t)},FeatureCollection:function(e,t){for(var n=e.features,r=-1,i=n.length;++r<i;)en(n[r].geometry,t)}},nn={Sphere:function(e,t){t.sphere()},Point:function(e,t){e=e.coordinates,t.point(e[0],e[1],e[2])},MultiPoint:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)e=n[r],t.point(e[0],e[1],e[2])},LineString:function(e,t){rn(e.coordinates,t,0)},MultiLineString:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)rn(n[r],t,0)},Polygon:function(e,t){an(e.coordinates,t)},MultiPolygon:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)an(n[r],t)},GeometryCollection:function(e,t){for(var n=e.geometries,r=-1,i=n.length;++r<i;)en(n[r],t)}};function rn(e,t,n){var r=-1,i=e.length-n,a;for(t.lineStart();++r<i;)a=e[r],t.point(a[0],a[1],a[2]);t.lineEnd()}function an(e,t){var n=-1,r=e.length;for(t.polygonStart();++n<r;)rn(e[n],t,1);t.polygonEnd()}new nt,new nt;function on(e){return[ct(e[1],e[0]),H(e[2])]}function sn(e){var t=e[0],n=e[1],r=z(n);return[r*z(t),r*B(t),B(n)]}function cn(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function ln(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function un(e,t){e[0]+=t[0],e[1]+=t[1],e[2]+=t[2]}function dn(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function er(e){var t=V(e[0]*e[0]+e[1]*e[1]+e[2]*e[2]);e[0]/=t,e[1]/=t,e[2]/=t}function tr(e,t){function n(n,r){return n=e(n,r),t(n[0],n[1])}return e.invert&&t.invert&&(n.invert=function(n,r){return(n=t.invert(n,r))&&e.invert(n[0],n[1])}),n}function nr(e,t){return R(e)>N&&(e-=Math.round(e/F)*F),[e,t]}nr.invert=nr;function rr(e){return function(t,n){return t+=e,R(t)>N&&(t-=Math.round(t/F)*F),[t,n]}}function ir(e){var t=rr(e);return t.invert=rr(-e),t}function ar(e,t){var n=z(e),r=B(e),i=z(t),a=B(t);function o(e,t){var o=z(t),s=z(e)*o,c=B(e)*o,l=B(t),u=l*n+s*r;return[ct(c*i-u*a,s*n-l*r),H(u*i+c*a)]}return o.invert=function(e,t){var o=z(t),s=z(e)*o,c=B(e)*o,l=B(t),u=l*i-c*a;return[ct(c*i+l*a,s*n+u*r),H(u*n-s*r)]},o}function or(e,t,n,r,i,a){if(n){var o=z(t),s=B(t),c=r*n;i==null?(i=t+r*F,a=t-c/2):(i=sr(o,i),a=sr(o,a),(r>0?i<a:i>a)&&(i+=r*F));for(var l,u=i;r>0?u>a:u<a;u-=c)l=on([o,-s*z(u),-s*B(u)]),e.point(l[0],l[1])}}function sr(e,t){t=sn(t),t[0]-=e,er(t);var n=ut(-t[1]);return((-t[2]<0?-n:n)+F-M)%F}function cr(){var e=[],t;return{point:function(e,n,r){t.push([e,n,r])},lineStart:function(){e.push(t=[])},lineEnd:dt,rejoin:function(){e.length>1&&e.push(e.pop().concat(e.shift()))},result:function(){var n=e;return e=[],t=null,n}}}function lr(e,t){return R(e[0]-t[0])<M&&R(e[1]-t[1])<M}function ur(e,t,n,r){this.x=e,this.z=t,this.o=n,this.e=r,this.v=!1,this.n=this.p=null}function dr(e,t,n,r,i){var a=[],o=[],s,c;if(e.forEach(function(e){if(!((t=e.length-1)<=0)){var t,n=e[0],r=e[t],c;if(lr(n,r)){if(!n[2]&&!r[2]){for(i.lineStart(),s=0;s<t;++s)i.point((n=e[s])[0],n[1]);i.lineEnd();return}r[0]+=2*M}a.push(c=new ur(n,e,null,!0)),o.push(c.o=new ur(n,null,c,!1)),a.push(c=new ur(r,e,null,!1)),o.push(c.o=new ur(r,null,c,!0))}}),a.length){for(o.sort(t),ei(a),ei(o),s=0,c=o.length;s<c;++s)o[s].e=n=!n;for(var l=a[0],u,d;;){for(var f=l,p=!0;f.v;)if((f=f.n)===l)return;u=f.z,i.lineStart();do{if(f.v=f.o.v=!0,f.e){if(p)for(s=0,c=u.length;s<c;++s)i.point((d=u[s])[0],d[1]);else r(f.x,f.n.x,1,i);f=f.n}else{if(p)for(u=f.p.z,s=u.length-1;s>=0;--s)i.point((d=u[s])[0],d[1]);else r(f.x,f.p.x,-1,i);f=f.p}f=f.o,u=f.z,p=!p}while(!f.v);i.lineEnd()}}}function ei(e){if(t=e.length){for(var t,n=0,r=e[0],i;++n<t;)r.n=i=e[n],i.p=r,r=i;r.n=i=e[0],i.p=r}}function ti(e){return R(e[0])<=N?e[0]:lt(e[0])*((R(e[0])+N)%F-N)}function ni(e,t){var n=ti(t),r=t[1],i=B(r),a=[B(n),-z(n),0],o=0,s=0,c=new nt;i===1?r=P+M:i===-1&&(r=-P-M);for(var l=0,u=e.length;l<u;++l)if(f=(d=e[l]).length)for(var d,f,p=d[f-1],m=ti(p),h=p[1]/2+ot,g=B(h),_=z(h),v=0;v<f;++v,m=b,g=S,_=C,p=y){var y=d[v],b=ti(y),x=y[1]/2+ot,S=B(x),C=z(x),w=b-m,T=w>=0?1:-1,E=T*w,D=E>N,O=g*S;if(c.add(ct(O*T*B(E),_*C+O*z(E))),o+=D?w+T*F:w,D^m>=n^b>=n){var k=ln(sn(p),sn(y));er(k);var A=ln(a,k);er(A);var ee=(D^w>=0?-1:1)*H(A[2]);(r>ee||r===ee&&(k[0]||k[1]))&&(s+=D^w>=0?1:-1)}}return(o<-M||o<M&&c<-at)^s&1}function ri(e,t,n,r){return function(i){var a=t(i),o=cr(),s=t(o),c=!1,l,u,d,f={point:p,lineStart:h,lineEnd:g,polygonStart:function(){f.point=_,f.lineStart=v,f.lineEnd=y,u=[],l=[]},polygonEnd:function(){f.point=p,f.lineStart=h,f.lineEnd=g,u=it(u);var e=ni(l,r);u.length?(c||=(i.polygonStart(),!0),dr(u,ai,e,n,i)):e&&(c||=(i.polygonStart(),!0),i.lineStart(),n(null,null,1,i),i.lineEnd()),c&&=(i.polygonEnd(),!1),u=l=null},sphere:function(){i.polygonStart(),i.lineStart(),n(null,null,1,i),i.lineEnd(),i.polygonEnd()}};function p(t,n){e(t,n)&&i.point(t,n)}function m(e,t){a.point(e,t)}function h(){f.point=m,a.lineStart()}function g(){f.point=p,a.lineEnd()}function _(e,t){d.push([e,t]),s.point(e,t)}function v(){s.lineStart(),d=[]}function y(){_(d[0][0],d[0][1]),s.lineEnd();var e=s.clean(),t=o.result(),n,r=t.length,a,f,p;if(d.pop(),l.push(d),d=null,r){if(e&1){if(f=t[0],(a=f.length-1)>0){for(c||=(i.polygonStart(),!0),i.lineStart(),n=0;n<a;++n)i.point((p=f[n])[0],p[1]);i.lineEnd()}}else r>1&&e&2&&t.push(t.pop().concat(t.shift())),u.push(t.filter(ii))}}return f}}function ii(e){return e.length>1}function ai(e,t){return((e=e.x)[0]<0?e[1]-P-M:P-e[1])-((t=t.x)[0]<0?t[1]-P-M:P-t[1])}var oi=ri(function(){return!0},function(e){var t=NaN,n=NaN,r=NaN,i;return{lineStart:function(){e.lineStart(),i=1},point:function(a,o){var s=a>0?N:-N,c=R(a-t);R(c-N)<M?(e.point(t,n=(n+o)/2>0?P:-P),e.point(r,n),e.lineEnd(),e.lineStart(),e.point(s,n),e.point(a,n),i=0):r!==s&&c>=N&&(R(t-r)<M&&(t-=r*M),R(a-s)<M&&(a-=s*M),n=si(t,n,a,o),e.point(r,n),e.lineEnd(),e.lineStart(),e.point(s,n),i=0),e.point(t=a,n=o),r=s},lineEnd:function(){e.lineEnd(),t=n=NaN},clean:function(){return 2-i}}},function(e,t,n,r){var i;if(e==null)i=n*P,r.point(-N,i),r.point(0,i),r.point(N,i),r.point(N,0),r.point(N,-i),r.point(0,-i),r.point(-N,-i),r.point(-N,0),r.point(-N,i);else if(R(e[0]-t[0])>M){var a=e[0]<t[0]?N:-N;i=n*a/2,r.point(-a,i),r.point(0,i),r.point(a,i)}else r.point(t[0],t[1])},[-N,-P]);function si(e,t,n,r){var i,a,o=B(e-n);return R(o)>M?st((B(t)*(a=z(r))*B(n)-B(r)*(i=z(t))*B(e))/(i*a*o)):(t+r)/2}function ci(e){var t=z(e),n=2*L,r=t>0,i=R(t)>M;function a(e,n){return z(e)*z(n)>t}function o(e,n,r){var i=sn(e),a=sn(n),o=[1,0,0],s=ln(i,a),c=cn(s,s),l=s[0],u=c-l*l;if(!u)return!r&&e;var d=t*c/u,f=-t*l/u,p=ln(o,s),m=dn(o,d);un(m,dn(s,f));var h=p,g=cn(m,h),_=cn(h,h),v=g*g-_*(cn(m,m)-1);if(!(v<0)){var y=V(v),b=dn(h,(-g-y)/_);if(un(b,m),b=on(b),!r)return b;var x=e[0],S=n[0],C=e[1],w=n[1],T;S<x&&(T=x,x=S,S=T);var E=S-x,D=R(E-N)<M,O=D||E<M;if(!D&&w<C&&(T=C,C=w,w=T),O?D?C+w>0^b[1]<(R(b[0]-x)<M?C:w):C<=b[1]&&b[1]<=w:E>N^(x<=b[0]&&b[0]<=S)){var k=dn(h,(-g+y)/_);return un(k,m),[b,on(k)]}}}function s(t,n){var i=r?e:N-e,a=0;return t<-i?a|=1:t>i&&(a|=2),n<-i?a|=4:n>i&&(a|=8),a}return ri(a,function(e){var t,n,c,l,u;return{lineStart:function(){l=c=!1,u=1},point:function(d,f){var p=[d,f],m,h=a(d,f),g=r?h?0:s(d,f):h?s(d+(d<0?N:-N),f):0;if(!t&&(l=c=h)&&e.lineStart(),h!==c&&(!(m=o(t,p))||lr(t,m)||lr(p,m))&&(p[2]=1),h!==c)u=0,h?(e.lineStart(),m=o(p,t),e.point(m[0],m[1])):(m=o(t,p),e.point(m[0],m[1],2),e.lineEnd()),t=m;else if(i&&t&&r^h){var _;!(g&n)&&(_=o(p,t,!0))&&(u=0,r?(e.lineStart(),e.point(_[0][0],_[0][1]),e.point(_[1][0],_[1][1]),e.lineEnd()):(e.point(_[1][0],_[1][1]),e.lineEnd(),e.lineStart(),e.point(_[0][0],_[0][1],3)))}!h||t&&lr(t,p)||e.point(p[0],p[1]),t=p,c=h,n=g},lineEnd:function(){c&&e.lineEnd(),t=null},clean:function(){return u|(l&&c)<<1}}},function(t,r,i,a){or(a,e,n,i,t,r)},r?[0,-e]:[-N,e-N])}function li(e,t,n,r,i,a){var o=e[0],s=e[1],c=t[0],l=t[1],u=0,d=1,f=c-o,p=l-s,m=n-o;if(!(!f&&m>0)){if(m/=f,f<0){if(m<u)return;m<d&&(d=m)}else if(f>0){if(m>d)return;m>u&&(u=m)}if(m=i-o,!(!f&&m<0)){if(m/=f,f<0){if(m>d)return;m>u&&(u=m)}else if(f>0){if(m<u)return;m<d&&(d=m)}if(m=r-s,!(!p&&m>0)){if(m/=p,p<0){if(m<u)return;m<d&&(d=m)}else if(p>0){if(m>d)return;m>u&&(u=m)}if(m=a-s,!(!p&&m<0)){if(m/=p,p<0){if(m>d)return;m>u&&(u=m)}else if(p>0){if(m<u)return;m<d&&(d=m)}return u>0&&(e[0]=o+u*f,e[1]=s+u*p),d<1&&(t[0]=o+d*f,t[1]=s+d*p),!0}}}}}var ui=1e9,di=-ui;function ea(e,t,n,r){function i(i,a){return e<=i&&i<=n&&t<=a&&a<=r}function a(i,a,s,l){var u=0,d=0;if(i==null||(u=o(i,s))!==(d=o(a,s))||c(i,a)<0^s>0)do l.point(u===0||u===3?e:n,u>1?r:t);while((u=(u+s+4)%4)!==d);else l.point(a[0],a[1])}function o(r,i){return R(r[0]-e)<M?i>0?0:3:R(r[0]-n)<M?i>0?2:1:R(r[1]-t)<M?+(i>0):i>0?3:2}function s(e,t){return c(e.x,t.x)}function c(e,t){var n=o(e,1),r=o(t,1);return n===r?n===0?t[1]-e[1]:n===1?e[0]-t[0]:n===2?e[1]-t[1]:t[0]-e[0]:n-r}return function(o){var c=o,l=cr(),u,d,f,p,m,h,g,_,v,y,b,x={point:S,lineStart:function(){x.point=w,d&&d.push(f=[]),y=!0,v=!1,g=_=NaN},lineEnd:function(){u&&(w(p,m),h&&v&&l.rejoin(),u.push(l.result())),x.point=S,v&&c.lineEnd()},polygonStart:function(){c=l,u=[],d=[],b=!0},polygonEnd:function(){var e=C(),t=b&&e,n=(u=it(u)).length;(t||n)&&(o.polygonStart(),t&&(o.lineStart(),a(null,null,1,o),o.lineEnd()),n&&dr(u,s,e,a,o),o.polygonEnd()),c=o,u=d=f=null}};function S(e,t){i(e,t)&&c.point(e,t)}function C(){for(var t=0,n=0,i=d.length;n<i;++n)for(var a=d[n],o=1,s=a.length,c=a[0],l,u,f=c[0],p=c[1];o<s;++o)l=f,u=p,c=a[o],f=c[0],p=c[1],u<=r?p>r&&(f-l)*(r-u)>(p-u)*(e-l)&&++t:p<=r&&(f-l)*(r-u)<(p-u)*(e-l)&&--t;return t}function w(a,o){var s=i(a,o);if(d&&f.push([a,o]),y)p=a,m=o,h=s,y=!1,s&&(c.lineStart(),c.point(a,o));else if(s&&v)c.point(a,o);else{var l=[g=Math.max(di,Math.min(ui,g)),_=Math.max(di,Math.min(ui,_))],u=[a=Math.max(di,Math.min(ui,a)),o=Math.max(di,Math.min(ui,o))];li(l,u,e,t,n,r)?(v||(c.lineStart(),c.point(l[0],l[1])),c.point(u[0],u[1]),s||c.lineEnd(),b=!1):s&&(c.lineStart(),c.point(a,o),b=!1)}g=a,_=o,v=s}return x}}var ta=e=>e;new nt,new nt;var na=1/0,ra=na,ia=-na,aa=ia,oa={point:function(e,t){e<na&&(na=e),e>ia&&(ia=e),t<ra&&(ra=t),t>aa&&(aa=t)},lineStart:dt,lineEnd:dt,polygonStart:dt,polygonEnd:dt,result:function(){var e=[[na,ra],[ia,aa]];return ia=aa=-(ra=na=1/0),e}};new nt;function sa(e){return function(t){var n=new ca;for(var r in e)n[r]=e[r];return n.stream=t,n}}function ca(){}ca.prototype={constructor:ca,point:function(e,t){this.stream.point(e,t)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}};function la(e,t,n){var r=e.clipExtent&&e.clipExtent();return e.scale(150).translate([0,0]),r!=null&&e.clipExtent(null),function(e,t){e&&tn.hasOwnProperty(e.type)?tn[e.type](e,t):en(e,t)}(n,e.stream(oa)),t(oa.result()),r!=null&&e.clipExtent(r),e}function ua(e,t,n){return la(e,function(n){var r=t[1][0]-t[0][0],i=t[1][1]-t[0][1],a=Math.min(r/(n[1][0]-n[0][0]),i/(n[1][1]-n[0][1])),o=+t[0][0]+(r-a*(n[1][0]+n[0][0]))/2,s=+t[0][1]+(i-a*(n[1][1]+n[0][1]))/2;e.scale(150*a).translate([o,s])},n)}function da(e,t,n){return la(e,function(n){var r=+t,i=r/(n[1][0]-n[0][0]),a=(r-i*(n[1][0]+n[0][0]))/2,o=-i*n[0][1];e.scale(150*i).translate([a,o])},n)}function eo(e,t,n){return la(e,function(n){var r=+t,i=r/(n[1][1]-n[0][1]),a=-i*n[0][0],o=(r-i*(n[1][1]+n[0][1]))/2;e.scale(150*i).translate([a,o])},n)}var to=16,no=z(30*L);function ro(e,t){return+t?io(e,t):function(e){return sa({point:function(t,n){t=e(t,n),this.stream.point(t[0],t[1])}})}(e)}function io(e,t){function n(r,i,a,o,s,c,l,u,d,f,p,m,h,g){var _=l-r,v=u-i,y=_*_+v*v;if(y>4*t&&h--){var b=o+f,x=s+p,S=c+m,C=V(b*b+x*x+S*S),w=H(S/=C),T=R(R(S)-1)<M||R(a-d)<M?(a+d)/2:ct(x,b),E=e(T,w),D=E[0],O=E[1],k=D-r,A=O-i,ee=v*k-_*A;(ee*ee/y>t||R((_*k+v*A)/y-.5)>.3||o*f+s*p+c*m<no)&&(n(r,i,a,o,s,c,D,O,T,b/=C,x/=C,S,h,g),g.point(D,O),n(D,O,T,b,x,S,l,u,d,f,p,m,h,g))}}return function(t){var r,i,a,o,s,c,l,u,d,f,p,m,h={point:g,lineStart:_,lineEnd:y,polygonStart:function(){t.polygonStart(),h.lineStart=b},polygonEnd:function(){t.polygonEnd(),h.lineStart=_}};function g(n,r){n=e(n,r),t.point(n[0],n[1])}function _(){u=NaN,h.point=v,t.lineStart()}function v(r,i){var a=sn([r,i]),o=e(r,i);n(u,d,l,f,p,m,u=o[0],d=o[1],l=r,f=a[0],p=a[1],m=a[2],to,t),t.point(u,d)}function y(){h.point=g,t.lineEnd()}function b(){_(),h.point=x,h.lineEnd=S}function x(e,t){v(r=e,t),i=u,a=d,o=f,s=p,c=m,h.point=v}function S(){n(u,d,l,f,p,m,i,a,r,o,s,c,to,t),h.lineEnd=y,y()}return h}}var ao=sa({point:function(e,t){this.stream.point(e*L,t*L)}});function oo(e,t,n,r,i){function a(a,o){return a*=r,o*=i,[t+e*a,n-e*o]}return a.invert=function(a,o){return[(a-t)/e*r,(n-o)/e*i]},a}function so(e,t,n,r,i,a){if(!a)return oo(e,t,n,r,i);var o=z(a),s=B(a),c=o*e,l=s*e,u=o/e,d=s/e,f=(s*n-o*t)/e,p=(s*t+o*n)/e;function m(e,a){return e*=r,a*=i,[c*e-l*a+t,n-l*e-c*a]}return m.invert=function(e,t){return[r*(u*e-d*t+f),i*(p-d*e-u*t)]},m}function co(e){var t,n=150,r=480,i=250,a=0,o=0,s=0,c=0,l=0,u,d=0,f=1,p=1,m=null,h=oi,g=null,_,v,y,b=ta,x=.5,S,C,w,T,E;function D(e){return w(e[0]*L,e[1]*L)}function O(e){return(e=w.invert(e[0],e[1]))&&[e[0]*I,e[1]*I]}D.stream=function(e){return T&&E===e?T:T=ao(function(e){return sa({point:function(t,n){var r=e(t,n);return this.stream.point(r[0],r[1])}})}(u)(h(S(b(E=e)))))},D.preclip=function(e){return arguments.length?(h=e,m=void 0,A()):h},D.postclip=function(e){return arguments.length?(b=e,g=_=v=y=null,A()):b},D.clipAngle=function(e){return arguments.length?(h=+e?ci(m=e*L):(m=null,oi),A()):m*I},D.clipExtent=function(e){return arguments.length?(b=e==null?(g=_=v=y=null,ta):ea(g=+e[0][0],_=+e[0][1],v=+e[1][0],y=+e[1][1]),A()):g==null?null:[[g,_],[v,y]]},D.scale=function(e){return arguments.length?(n=+e,k()):n},D.translate=function(e){return arguments.length?(r=+e[0],i=+e[1],k()):[r,i]},D.center=function(e){return arguments.length?(a=e[0]%360*L,o=e[1]%360*L,k()):[a*I,o*I]},D.rotate=function(e){return arguments.length?(s=e[0]%360*L,c=e[1]%360*L,l=e.length>2?e[2]%360*L:0,k()):[s*I,c*I,l*I]},D.angle=function(e){return arguments.length?(d=e%360*L,k()):d*I},D.reflectX=function(e){return arguments.length?(f=e?-1:1,k()):f<0},D.reflectY=function(e){return arguments.length?(p=e?-1:1,k()):p<0},D.precision=function(e){return arguments.length?(S=ro(C,x=e*e),A()):V(x)},D.fitExtent=function(e,t){return ua(D,e,t)},D.fitSize=function(e,t){return function(e,t,n){return ua(e,[[0,0],t],n)}(D,e,t)},D.fitWidth=function(e,t){return da(D,e,t)},D.fitHeight=function(e,t){return eo(D,e,t)};function k(){var e=so(n,0,0,f,p,d).apply(null,t(a,o)),m=so(n,r-e[0],i-e[1],f,p,d);return u=function(e,t,n){return(e%=F)?t||n?tr(ir(e),ar(t,n)):ir(e):t||n?ar(t,n):nr}(s,c,l),C=tr(t,m),w=tr(u,C),S=ro(C,x),A()}function A(){return T=E=null,D}return function(){return t=e.apply(this,arguments),D.invert=t.invert&&O,k()}}function lo(e){var t=z(e);function n(e,n){return[e*t,B(n)/t]}return n.invert=function(e,n){return[e/t,H(n*t)]},n}function uo(e){return function(t,n){var r=z(t),i=z(n),a=e(r*i);return a===1/0?[2,0]:[a*i*B(t),a*B(n)]}}function es(e){return function(t,n){var r=V(t*t+n*n),i=e(r),a=B(i),o=z(i);return[ct(t*a,r*o),H(r&&n*a/r)]}}var ts=uo(function(e){return V(2/(1+e))});ts.invert=es(function(e){return 2*H(e/2)});var ns=uo(function(e){return(e=ut(e))&&e/B(e)});ns.invert=es(function(e){return e});function rs(e,t){return[e,t]}rs.invert=rs,V(3)/2;var is={scale:1368.7558103899516,translate:[599.7158289393984,358.47465469472127]},as=function(e){var t=0,n=N/3,r=co(e),i=r(t,n);return i.parallels=function(e){return arguments.length?r(t=e[0]*L,n=e[1]*L):[t*I,n*I]},i}(function(e,t){var n=B(e),r=(n+B(t))/2;if(R(r)<M)return lo(e);var i=1+n*(2*r-n),a=V(i)/r;function o(e,t){var n=V(i-2*r*B(t))/r;return[n*B(e*=r),a-n*z(e)]}return o.invert=function(e,t){var n=a-t,o=ct(e,R(n))*lt(n);return n*r<0&&(o-=N*lt(e)*lt(n)),[o/r,H((i-(e*e+n*n)*r*r)/(2*r))]},o}).scale(155.424).center([0,33.6442]).parallels([29.5,45.5]).scale(1070).translate([480,250]).rotate([96,0]).center([-.6,38.7]).scale(is.scale).translate(is.translate),os=e=>as([b[e].lon,b[e].lat]),ss=e=>e.map(e=>os(e).join(`,`)).join(` `),U=document.querySelector(`.map`),cs=U.querySelector(`.viewport`),W=U.querySelector(`.roads`),ls=U.querySelector(`.markers`),us=matchMedia(`(prefers-reduced-motion: reduce)`),G=1,ds=0,ec=0,tc;function nc(){ds=Math.max(-.5*(G-1),Math.min(.5*(G-1),ds)),ec=Math.max(-.5*(G-1),Math.min(.5*(G-1),ec)),cs.style.transform=`translate(`+ds*100+`%,`+ec*100+`%) scale(`+G+`)`,U.style.setProperty(`--scale`,String(1/G)),U.classList.toggle(`draggable`,G>1);for(let e of U.querySelectorAll(`.zoom button`))e.disabled=e.dataset.action===`in`?G>=4:G===1}function rc(e){let t=G;G=e===`fit`?1:Math.max(1,Math.min(4,G*(e===`in`?1.5:1/1.5))),ds*=G/t,ec*=G/t,nc()}U.addEventListener(`pointerdown`,e=>{G===1||e.target.closest(`button`)||(tc={x:e.clientX-ds*cs.offsetWidth,y:e.clientY-ec*cs.offsetHeight},U.setPointerCapture(e.pointerId),U.classList.add(`dragging`))}),U.addEventListener(`pointermove`,e=>{tc&&(ds=(e.clientX-tc.x)/cs.offsetWidth,ec=(e.clientY-tc.y)/cs.offsetHeight,nc())}),U.addEventListener(`lostpointercapture`,()=>{tc=void 0,U.classList.remove(`dragging`)});var ic=e=>{let[t,n]=os(e);return`left:`+t/12+`%;top:`+n/7.2+`%`},ac=0;function oc(e,t,n=!1,r=!1){cancelAnimationFrame(ac);let i=te(e,t),a=n?te(e,t.slice(0,-1)).length:i.length,o=(e,t)=>`<div class="pin `+t+(os(e)[1]<112?` below`:``)+`" style="`+ic(e)+`"><b>`+t+`</b></div>`;ls.innerHTML=o(e.from,`A`)+o(e.to,`B`);let s=i.at(-1)?.at(-1)??e.from;t.length&&!r&&s!==e.from&&ls.insertAdjacentHTML(`beforeend`,`<i class="dot" style="`+ic(s)+`"></i>`);let c=(e,t)=>{let n=ss(e.flat());return n?`<g class="`+(t?`active`:``)+`">`+[`outline`,`stroke`,`stripe`].map(e=>`<polyline class="`+e+`" points="`+n+`"/>`).join(``)+`</g>`:``};W.innerHTML=`<g class="preview"></g>`+c(i.slice(0,a),!1)+c(i.slice(a),!0);let l=W.querySelector(`.preview`),u=t.at(-1);function d(e,t=!1){if(l.replaceChildren(),!e)return;let n=document.createElementNS(W.namespaceURI,`polyline`);n.setAttribute(`class`,`ghost`),n.setAttribute(`points`,ss(x[e])),n.setAttribute(`data-road`,e),l.append(n),t&&n.animate([{opacity:0},{opacity:1}],{duration:240,easing:`ease-out`})}let f=r?void 0:u;if(!n||us.matches){d(f);return}let p=W.querySelector(`.active .stroke`),m=p?.getTotalLength()??0,h=()=>{ls.insertAdjacentHTML(`beforeend`,`<i class="pulse" style="`+ic(s)+`"></i>`)};if(!p||m<1){d(f,!0),h();return}let g=t.at(-2),_=g?i[a].map(os):[],v=r?_.reduce((e,[t,n],r)=>r?e+Math.hypot(t-_[r-1][0],n-_[r-1][1]):e,0):m,y=v>1&&m-v>1,b=v<1;d(b?u:g,b);let S=p.getAttribute(`points`);W.insertAdjacentHTML(`afterbegin`,`<defs><mask maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="720" id="reveal"><polyline fill="none" points="`+S+`" stroke="white" stroke-linejoin="round" stroke-linecap="round" stroke-width="18" stroke-dasharray="`+m+`" stroke-dashoffset="`+m+`"/></mask></defs>`);let C=W.querySelector(`mask polyline`),w=W.querySelector(`.active`);w.setAttribute(`mask`,`url(#reveal)`),W.insertAdjacentHTML(`beforeend`,`<g class="car"><rect x="-17" y="-10" width="34" height="20" rx="6" fill="#ffb72f" stroke="#122b3b" stroke-width="2"/><path fill="#142e3e" d="M4-8H9V8H4ZM-11-8H-8V8H-11Z"/><path stroke="white" stroke-width="4" d="M15-7v4m0 6v4"/></g>`);let T=W.querySelector(`.car`),E=performance.now();function D(e){let t=Math.min(1,(e-E)/(y?2e3:1250)),n=e=>(1-Math.cos(Math.PI*e))*.5,i=y?t<.5?v*n(t*2):v+(m-v)*n(t*2-1):m*n(t);!b&&(i>=v||t===1)&&(b=!0,d(u,!0)),C.setAttribute(`stroke-dashoffset`,String(m-i));let a=p.getPointAtLength(i),o=p.getPointAtLength(i+1);T.setAttribute(`transform`,`translate(`+a.x+` `+a.y+`) rotate(`+Math.atan2(o.y-a.y,o.x-a.x)*180/Math.PI+`)`),t<1?ac=requestAnimationFrame(D):(T.remove(),w.removeAttribute(`mask`),r&&d(),h())}ac=requestAnimationFrame(D)}var K=e=>document.querySelector(e),q=(e,t=18)=>`<svg aria-hidden="true" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">${e.map(([e,t])=>`<${e} ${Object.entries(t).map(([e,t])=>e+`="`+t+`"`).join(` `)}/>`).join(``)}</svg>`,sc=[[`atlas`,`Road Atlas`,`Illustrated mountain pass`],[`night`,`Night Drive`,`Dark navigation console`],[`sign`,`Exit Ramp`,`Freeway signs and asphalt`],[`paper`,`Field Notes`,`A road trip journal`],[`arcade`,`Turbo ’86`,`Retro arcade dashboard`]],cc=e=>`<svg class="shield" viewBox="0 0 50 52" aria-hidden="true">
 <path fill="#fff" stroke="#23374f" stroke-width="1.1" d="M25 1Q35 5 43 1Q61 35 25 51Q-11 35 7 1Q15 5 25 1Z"/>
 <path fill="#cf322b" d="M4.8 15Q5 10 8.4 3.8Q16 6.8 25 3.3Q34 6.8 41.6 3.8Q45 10 45.2 15Z"/>
 <path fill="#17448b" d="M4.5 16.5H45.5Q47 39 25 48.6Q3 39 4.5 16.5Z"/>
 <g fill="white" text-anchor="middle" font-family="Barlow Condensed, sans-serif" font-weight="700">
 <text x="25" y="12.7" letter-spacing=".45" font-size="7.5">INTERSTATE</text><text x="25" y="38" font-size="26">${w(e)}</text></g></svg>`;function lc(e,t){try{return JSON.parse(localStorage.getItem(`highwaydle.`+e)??`null`)??t}catch{return t}}function uc(e,t){try{localStorage.setItem(`highwaydle.`+e,JSON.stringify(t))}catch{}}var dc=()=>({path:[],gaveUp:!1}),J=re(),Y=!1,X=ce(J),Z=lc(`day`+J,dc()),el=lc(`mode`,`guided`),tl=lc(`theme`,`sign`),Q=``,nl=!1,rl=lc(`results`,{}),$=K(`dialog`),il=()=>k(X,Z.path),al=()=>Z.gaveUp||il(),ol=e=>b[e].name+`, `+b[e].state,sl=e=>e+(e===1?` hop`:` hops`),cl=()=>Z.gaveUp?0:A(ee(X).length,Z.path.length),ll=e=>T(e)+({"76e":` East`,"76w":` West`,"88e":` East`,"88w":` West`}[e]??``),ul=()=>Y?`Practice`:`Daily Challenge #`+(J-re(new Date(2026,0,1))+1),dl=e=>{K(`#status`).textContent=e},eu=(e,t)=>T(e)+(t.some(t=>t!==e&&T(t)===T(e))?e.endsWith(`e`)?` East`:` West`:``),tu=(e,t,n)=>`<button data-action="${e}" aria-label="${t}" title="${t}">${q(n,19)}</button>`;K(`[data-action="help"]`).innerHTML=q(o,20)+`<span>How to play</span>`,K(`[data-action="stats"]`).innerHTML=q(r,21)+`<span>Stats</span>`,K(`[data-action="themes"]`).innerHTML=q(p,19)+`<span>Themes</span>`+q(a,15),K(`.zoom`).innerHTML=tu(`in`,`Zoom in`,m)+tu(`out`,`Zoom out`,f),K(`.fit`).innerHTML=q(s),rc(`fit`);function nu(){K(`.challenge`).classList.toggle(`long`,b[X.from].name.length+b[X.to].name.length>17||Math.max(b[X.from].name.length,b[X.to].name.length)>10);let n=(e,t)=>`<span class="stop ${t}">${b[e].name}<span>, ${b[e].state}</span></span>`;K(`.challenge`).innerHTML=`<div class="copy">
  <div class="eyebrow">${q(t,17)}${ul()}</div>
  <h1>${n(X.from,`origin`)}${q(e,40)}${n(X.to,`dest`)}</h1>
  <p>Connect the cities using the fewest interstates.</p></div>`}function ru(){let{path:e}=Z,t=(e,t)=>`<span class="endpoint ${t}"><b>${t}</b>${b[e].name}</span>`;K(`.trip`).innerHTML=`<div class="row"><h2>${q(h,21)}Your route</h2><span class="count">${sl(e.length)}</span>
 <button class="undo" data-action="undo" ${!e.length||al()?`disabled`:``}>${q(v,16)}Undo</button></div>
 <div class="timeline">${t(X.from,`A`)}<div class="track"><div class="trail">${e.length?e.map(e=>`<span title="${ll(e)}" aria-label="${ll(e)}">${cc(e)}</span>`).join(``):q(n,22)}</div></div>${t(X.to,`B`)}</div>`;let r=K(`.trail`);r.scrollLeft=r.scrollWidth}function iu(){let t=ee(X),n=cl()===100;return`<div class="result">
 <div class="eyebrow">${q(c)} ${il()?`Destination reached`:`Route revealed`}</div>
 <h2>${Z.gaveUp?`Trip ended`:n?`Perfect route!`:`You made it!`}</h2>
 <div class="score">${cl()}<small> / 100</small></div>
 <p>${sl(Z.path.length)} taken · ${sl(t.length)} optimal</p>
 <div class="best"><strong>Optimal route</strong><div>${t.map(e=>`<span>${cc(e)}${ll(e)}</span>`).join(q(e,15))}</div>
 <button data-action="compare">${q(d,16)}${nl?`Show my route`:`Map optimal route`}</button></div>
 <button class="confirm" data-action="share">${q(g)}Share result</button>
 <button class="more" data-action="practice">${q(_)}New practice trip</button></div>`}function au(){let t=O(X,Z.path),n=Z.path.at(-1),r=el===`guided`,a=r?t.map(e=>`<button type="button" class="choice" aria-pressed="${Q===e}" data-id="${e}">${cc(e)}<span>${eu(e,t)}</span><i>${q(i,13)}</i></button>`).join(``):``,o=n?`Connecting to <strong>`+ll(n)+`</strong>`:`Leaving <strong>`+ol(X.from)+`</strong>`;K(`.play`).innerHTML=al()?iu():`
 <div class="switch"><button data-action="guided" aria-pressed="${r}">${q(u,19)}Guided</button><button data-action="manual" aria-pressed="${!r}">${q(l,19)}Manual</button></div>
 <form>
 <div class="instructions"><h2>${r?`Choose`:`Enter`} a highway</h2><p>${o}${r&&t.length>6?` · ${t.length} options`:``}</p></div>
 ${r?`<div class="options ${t.length>4?`dense`:``}">${a}</div>`:`<div class="manual">
 <label for="number">Interstate number</label><input id="number" placeholder="Type a number or I-…" autocomplete="off" maxlength="24" required spellcheck="false">
 <p role="alert" id="error"></p></div>`}
 <button type="submit" class="confirm" ${r&&!Q?`disabled`:``}>Confirm highway ${q(e,21)}</button>
 </form>
 <button class="give" data-action="give">${q(c,15)}Give up</button>`}function ou(){K(`footer`).innerHTML=(Y?`<button data-action="daily">`+q(t,16)+`Back to daily</button>`:`<span>`+q(t,15)+`Next challenge in <time></time></span>`)+`<span class="decoration"></span>`+(Y?`<button data-action="practice">`+q(_,16)+`New trip</button>`:`<button data-action="practice">`+q(_,16)+`Practice mode</button>`),su()}function su(){let e=document.querySelector(`time`);if(!e)return;let t=new Date,n=new Date(t);n.setHours(24,0,0,0),e.textContent=new Date(Math.max(0,n.getTime()-t.getTime())).toISOString().slice(11,19)}function cu(e=!1){document.documentElement.dataset.theme=tl,nu(),ru(),au(),ou(),oc(X,nl?ee(X):Z.path,e,al())}function lu(){Y||(uc(`day`+J,Z),al()&&(rl[J]=cl(),uc(`results`,rl)))}function uu(e){if(Y=e,J=re(),Y){let e=X;do X=ce(Math.floor(Math.random()*1e7));while(X.from===e.from&&X.to===e.to)}else X=ce(J);Z=Y?dc():lc(`day`+J,dc()),nl=!1,Q=``,rc(`fit`),cu()}function du(e){let t=document.querySelector(`.choice[aria-pressed=true] .shield,#number`)?.getBoundingClientRect();Z.path.push(e),Q=``,lu(),cu(!0);let n=K(`.trail span:last-child .shield`);if(t&&!matchMedia(`(prefers-reduced-motion:reduce)`).matches){let e=n.getBoundingClientRect(),r=t.x+t.width/2-e.x-e.width/2,i=t.y-e.y,a=n.cloneNode(!0);a.style.cssText=`position:fixed;pointer-events:none;z-index:8;left:${e.x}px;top:${e.y}px;width:${e.width}px;height:${e.height}px`,document.body.append(a),n.style.opacity=`0`,a.animate([{transform:`translate(${r}px,${i}px) scale(1.2)`},{transform:`translate(${r*.55}px,${i*.55-65}px) scale(1.7) rotate(-12deg)`},{transform:`none`}],{duration:600,easing:`ease-in-out`}).onfinish=()=>{a.remove(),n.style.opacity=`1`}}il()?(dl(`Destination reached. `+cl()+` out of 100.`),matchMedia(`(max-width: 760px)`).matches&&K(`.result`).scrollIntoView({block:`nearest`})):(dl(T(e)+` added. `+sl(Z.path.length)),el===`manual`&&K(`#number`).focus({preventScroll:!0}))}document.addEventListener(`submit`,e=>{if(e.preventDefault(),!al()){if(el===`manual`){let e=K(`#number`),t=ne(e.value,O(X,Z.path));if(t.length!==1){K(`#error`).textContent=t.length?`Two corridors share that number. Add East or West.`:`No connection here. Try another interstate.`,e.select();return}Q=t[0]}Q&&du(Q)}});function ed(e,t){$.innerHTML=`<div class="row"><h2 id="modal-title">${e}</h2>${tu(`close`,`Close`,y)}</div>`+t,$.showModal()}function td(){let e=Object.values(rl),t=rl[J]==null?J-1:J,n=0;for(;rl[t--]>0;)n++;ed(`Daily stats`,`<div class="stats">`+[[e.length,`Played`],[e.filter(e=>e>0).length,`Finished`],[e.filter(e=>e===100).length,`Perfect`],[n,`Day streak`]].map(([e,t])=>`<div><strong>`+e+`</strong>`+t+`</div>`).join(``)+`</div><p>Average score &nbsp; <b>`+(e.length?Math.round(e.reduce((e,t)=>e+t,0)/e.length)+` / 100`:`—`)+`</b></p><p>Daily results are saved on this device. Practice trips don’t count.</p>`)}var nd=`<p>Get from <b>A</b> to <b>B</b> using as few interstates as possible. Every confirmed highway counts as one hop.</p>
<p><b>Guided</b> lists connecting highways, major routes first. In <b>Manual</b>, type a number or a name like I-10. Switch modes at any time.</p>
<p>Confirm a highway to see its full length in translucent red. Choose the next one and the car fills in the stretch you drove. At the interchange, the red preview switches to your new highway. The trip ends when you reach B.</p>
<p>This simplified network treats highways in the same metro as connected. It skips local roads, beltways and some smaller corridors.</p>
<p><b>Scoring</b> gives 100 points for any shortest route. Three optimal hops in four earns 75. Undo removes the last hop. Giving up reveals the route for zero points.</p>
<button class="confirm" data-action="close">Got it ${q(i)}</button>`;async function rd(){let e=`Highwaydle · ${ul()}
${ol(X.from)} → ${ol(X.to)}
${Z.gaveUp?`Gave up`:sl(Z.path.length)} · ${cl()}/100`;try{await navigator.clipboard.writeText(e),K(`[data-action=share]`).innerHTML=q(i)+`Copied!`,dl(`Result copied`)}catch{ed(`Share result`,`<textarea readonly></textarea>`);let t=K(`textarea`);t.value=e,t.select()}}$.addEventListener(`click`,e=>{if(e.target===$){let t=$.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&$.close()}}),document.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(!t||t.disabled)return;let{id:n,action:r,design:a}=t.dataset;if(n){Q=n;for(let e of document.querySelectorAll(`.choice`))e.setAttribute(`aria-pressed`,String(e===t));K(`.confirm`).disabled=!1}switch(a&&(tl=a,uc(`theme`,tl),document.documentElement.dataset.theme=tl,$.close()),r){case`in`:case`out`:case`fit`:rc(r);break;case`help`:ed(`How to play`,nd);break;case`stats`:td();break;case`themes`:ed(`Choose a theme`,`<div class="designs">`+sc.map(([e,t,n])=>`
    <button data-design="${e}" aria-pressed="${tl===e}"><span class="sample"></span><span><b>${t}</b><small>${n}</small></span>${tl===e?q(i):``}</button>`).join(``)+`</div>`);break;case`close`:$.close();break;case`guided`:case`manual`:if(el===r)break;el=r,uc(`mode`,el),Q=``,au(),el===`manual`&&K(`#number`).focus();break;case`give`:ed(`End this trip?`,`<p>Reveal the optimal route and finish ${Y?`this trip`:`today’s challenge`} with zero points.</p><button class="confirm" data-action="reveal">Give up and reveal</button><button class="more" data-action="close">Keep playing</button>`);break;case`reveal`:$.close(),Z.gaveUp=!0,lu(),nl=!0,cu();break;case`compare`:nl=!nl,au(),rc(`fit`),oc(X,nl?ee(X):Z.path,!1,al());break;case`share`:rd();break;case`practice`:uu(!0);break;case`daily`:uu(!1);break;case`undo`:Z.path.pop(),Q=``,lu(),cu(),dl(`Last hop removed`)}}),setInterval(()=>{!Y&&re()!==J&&($.close(),uu(!1)),su()},1e3),cu();