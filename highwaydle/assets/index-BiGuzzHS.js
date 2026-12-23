(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=[[`path`,{d:`M5 12h14`}],[`path`,{d:`m12 5 7 7-7 7`}]],t=[[`path`,{d:`M8 2v3`}],[`path`,{d:`M16 2v3`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`}],[`path`,{d:`M3 9h18`}],[`path`,{d:`M8 13h.01`}],[`path`,{d:`M12 13h.01`}],[`path`,{d:`M16 13h.01`}],[`path`,{d:`M8 17h.01`}],[`path`,{d:`M12 17h.01`}],[`path`,{d:`M16 17h.01`}]],n=[[`path`,{d:`m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8`}],[`path`,{d:`M7 14h.01`}],[`path`,{d:`M17 14h.01`}],[`rect`,{width:`18`,height:`8`,x:`3`,y:`10`,rx:`2`}],[`path`,{d:`M5 18v2`}],[`path`,{d:`M19 18v2`}]],r=[[`path`,{d:`M5 21v-6`}],[`path`,{d:`M12 21V3`}],[`path`,{d:`M19 21V9`}]],i=[[`path`,{d:`M20 6 9 17l-5-5`}]],a=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5`}],[`path`,{d:`M12 17h.01`}]],o=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 6v6l4 2`}]],s=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`line`,{x1:`22`,x2:`18`,y1:`12`,y2:`12`}],[`line`,{x1:`6`,x2:`2`,y1:`12`,y2:`12`}],[`line`,{x1:`12`,x2:`12`,y1:`6`,y2:`2`}],[`line`,{x1:`12`,x2:`12`,y1:`22`,y2:`18`}]],c=[[`path`,{d:`M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528`}]],l=[[`path`,{d:`M10 8h.01`}],[`path`,{d:`M12 12h.01`}],[`path`,{d:`M14 8h.01`}],[`path`,{d:`M16 12h.01`}],[`path`,{d:`M18 8h.01`}],[`path`,{d:`M6 8h.01`}],[`path`,{d:`M7 16h10`}],[`path`,{d:`M8 12h.01`}],[`rect`,{width:`20`,height:`16`,x:`2`,y:`4`,rx:`2`}]],u=[[`path`,{d:`M3 5h.01`}],[`path`,{d:`M3 12h.01`}],[`path`,{d:`M3 19h.01`}],[`path`,{d:`M8 5h13`}],[`path`,{d:`M8 12h13`}],[`path`,{d:`M8 19h13`}]],d=[[`path`,{d:`M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`}],[`circle`,{cx:`12`,cy:`10`,r:`3`}]],f=[[`path`,{d:`M5 12h14`}]],p=[[`path`,{d:`M5 12h14`}],[`path`,{d:`M12 5v14`}]],m=[[`path`,{d:`M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15`}],[`circle`,{cx:`18`,cy:`19`,r:`3`}],[`circle`,{cx:`6`,cy:`5`,r:`3`}]],h=[[`circle`,{cx:`18`,cy:`5`,r:`3`}],[`circle`,{cx:`6`,cy:`12`,r:`3`}],[`circle`,{cx:`18`,cy:`19`,r:`3`}],[`line`,{x1:`8.59`,x2:`15.42`,y1:`13.51`,y2:`17.49`}],[`line`,{x1:`15.41`,x2:`8.59`,y1:`6.51`,y2:`10.49`}]],g=[[`path`,{d:`m18 14 4 4-4 4`}],[`path`,{d:`m18 2 4 4-4 4`}],[`path`,{d:`M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22`}],[`path`,{d:`M2 6h1.972a4 4 0 0 1 3.6 2.2`}],[`path`,{d:`M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45`}]],_=[[`path`,{d:`M9 14 4 9l5-5`}],[`path`,{d:`M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11`}]],v=[[`path`,{d:`M18 6 6 18`}],[`path`,{d:`m6 6 12 12`}]],y={};for(let e of`nog 31.34 110.94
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
`)){if(!e.trim())continue;let[t,n,r,i=``,a=``]=e.trim().split(/\s+/);y[t]={lon:-Number(r),lat:Number(n),name:i.replaceAll(`_`,` `),state:a}}var b={},x={},S=[];for(let e of`90 sea ell rit spo mis but boz bil buf rp sxf alb roc tom prt mad bel rck chi gar por sou ang tol lor cle eri bufn rny syr albny spr wor bos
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
`)){if(!e.trim())continue;let[t,...n]=e.trim().split(/\s+/);S.push(t),b[t]=n;for(let e of n)(x[e]??=[]).push(t)}var C=e=>parseInt(e,10),w=e=>`I-`+C(e),T=Object.keys(y).filter(e=>y[e].name&&x[e]),E=Object.fromEntries(S.map(e=>[e,function(e){return S.filter(t=>t!==e&&b[t].some(t=>x[t].includes(e)))}(e)])),D=(e,t)=>t.length?E[t.at(-1)]:x[e.from],O=(e,t)=>x[e.to].includes(t.at(-1)),k=(e,t)=>Math.round(100*e/t);function A({from:e,to:t}){let n=x[e].map(e=>[e]),r=new Set(x[e]);for(let e of n){let i=e.at(-1);if(x[t].includes(i))return e;for(let t of E[i])r.has(t)||(r.add(t),n.push([...e,t]))}throw Error(`Disconnected metros`)}function ee(e,t){let n=e.from;return t.flatMap((r,i)=>{let a=b[r],o=t[i+1],s=a.indexOf(n);if(!o&&!O(e,t))return[];let c=o?a.filter(e=>x[e].includes(o)).sort((e,t)=>Math.abs(a.indexOf(e)-s)-Math.abs(a.indexOf(t)-s))[0]:e.to,l=a.indexOf(c);return n=c,[s<=l?a.slice(s,l+1):a.slice(l,s+1).reverse()]})}function te(e,t){let n=e.trim().match(/^(?:interstate|i)?[ -]*(\d{1,3})(?:[ -]*(east|west|north|south|[ewns]))?$/i);if(!n)return[];let[,r,i]=n;return t.filter(e=>C(e)===Number(r)&&(!i||e.endsWith(i[0].toLowerCase())))}function ne(e=new Date){return Math.floor(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5)}var re=[];for(let e of T)if(!(x[e].length<2))for(let t of T){let n=y[e],r=y[t];Math.hypot((n.lon-r.lon)*.77,n.lat-r.lat)<9||x[e].some(e=>x[t].includes(e))||re.push({from:e,to:t})}for(var ie=((e,t)=>t?ie(t,e%t):e),ae=Math.round(re.length*.61803399);ie(ae,re.length)!==1;)ae++;var oe=re.findIndex(e=>e.from===`den`&&e.to===`atl`),se=ne(new Date(2026,11,22));function ce(e){return re[((oe+(e-se)*ae)%re.length+re.length)%re.length]}function le(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function ue(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function de(e){let t,n,r;e.length===2?(t=e===le||e===ue?e:et,r=n=e):(t=le,n=(t,n)=>le(e(t),n),r=(t,n)=>e(t)-n);function i(e,r,i=0,a=e.length){if(i<a){if(t(r,r)!==0)return a;do{let t=i+a>>>1;n(e[t],r)<0?i=t+1:a=t}while(i<a)}return i}return{left:i,center:function(e,t,n=0,a=e.length){let o=i(e,t,n,a-1);return o>n&&r(e[o-1],t)>-r(e[o],t)?o-1:o},right:function(e,r,i=0,a=e.length){if(i<a){if(t(r,r)!==0)return a;do{let t=i+a>>>1;n(e[t],r)<=0?i=t+1:a=t}while(i<a)}return i}}}function et(){return 0}var tt=de(le);tt.right,tt.left,de(function(e){return e===null?NaN:+e}).center;var nt=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,n=0;for(let r=0;r<this._n&&r<32;r++){let i=t[r],a=e+i,o=Math.abs(e)<Math.abs(i)?e-(a-i):i-(a-e);o&&(t[n++]=o),e=a}return t[n]=e,this._n=n+1,this}valueOf(){let e=this._partials,t=this._n,n,r,i,a=0;if(t>0){for(a=e[--t];t>0&&(n=a,r=e[--t],a=n+r,!(i=r-(a-n))););t>0&&(i<0&&e[t-1]<0||i>0&&e[t-1]>0)&&(r=i*2,n=a+r,r==n-a&&(a=n))}return a}};function*rt(e){for(let t of e)yield*t}function it(e){return Array.from(rt(e))}var j=1e-6,at=1e-12,M=Math.PI,N=M/2,ot=M/4,P=M*2,F=180/M,I=M/180,L=Math.abs,st=Math.atan,ct=Math.atan2,R=Math.cos,z=Math.sin,lt=Math.sign||function(e){return e>0?1:e<0?-1:0},B=Math.sqrt;function ut(e){return e>1?0:e<-1?M:Math.acos(e)}function dt(e){return e>1?N:e<-1?-N:Math.asin(e)}function V(){}function en(e,t){e&&nn.hasOwnProperty(e.type)&&nn[e.type](e,t)}var tn={Feature:function(e,t){en(e.geometry,t)},FeatureCollection:function(e,t){for(var n=e.features,r=-1,i=n.length;++r<i;)en(n[r].geometry,t)}},nn={Sphere:function(e,t){t.sphere()},Point:function(e,t){e=e.coordinates,t.point(e[0],e[1],e[2])},MultiPoint:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)e=n[r],t.point(e[0],e[1],e[2])},LineString:function(e,t){rn(e.coordinates,t,0)},MultiLineString:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)rn(n[r],t,0)},Polygon:function(e,t){an(e.coordinates,t)},MultiPolygon:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)an(n[r],t)},GeometryCollection:function(e,t){for(var n=e.geometries,r=-1,i=n.length;++r<i;)en(n[r],t)}};function rn(e,t,n){var r=-1,i=e.length-n,a;for(t.lineStart();++r<i;)a=e[r],t.point(a[0],a[1],a[2]);t.lineEnd()}function an(e,t){var n=-1,r=e.length;for(t.polygonStart();++n<r;)rn(e[n],t,1);t.polygonEnd()}function on(e,t){e&&tn.hasOwnProperty(e.type)?tn[e.type](e,t):en(e,t)}new nt,new nt;function sn(e){return[ct(e[1],e[0]),dt(e[2])]}function cn(e){var t=e[0],n=e[1],r=R(n);return[r*R(t),r*z(t),z(n)]}function ln(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function un(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function dn(e,t){e[0]+=t[0],e[1]+=t[1],e[2]+=t[2]}function er(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function tr(e){var t=B(e[0]*e[0]+e[1]*e[1]+e[2]*e[2]);e[0]/=t,e[1]/=t,e[2]/=t}function nr(e,t){function n(n,r){return n=e(n,r),t(n[0],n[1])}return e.invert&&t.invert&&(n.invert=function(n,r){return(n=t.invert(n,r))&&e.invert(n[0],n[1])}),n}function rr(e,t){return L(e)>M&&(e-=Math.round(e/P)*P),[e,t]}rr.invert=rr;function ir(e){return function(t,n){return t+=e,L(t)>M&&(t-=Math.round(t/P)*P),[t,n]}}function ar(e){var t=ir(e);return t.invert=ir(-e),t}function or(e,t){var n=R(e),r=z(e),i=R(t),a=z(t);function o(e,t){var o=R(t),s=R(e)*o,c=z(e)*o,l=z(t),u=l*n+s*r;return[ct(c*i-u*a,s*n-l*r),dt(u*i+c*a)]}return o.invert=function(e,t){var o=R(t),s=R(e)*o,c=z(e)*o,l=z(t),u=l*i-c*a;return[ct(c*i+l*a,s*n+u*r),dt(u*n-s*r)]},o}function sr(e,t,n,r,i,a){if(n){var o=R(t),s=z(t),c=r*n;i==null?(i=t+r*P,a=t-c/2):(i=cr(o,i),a=cr(o,a),(r>0?i<a:i>a)&&(i+=r*P));for(var l,u=i;r>0?u>a:u<a;u-=c)l=sn([o,-s*R(u),-s*z(u)]),e.point(l[0],l[1])}}function cr(e,t){t=cn(t),t[0]-=e,tr(t);var n=ut(-t[1]);return((-t[2]<0?-n:n)+P-j)%P}function lr(){var e=[],t;return{point:function(e,n,r){t.push([e,n,r])},lineStart:function(){e.push(t=[])},lineEnd:V,rejoin:function(){e.length>1&&e.push(e.pop().concat(e.shift()))},result:function(){var n=e;return e=[],t=null,n}}}function ur(e,t){return L(e[0]-t[0])<j&&L(e[1]-t[1])<j}function dr(e,t,n,r){this.x=e,this.z=t,this.o=n,this.e=r,this.v=!1,this.n=this.p=null}function ei(e,t,n,r,i){var a=[],o=[],s,c;if(e.forEach(function(e){if(!((t=e.length-1)<=0)){var t,n=e[0],r=e[t],c;if(ur(n,r)){if(!n[2]&&!r[2]){for(i.lineStart(),s=0;s<t;++s)i.point((n=e[s])[0],n[1]);i.lineEnd();return}r[0]+=2*j}a.push(c=new dr(n,e,null,!0)),o.push(c.o=new dr(n,null,c,!1)),a.push(c=new dr(r,e,null,!1)),o.push(c.o=new dr(r,null,c,!0))}}),a.length){for(o.sort(t),ti(a),ti(o),s=0,c=o.length;s<c;++s)o[s].e=n=!n;for(var l=a[0],u,d;;){for(var f=l,p=!0;f.v;)if((f=f.n)===l)return;u=f.z,i.lineStart();do{if(f.v=f.o.v=!0,f.e){if(p)for(s=0,c=u.length;s<c;++s)i.point((d=u[s])[0],d[1]);else r(f.x,f.n.x,1,i);f=f.n}else{if(p)for(u=f.p.z,s=u.length-1;s>=0;--s)i.point((d=u[s])[0],d[1]);else r(f.x,f.p.x,-1,i);f=f.p}f=f.o,u=f.z,p=!p}while(!f.v);i.lineEnd()}}}function ti(e){if(t=e.length){for(var t,n=0,r=e[0],i;++n<t;)r.n=i=e[n],i.p=r,r=i;r.n=i=e[0],i.p=r}}function ni(e){return L(e[0])<=M?e[0]:lt(e[0])*((L(e[0])+M)%P-M)}function ri(e,t){var n=ni(t),r=t[1],i=z(r),a=[z(n),-R(n),0],o=0,s=0,c=new nt;i===1?r=N+j:i===-1&&(r=-N-j);for(var l=0,u=e.length;l<u;++l)if(f=(d=e[l]).length)for(var d,f,p=d[f-1],m=ni(p),h=p[1]/2+ot,g=z(h),_=R(h),v=0;v<f;++v,m=b,g=S,_=C,p=y){var y=d[v],b=ni(y),x=y[1]/2+ot,S=z(x),C=R(x),w=b-m,T=w>=0?1:-1,E=T*w,D=E>M,O=g*S;if(c.add(ct(O*T*z(E),_*C+O*R(E))),o+=D?w+T*P:w,D^m>=n^b>=n){var k=un(cn(p),cn(y));tr(k);var A=un(a,k);tr(A);var ee=(D^w>=0?-1:1)*dt(A[2]);(r>ee||r===ee&&(k[0]||k[1]))&&(s+=D^w>=0?1:-1)}}return(o<-j||o<j&&c<-at)^s&1}function ii(e,t,n,r){return function(i){var a=t(i),o=lr(),s=t(o),c=!1,l,u,d,f={point:p,lineStart:h,lineEnd:g,polygonStart:function(){f.point=_,f.lineStart=v,f.lineEnd=y,u=[],l=[]},polygonEnd:function(){f.point=p,f.lineStart=h,f.lineEnd=g,u=it(u);var e=ri(l,r);u.length?(c||=(i.polygonStart(),!0),ei(u,oi,e,n,i)):e&&(c||=(i.polygonStart(),!0),i.lineStart(),n(null,null,1,i),i.lineEnd()),c&&=(i.polygonEnd(),!1),u=l=null},sphere:function(){i.polygonStart(),i.lineStart(),n(null,null,1,i),i.lineEnd(),i.polygonEnd()}};function p(t,n){e(t,n)&&i.point(t,n)}function m(e,t){a.point(e,t)}function h(){f.point=m,a.lineStart()}function g(){f.point=p,a.lineEnd()}function _(e,t){d.push([e,t]),s.point(e,t)}function v(){s.lineStart(),d=[]}function y(){_(d[0][0],d[0][1]),s.lineEnd();var e=s.clean(),t=o.result(),n,r=t.length,a,f,p;if(d.pop(),l.push(d),d=null,r){if(e&1){if(f=t[0],(a=f.length-1)>0){for(c||=(i.polygonStart(),!0),i.lineStart(),n=0;n<a;++n)i.point((p=f[n])[0],p[1]);i.lineEnd()}}else r>1&&e&2&&t.push(t.pop().concat(t.shift())),u.push(t.filter(ai))}}return f}}function ai(e){return e.length>1}function oi(e,t){return((e=e.x)[0]<0?e[1]-N-j:N-e[1])-((t=t.x)[0]<0?t[1]-N-j:N-t[1])}var si=ii(function(){return!0},function(e){var t=NaN,n=NaN,r=NaN,i;return{lineStart:function(){e.lineStart(),i=1},point:function(a,o){var s=a>0?M:-M,c=L(a-t);L(c-M)<j?(e.point(t,n=(n+o)/2>0?N:-N),e.point(r,n),e.lineEnd(),e.lineStart(),e.point(s,n),e.point(a,n),i=0):r!==s&&c>=M&&(L(t-r)<j&&(t-=r*j),L(a-s)<j&&(a-=s*j),n=ci(t,n,a,o),e.point(r,n),e.lineEnd(),e.lineStart(),e.point(s,n),i=0),e.point(t=a,n=o),r=s},lineEnd:function(){e.lineEnd(),t=n=NaN},clean:function(){return 2-i}}},function(e,t,n,r){var i;if(e==null)i=n*N,r.point(-M,i),r.point(0,i),r.point(M,i),r.point(M,0),r.point(M,-i),r.point(0,-i),r.point(-M,-i),r.point(-M,0),r.point(-M,i);else if(L(e[0]-t[0])>j){var a=e[0]<t[0]?M:-M;i=n*a/2,r.point(-a,i),r.point(0,i),r.point(a,i)}else r.point(t[0],t[1])},[-M,-N]);function ci(e,t,n,r){var i,a,o=z(e-n);return L(o)>j?st((z(t)*(a=R(r))*z(n)-z(r)*(i=R(t))*z(e))/(i*a*o)):(t+r)/2}function li(e){var t=R(e),n=2*I,r=t>0,i=L(t)>j;function a(e,n){return R(e)*R(n)>t}function o(e,n,r){var i=cn(e),a=cn(n),o=[1,0,0],s=un(i,a),c=ln(s,s),l=s[0],u=c-l*l;if(!u)return!r&&e;var d=t*c/u,f=-t*l/u,p=un(o,s),m=er(o,d);dn(m,er(s,f));var h=p,g=ln(m,h),_=ln(h,h),v=g*g-_*(ln(m,m)-1);if(!(v<0)){var y=B(v),b=er(h,(-g-y)/_);if(dn(b,m),b=sn(b),!r)return b;var x=e[0],S=n[0],C=e[1],w=n[1],T;S<x&&(T=x,x=S,S=T);var E=S-x,D=L(E-M)<j,O=D||E<j;if(!D&&w<C&&(T=C,C=w,w=T),O?D?C+w>0^b[1]<(L(b[0]-x)<j?C:w):C<=b[1]&&b[1]<=w:E>M^(x<=b[0]&&b[0]<=S)){var k=er(h,(-g+y)/_);return dn(k,m),[b,sn(k)]}}}function s(t,n){var i=r?e:M-e,a=0;return t<-i?a|=1:t>i&&(a|=2),n<-i?a|=4:n>i&&(a|=8),a}return ii(a,function(e){var t,n,c,l,u;return{lineStart:function(){l=c=!1,u=1},point:function(d,f){var p=[d,f],m,h=a(d,f),g=r?h?0:s(d,f):h?s(d+(d<0?M:-M),f):0;if(!t&&(l=c=h)&&e.lineStart(),h!==c&&(!(m=o(t,p))||ur(t,m)||ur(p,m))&&(p[2]=1),h!==c)u=0,h?(e.lineStart(),m=o(p,t),e.point(m[0],m[1])):(m=o(t,p),e.point(m[0],m[1],2),e.lineEnd()),t=m;else if(i&&t&&r^h){var _;!(g&n)&&(_=o(p,t,!0))&&(u=0,r?(e.lineStart(),e.point(_[0][0],_[0][1]),e.point(_[1][0],_[1][1]),e.lineEnd()):(e.point(_[1][0],_[1][1]),e.lineEnd(),e.lineStart(),e.point(_[0][0],_[0][1],3)))}!h||t&&ur(t,p)||e.point(p[0],p[1]),t=p,c=h,n=g},lineEnd:function(){c&&e.lineEnd(),t=null},clean:function(){return u|(l&&c)<<1}}},function(t,r,i,a){sr(a,e,n,i,t,r)},r?[0,-e]:[-M,e-M])}function ui(e,t,n,r,i,a){var o=e[0],s=e[1],c=t[0],l=t[1],u=0,d=1,f=c-o,p=l-s,m=n-o;if(!(!f&&m>0)){if(m/=f,f<0){if(m<u)return;m<d&&(d=m)}else if(f>0){if(m>d)return;m>u&&(u=m)}if(m=i-o,!(!f&&m<0)){if(m/=f,f<0){if(m>d)return;m>u&&(u=m)}else if(f>0){if(m<u)return;m<d&&(d=m)}if(m=r-s,!(!p&&m>0)){if(m/=p,p<0){if(m<u)return;m<d&&(d=m)}else if(p>0){if(m>d)return;m>u&&(u=m)}if(m=a-s,!(!p&&m<0)){if(m/=p,p<0){if(m>d)return;m>u&&(u=m)}else if(p>0){if(m<u)return;m<d&&(d=m)}return u>0&&(e[0]=o+u*f,e[1]=s+u*p),d<1&&(t[0]=o+d*f,t[1]=s+d*p),!0}}}}}var di=1e9,ea=-di;function ta(e,t,n,r){function i(i,a){return e<=i&&i<=n&&t<=a&&a<=r}function a(i,a,s,l){var u=0,d=0;if(i==null||(u=o(i,s))!==(d=o(a,s))||c(i,a)<0^s>0)do l.point(u===0||u===3?e:n,u>1?r:t);while((u=(u+s+4)%4)!==d);else l.point(a[0],a[1])}function o(r,i){return L(r[0]-e)<j?i>0?0:3:L(r[0]-n)<j?i>0?2:1:L(r[1]-t)<j?+(i>0):i>0?3:2}function s(e,t){return c(e.x,t.x)}function c(e,t){var n=o(e,1),r=o(t,1);return n===r?n===0?t[1]-e[1]:n===1?e[0]-t[0]:n===2?e[1]-t[1]:t[0]-e[0]:n-r}return function(o){var c=o,l=lr(),u,d,f,p,m,h,g,_,v,y,b,x={point:S,lineStart:function(){x.point=w,d&&d.push(f=[]),y=!0,v=!1,g=_=NaN},lineEnd:function(){u&&(w(p,m),h&&v&&l.rejoin(),u.push(l.result())),x.point=S,v&&c.lineEnd()},polygonStart:function(){c=l,u=[],d=[],b=!0},polygonEnd:function(){var e=C(),t=b&&e,n=(u=it(u)).length;(t||n)&&(o.polygonStart(),t&&(o.lineStart(),a(null,null,1,o),o.lineEnd()),n&&ei(u,s,e,a,o),o.polygonEnd()),c=o,u=d=f=null}};function S(e,t){i(e,t)&&c.point(e,t)}function C(){for(var t=0,n=0,i=d.length;n<i;++n)for(var a=d[n],o=1,s=a.length,c=a[0],l,u,f=c[0],p=c[1];o<s;++o)l=f,u=p,c=a[o],f=c[0],p=c[1],u<=r?p>r&&(f-l)*(r-u)>(p-u)*(e-l)&&++t:p<=r&&(f-l)*(r-u)<(p-u)*(e-l)&&--t;return t}function w(a,o){var s=i(a,o);if(d&&f.push([a,o]),y)p=a,m=o,h=s,y=!1,s&&(c.lineStart(),c.point(a,o));else if(s&&v)c.point(a,o);else{var l=[g=Math.max(ea,Math.min(di,g)),_=Math.max(ea,Math.min(di,_))],u=[a=Math.max(ea,Math.min(di,a)),o=Math.max(ea,Math.min(di,o))];ui(l,u,e,t,n,r)?(v||(c.lineStart(),c.point(l[0],l[1])),c.point(u[0],u[1]),s||c.lineEnd(),b=!1):s&&(c.lineStart(),c.point(a,o),b=!1)}g=a,_=o,v=s}return x}}var na,ra,ia,aa,oa={sphere:V,point:V,lineStart:function(){oa.point=ca,oa.lineEnd=sa},lineEnd:V,polygonStart:V,polygonEnd:V};function sa(){oa.point=oa.lineEnd=V}function ca(e,t){e*=I,t*=I,ra=e,ia=z(t),aa=R(t),oa.point=la}function la(e,t){e*=I,t*=I;var n=z(t),r=R(t),i=L(e-ra),a=R(i),o=r*z(i),s=aa*n-ia*r*a,c=ia*n+aa*r*a;na.add(ct(B(o*o+s*s),c)),ra=e,ia=n,aa=r}var ua=[null,null],da={type:`LineString`,coordinates:ua},eo=e=>e;new nt,new nt;var to=1/0,no=to,ro=-to,io=ro,ao={point:function(e,t){e<to&&(to=e),e>ro&&(ro=e),t<no&&(no=t),t>io&&(io=t)},lineStart:V,lineEnd:V,polygonStart:V,polygonEnd:V,result:function(){var e=[[to,no],[ro,io]];return ro=io=-(no=to=1/0),e}};new nt;function oo(e){return function(t){var n=new so;for(var r in e)n[r]=e[r];return n.stream=t,n}}function so(){}so.prototype={constructor:so,point:function(e,t){this.stream.point(e,t)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}};function co(e,t,n){var r=e.clipExtent&&e.clipExtent();return e.scale(150).translate([0,0]),r!=null&&e.clipExtent(null),on(n,e.stream(ao)),t(ao.result()),r!=null&&e.clipExtent(r),e}function lo(e,t,n){return co(e,function(n){var r=t[1][0]-t[0][0],i=t[1][1]-t[0][1],a=Math.min(r/(n[1][0]-n[0][0]),i/(n[1][1]-n[0][1])),o=+t[0][0]+(r-a*(n[1][0]+n[0][0]))/2,s=+t[0][1]+(i-a*(n[1][1]+n[0][1]))/2;e.scale(150*a).translate([o,s])},n)}function uo(e,t,n){return co(e,function(n){var r=+t,i=r/(n[1][0]-n[0][0]),a=(r-i*(n[1][0]+n[0][0]))/2,o=-i*n[0][1];e.scale(150*i).translate([a,o])},n)}function es(e,t,n){return co(e,function(n){var r=+t,i=r/(n[1][1]-n[0][1]),a=-i*n[0][0],o=(r-i*(n[1][1]+n[0][1]))/2;e.scale(150*i).translate([a,o])},n)}var ts=16,ns=R(30*I);function rs(e,t){return+t?is(e,t):function(e){return oo({point:function(t,n){t=e(t,n),this.stream.point(t[0],t[1])}})}(e)}function is(e,t){function n(r,i,a,o,s,c,l,u,d,f,p,m,h,g){var _=l-r,v=u-i,y=_*_+v*v;if(y>4*t&&h--){var b=o+f,x=s+p,S=c+m,C=B(b*b+x*x+S*S),w=dt(S/=C),T=L(L(S)-1)<j||L(a-d)<j?(a+d)/2:ct(x,b),E=e(T,w),D=E[0],O=E[1],k=D-r,A=O-i,ee=v*k-_*A;(ee*ee/y>t||L((_*k+v*A)/y-.5)>.3||o*f+s*p+c*m<ns)&&(n(r,i,a,o,s,c,D,O,T,b/=C,x/=C,S,h,g),g.point(D,O),n(D,O,T,b,x,S,l,u,d,f,p,m,h,g))}}return function(t){var r,i,a,o,s,c,l,u,d,f,p,m,h={point:g,lineStart:_,lineEnd:y,polygonStart:function(){t.polygonStart(),h.lineStart=b},polygonEnd:function(){t.polygonEnd(),h.lineStart=_}};function g(n,r){n=e(n,r),t.point(n[0],n[1])}function _(){u=NaN,h.point=v,t.lineStart()}function v(r,i){var a=cn([r,i]),o=e(r,i);n(u,d,l,f,p,m,u=o[0],d=o[1],l=r,f=a[0],p=a[1],m=a[2],ts,t),t.point(u,d)}function y(){h.point=g,t.lineEnd()}function b(){_(),h.point=x,h.lineEnd=S}function x(e,t){v(r=e,t),i=u,a=d,o=f,s=p,c=m,h.point=v}function S(){n(u,d,l,f,p,m,i,a,r,o,s,c,ts,t),h.lineEnd=y,y()}return h}}var as=oo({point:function(e,t){this.stream.point(e*I,t*I)}});function os(e,t,n,r,i){function a(a,o){return a*=r,o*=i,[t+e*a,n-e*o]}return a.invert=function(a,o){return[(a-t)/e*r,(n-o)/e*i]},a}function ss(e,t,n,r,i,a){if(!a)return os(e,t,n,r,i);var o=R(a),s=z(a),c=o*e,l=s*e,u=o/e,d=s/e,f=(s*n-o*t)/e,p=(s*t+o*n)/e;function m(e,a){return e*=r,a*=i,[c*e-l*a+t,n-l*e-c*a]}return m.invert=function(e,t){return[r*(u*e-d*t+f),i*(p-d*e-u*t)]},m}function cs(e){var t,n=150,r=480,i=250,a=0,o=0,s=0,c=0,l=0,u,d=0,f=1,p=1,m=null,h=si,g=null,_,v,y,b=eo,x=.5,S,C,w,T,E;function D(e){return w(e[0]*I,e[1]*I)}function O(e){return(e=w.invert(e[0],e[1]))&&[e[0]*F,e[1]*F]}D.stream=function(e){return T&&E===e?T:T=as(function(e){return oo({point:function(t,n){var r=e(t,n);return this.stream.point(r[0],r[1])}})}(u)(h(S(b(E=e)))))},D.preclip=function(e){return arguments.length?(h=e,m=void 0,A()):h},D.postclip=function(e){return arguments.length?(b=e,g=_=v=y=null,A()):b},D.clipAngle=function(e){return arguments.length?(h=+e?li(m=e*I):(m=null,si),A()):m*F},D.clipExtent=function(e){return arguments.length?(b=e==null?(g=_=v=y=null,eo):ta(g=+e[0][0],_=+e[0][1],v=+e[1][0],y=+e[1][1]),A()):g==null?null:[[g,_],[v,y]]},D.scale=function(e){return arguments.length?(n=+e,k()):n},D.translate=function(e){return arguments.length?(r=+e[0],i=+e[1],k()):[r,i]},D.center=function(e){return arguments.length?(a=e[0]%360*I,o=e[1]%360*I,k()):[a*F,o*F]},D.rotate=function(e){return arguments.length?(s=e[0]%360*I,c=e[1]%360*I,l=e.length>2?e[2]%360*I:0,k()):[s*F,c*F,l*F]},D.angle=function(e){return arguments.length?(d=e%360*I,k()):d*F},D.reflectX=function(e){return arguments.length?(f=e?-1:1,k()):f<0},D.reflectY=function(e){return arguments.length?(p=e?-1:1,k()):p<0},D.precision=function(e){return arguments.length?(S=rs(C,x=e*e),A()):B(x)},D.fitExtent=function(e,t){return lo(D,e,t)},D.fitSize=function(e,t){return function(e,t,n){return lo(e,[[0,0],t],n)}(D,e,t)},D.fitWidth=function(e,t){return uo(D,e,t)},D.fitHeight=function(e,t){return es(D,e,t)};function k(){var e=ss(n,0,0,f,p,d).apply(null,t(a,o)),m=ss(n,r-e[0],i-e[1],f,p,d);return u=function(e,t,n){return(e%=P)?t||n?nr(ar(e),or(t,n)):ar(e):t||n?or(t,n):rr}(s,c,l),C=nr(t,m),w=nr(u,C),S=rs(C,x),A()}function A(){return T=E=null,D}return function(){return t=e.apply(this,arguments),D.invert=t.invert&&O,k()}}function ls(e){var t=R(e);function n(e,n){return[e*t,z(n)/t]}return n.invert=function(e,n){return[e/t,dt(n*t)]},n}function us(e){return function(t,n){var r=R(t),i=R(n),a=e(r*i);return a===1/0?[2,0]:[a*i*z(t),a*z(n)]}}function ds(e){return function(t,n){var r=B(t*t+n*n),i=e(r),a=z(i),o=R(i);return[ct(t*a,r*o),dt(r&&n*a/r)]}}var ec=us(function(e){return B(2/(1+e))});ec.invert=ds(function(e){return 2*dt(e/2)});var tc=us(function(e){return(e=ut(e))&&e/z(e)});tc.invert=ds(function(e){return e});function nc(e,t){return[e,t]}nc.invert=nc,B(3)/2;var rc={};for(let[e,t]of Object.entries({55:`DC`,65:`CT DE MA NH NJ NY OR RI VT`,70:`AL CA FL GA IL IN IA KY MD MI MN MS NC OH PA SC TN VA WA WV WI`,75:`AR AZ CO ID KS LA ME MO NE NM OK TX UT WY`,80:`MT ND NV SD`}))for(let n of t.split(` `))rc[n]=Number(e);var ic={};for(let[e,t]of Object.entries({AL:`dct`,AR:`fs`,AZ:`kin csg yuma nog`,CA:`need santaMonica indio sanYsidro grape ket trc red bkr`,CO:`vai str`,FL:`lak nap`,ID:`twi bur`,IL:`mol las eff mtv pnl rck2 hanm`,IN:`gar por ang evn`,KS:`hay emp`,LA:`sli ham`,MA:`wor`,MD:`han`,ME:`houlton`,MI:`bay soo bhr btc hur musk`,MN:`alb roc scl`,MO:`sik`,MT:`mis gl sweetgrass`,NC:`stv ben fync stokesdale ashb rockingham`,ND:`pembina`,NE:`jbr np gi`,NJ:`trk`,NM:`gal lrds rat`,NV:`win elk bld`,NY:`watertown wellesley nbg plt champlain`,OH:`lor strg rich cam can`,OR:`med her pen`,PA:`gro haz pocp was nb bdf jon`,SC:`sn`,TN:`dan tri`,TX:`van fst bmt dt mid aledo glv`,UT:`cove grr sgu tre`,VA:`wyt sta midv`,VT:`wh stj derby highgate`,WA:`ell rit blaine yak`,WI:`tom prt bel eau wad wau apl`,WV:`hun bck`,WY:`buf grv raw lar`}))for(let n of t.split(` `))ic[n]=e;function ac(e,t){let n=y[e],r=y[t],i=function(e,t){return ua[0]=e,ua[1]=t,function(e){return na=new nt,on(e,oa),+na}(da)}([n.lon,n.lat],[r.lon,r.lat])*3959*1.08;function a(e){let t=y[e].state||ic[e],n=y[e].name?Math.min(8,i/2):0;return n/([`CT`,`DC`,`DE`,`IL`,`IN`,`NJ`,`OR`,`RI`,`VT`,`WV`].includes(t)?55:60)+(i/2-n)/rc[t]}return Math.round(3600*(a(e)+a(t)))}var oc={};for(let[e,t]of Object.entries(b)){let n=oc[e]={[t[0]]:0};for(let e=1;e<t.length;e++)n[t[e]]=n[t[e-1]]+ac(t[e-1],t[e])}var sc=(e,t,n)=>Math.abs(oc[e][t]-oc[e][n]);function cc(e){let t={[e]:{seconds:0,path:[]}},n=new Set([e]);for(;n.size;){let e=n.values().next().value;for(let r of n)t[r].seconds<t[e].seconds&&(e=r);n.delete(e);let r=t[e];for(let i of x[e])for(let a of b[i]){let o=r.seconds+sc(i,a,e),s=t[a];(!s||o<s.seconds||o===s.seconds&&r.path.length+1<s.path.length)&&(t[a]={seconds:o,path:[i,...r.path]},n.add(a))}}return t}function lc(e,t,n){let r=e=>e.seconds+sc(t,e.end,n),i=e.reduce((e,t)=>r(e)<=r(t)?e:t),a=b[t],o=a.indexOf(i.end),s=a.indexOf(n),c=o<=s?a.slice(o,s+1):a.slice(s,o+1).reverse();return{end:n,seconds:r(i),segments:[...i.segments,c]}}function uc(e){let t=cc(e);return{fastest:t,drive:function(n,r,i=!1){let a=[{end:n,seconds:0,segments:[]}];for(let e=0;e+1<r.length;e++){let t=r[e];a=b[t].filter(t=>x[t].includes(r[e+1])).map(e=>lc(a,t,e))}let o=r.at(-1),s=a.reduce((e,t)=>e.seconds<=t.seconds?e:t);if(!o||!x[e].includes(o))return{...s,arrived:!1};let c=lc(a,o,e);return!i&&a.some(e=>b[o].some(n=>n!==e.end&&e.seconds+sc(o,e.end,n)+t[n].seconds<c.seconds))?{...s,arrived:!1,finishSeconds:c.seconds}:{...c,arrived:!0}}}}var dc={scale:1368.7558103899516,translate:[599.7158289393984,358.47465469472127]},el=function(e){var t=0,n=M/3,r=cs(e),i=r(t,n);return i.parallels=function(e){return arguments.length?r(t=e[0]*I,n=e[1]*I):[t*F,n*F]},i}(function(e,t){var n=z(e),r=(n+z(t))/2;if(L(r)<j)return ls(e);var i=1+n*(2*r-n),a=B(i)/r;function o(e,t){var n=B(i-2*r*z(t))/r;return[n*z(e*=r),a-n*R(e)]}return o.invert=function(e,t){var n=a-t,o=ct(e,L(n))*lt(n);return n*r<0&&(o-=M*lt(e)*lt(n)),[o/r,dt((i-(e*e+n*n)*r*r)/(2*r))]},o}).scale(155.424).center([0,33.6442]).parallels([29.5,45.5]).scale(1070).translate([480,250]).rotate([96,0]).center([-.6,38.7]).scale(dc.scale).translate(dc.translate),tl=e=>el([y[e].lon,y[e].lat]),nl=e=>e.map(e=>tl(e).join(`,`)).join(` `),H=document.querySelector(`.map`),rl=H.querySelector(`.viewport`),U=H.querySelector(`.roads`),il=H.querySelector(`.markers`),al=matchMedia(`(prefers-reduced-motion: reduce)`),W=1,ol=0,sl=0,cl;function ll(){ol=Math.max(-.5*(W-1),Math.min(.5*(W-1),ol)),sl=Math.max(-.5*(W-1),Math.min(.5*(W-1),sl)),rl.style.transform=`translate(`+ol*100+`%,`+sl*100+`%) scale(`+W+`)`,H.style.setProperty(`--scale`,String(1/W)),H.classList.toggle(`draggable`,W>1);for(let e of H.querySelectorAll(`.zoom button`))e.disabled=e.dataset.action===`in`?W>=4:W===1}function ul(e){let t=W;W=e===`fit`?1:Math.max(1,Math.min(4,W*(e===`in`?1.5:1/1.5))),ol*=W/t,sl*=W/t,ll()}H.addEventListener(`pointerdown`,e=>{W===1||e.target.closest(`button`)||(cl={x:e.clientX-ol*rl.offsetWidth,y:e.clientY-sl*rl.offsetHeight},H.setPointerCapture(e.pointerId),H.classList.add(`dragging`))}),H.addEventListener(`pointermove`,e=>{cl&&(ol=(e.clientX-cl.x)/rl.offsetWidth,sl=(e.clientY-cl.y)/rl.offsetHeight,ll())}),H.addEventListener(`lostpointercapture`,()=>{cl=void 0,H.classList.remove(`dragging`)});var dl=e=>{let[t,n]=tl(e);return`left:`+t/12+`%;top:`+n/7.2+`%`},eu=0,tu=[];function nu(e,t,n,r,i){cancelAnimationFrame(eu);let a=r?0:n.length;for(;a<n.length&&tu[a]?.join()===n[a].join();)a++;tu=n;let o=(e,t)=>`<div class="pin `+t+(tl(e)[1]<112?` below`:``)+`" style="`+dl(e)+`"><b>`+t+`</b></div>`;il.innerHTML=o(e.from,`A`)+o(e.to,`B`);let s=n.at(-1)?.at(-1)??e.from;t.length&&!i&&s!==e.from&&il.insertAdjacentHTML(`beforeend`,`<i class="dot" style="`+dl(s)+`"></i>`);let c=(e,t)=>{let n=nl(e.flat());return n?`<g class="`+(t?`active`:``)+`">`+[`outline`,`stroke`,`stripe`].map(e=>`<polyline class="`+e+`" points="`+n+`"/>`).join(``)+`</g>`:``};U.innerHTML=`<g class="preview"></g>`+c(n.slice(0,a),!1)+c(n.slice(a),!0);let l=U.querySelector(`.preview`),u=t.at(-1);function d(e,t=!1){if(l.replaceChildren(),!e)return;let n=document.createElementNS(U.namespaceURI,`polyline`);n.setAttribute(`class`,`ghost`),n.setAttribute(`points`,nl(b[e])),n.setAttribute(`data-road`,e),l.append(n),t&&n.animate([{opacity:0},{opacity:1}],{duration:240,easing:`ease-out`})}let f=i?void 0:u;if(!r||al.matches){d(f);return}let p=U.querySelector(`.active .stroke`),m=p?.getTotalLength()??0,h=()=>{il.insertAdjacentHTML(`beforeend`,`<i class="pulse" style="`+dl(s)+`"></i>`)};if(!p||m<1){d(f,!0),h();return}let g=t[a],_=i?n.slice(a,-1).flat().map(tl):[],v=i?_.reduce((e,[t,n],r)=>r?e+Math.hypot(t-_[r-1][0],n-_[r-1][1]):e,0):m,y=v>1&&m-v>1,x=v<1;d(x?u:g,x);let S=p.getAttribute(`points`);U.insertAdjacentHTML(`afterbegin`,`<defs><mask maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="720" id="reveal"><polyline fill="none" points="`+S+`" stroke="white" stroke-linejoin="round" stroke-linecap="round" stroke-width="18" stroke-dasharray="`+m+`" stroke-dashoffset="`+m+`"/></mask></defs>`);let C=U.querySelector(`mask polyline`),w=U.querySelector(`.active`);w.setAttribute(`mask`,`url(#reveal)`),U.insertAdjacentHTML(`beforeend`,`<g class="car"><rect x="-17" y="-10" width="34" height="20" rx="6" fill="#ffb72f" stroke="#122b3b" stroke-width="2"/><path fill="#142e3e" d="M4-8H9V8H4ZM-11-8H-8V8H-11Z"/><path stroke="white" stroke-width="4" d="M15-7v4m0 6v4"/></g>`);let T=U.querySelector(`.car`),E=performance.now();function D(e){let t=Math.min(1,(e-E)/(y?2e3:1250)),n=e=>(1-Math.cos(Math.PI*e))*.5,r=y?t<.5?v*n(t*2):v+(m-v)*n(t*2-1):m*n(t);!x&&(r>=v||t===1)&&(x=!0,d(u,!0)),C.setAttribute(`stroke-dashoffset`,String(m-r));let a=p.getPointAtLength(r),o=p.getPointAtLength(r+1);T.setAttribute(`transform`,`translate(`+a.x+` `+a.y+`) rotate(`+Math.atan2(o.y-a.y,o.x-a.x)*180/Math.PI+`)`),t<1?eu=requestAnimationFrame(D):(T.remove(),w.removeAttribute(`mask`),i&&d(),h())}eu=requestAnimationFrame(D)}var G=e=>document.querySelector(e),K=(e,t=18)=>`<svg aria-hidden="true" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">${e.map(([e,t])=>`<${e} ${Object.entries(t).map(([e,t])=>e+`="`+t+`"`).join(` `)}/>`).join(``)}</svg>`,ru=e=>`<svg class="shield" viewBox="0 0 50 52" aria-hidden="true">
 <path fill="#fff" stroke="#23374f" stroke-width="1.1" d="M25 1Q35 5 43 1Q61 35 25 51Q-11 35 7 1Q15 5 25 1Z"/>
 <path fill="#cf322b" d="M4.8 15Q5 10 8.4 3.8Q16 6.8 25 3.3Q34 6.8 41.6 3.8Q45 10 45.2 15Z"/>
 <path fill="#17448b" d="M4.5 16.5H45.5Q47 39 25 48.6Q3 39 4.5 16.5Z"/>
 <g fill="white" text-anchor="middle" font-family="Barlow Condensed, sans-serif" font-weight="700">
 <text x="25" y="12.7" letter-spacing=".45" font-size="7.5">INTERSTATE</text><text x="25" y="38" font-size="26">${C(e)}</text></g></svg>`;function iu(e,t){try{return JSON.parse(localStorage.getItem(`highwaydle.`+e)??`null`)??t}catch{return t}}function au(e,t){try{localStorage.setItem(`highwaydle.`+e,JSON.stringify(t))}catch{}}var ou=()=>({path:[],gaveUp:!1}),su={hops:`Fewest hops`,time:`Fastest time`},q=iu(`objective`,`hops`)===`time`?`time`:`hops`,J=()=>q===`time`,Y=ne(),X=!1,Z=ce(Y),cu=uc(Z.to);function lu(){return{hops:X?ou():iu(`day`+Y,ou()),time:X?ou():iu(`time.day`+Y,ou())}}var uu=lu(),Q=uu[q],du=iu(`mode`,`guided`),$=``,ed=Q.gaveUp,td={hops:iu(`results`,{}),time:iu(`time.results`,{})},nd=G(`dialog`),rd=()=>cu.drive(Z.from,Q.path,Q.finish),id=()=>J()?rd().arrived:O(Z,Q.path),ad=()=>Q.gaveUp||id(),od=()=>J()?cu.fastest[Z.from].path:A(Z),sd=e=>y[e].name+`, `+y[e].state,cd=e=>e+(e===1?` hop`:` hops`);function ld(e){let t=Math.round(e/60);return t<60?t+`m`:Math.floor(t/60)+`h `+t%60+`m`}var ud=()=>J()?`≈ `+ld(rd().seconds):cd(Q.path.length);function dd(){if(Q.gaveUp)return 0;if(!J())return k(A(Z).length,Q.path.length);let e=Math.round(cu.fastest[Z.from].seconds/60),t=Math.round(rd().seconds/60);return t===e?100:Math.min(99,k(e,t))}var ef=e=>w(e)+({"76e":` East`,"76w":` West`,"88e":` East`,"88w":` West`}[e]??``),tf=()=>X?`Practice`:`Daily Challenge #`+(Y-ne(new Date(2026,0,1))+1),nf=e=>{G(`#status`).textContent=e},rf=(e,t)=>w(e)+(t.some(t=>t!==e&&w(t)===w(e))?e.endsWith(`e`)?` East`:` West`:``),af=(e,t,n)=>`<button data-action="${e}" aria-label="${t}" title="${t}">${K(n,19)}</button>`;G(`[data-action="help"]`).innerHTML=K(a,20)+`<span>How to play</span>`,G(`[data-action="stats"]`).innerHTML=K(r,21)+`<span>Stats</span>`,G(`[data-action="hops"]`).innerHTML=K(m)+su.hops,G(`[data-action="time"]`).innerHTML=K(o)+su.time,G(`.zoom`).innerHTML=af(`in`,`Zoom in`,p)+af(`out`,`Zoom out`,f),G(`.fit`).innerHTML=K(s),ul(`fit`);function of(){for(let e of document.querySelectorAll(`.objectives button`))e.setAttribute(`aria-pressed`,String(e.dataset.action===q));G(`.challenge`).classList.toggle(`long`,y[Z.from].name.length+y[Z.to].name.length>17||Math.max(y[Z.from].name.length,y[Z.to].name.length)>10);let n=(e,t)=>`<span class="stop ${t}">${y[e].name}<span>, ${y[e].state}</span></span>`;G(`.challenge`).innerHTML=`<div class="copy">
  <div class="eyebrow">${K(t,17)}${tf()}</div>
  <h1>${n(Z.from,`origin`)}${K(e,40)}${n(Z.to,`dest`)}</h1>
  <p>${J()?`Find the route with the shortest estimated drive time.`:`Connect the cities using the fewest interstates.`}</p></div>`}function sf(){let{path:e}=Q,t=(e,t)=>`<span class="endpoint ${t}"><b>${t}</b>${y[e].name}</span>`;G(`.trip`).innerHTML=`<div class="row"><h2>${J()?K(o,21)+`Drive time`:K(m,21)+`Your route`}</h2><span class="count">${ud()}</span>
 <button class="undo" data-action="undo" ${!e.length||ad()?`disabled`:``}>${K(_,16)}Undo</button></div>
 <div class="timeline">${t(Z.from,`A`)}<div class="track"><div class="trail">${e.length?e.map(e=>`<span title="${ef(e)}" aria-label="${ef(e)}">${ru(e)}</span>`).join(``):K(n,22)}</div></div>${t(Z.to,`B`)}</div>`;let r=G(`.trail`);r.scrollLeft=r.scrollWidth}function cf(){let t=od(),n=dd()===100,r=cd(Q.path.length)+` taken · `+cd(t.length)+` optimal`,i=`Optimal route`;if(J()){let e=cu.fastest[Z.from].seconds,t=rd().seconds,n=Math.round(t/60)-Math.round(e/60);r=Q.gaveUp?`Route incomplete`:`Your drive `+ld(t)+(n?` · `+ld(n*60)+` slower`:``),i=`Fastest route · `+ld(e)}return`<div class="result">
 <div class="eyebrow">${K(c)} ${id()?`Destination reached`:`Route revealed`}</div>
 <h2>${Q.gaveUp?`Trip ended`:n?`Perfect route!`:`You made it!`}</h2>
 <div class="score">${dd()}<small> / 100</small></div>
 <p>${r}</p>
 <div class="best"><strong>${i}</strong><div class="${t.length>4?`compact`:``}">${t.map(e=>`<span>${ru(e)}${ef(e)}</span>`).join(K(e,15))}</div>
 <button data-action="compare">${K(d,16)}${ed?`Show my route`:J()?`Map fastest route`:`Map optimal route`}</button></div>
 <button class="confirm" data-action="share">${K(h)}Share result</button>
 <button class="more" data-action="practice">${K(g)}New practice trip</button></div>`}function lf(){let t=D(Z,Q.path),n=Q.path.at(-1),r=du===`guided`,a=J()&&!ad()?rd().finishSeconds:void 0,o=r?t.map(e=>`<button type="button" class="choice" aria-pressed="${$===e}" data-id="${e}">${ru(e)}<span>${rf(e,t)}</span><i>${K(i,13)}</i></button>`).join(``):``,s=n?`Connecting to <strong>`+ef(n)+`</strong>`:`Leaving <strong>`+sd(Z.from)+`</strong>`;G(`.play`).innerHTML=ad()?cf():`
 <div class="switch"><button data-action="guided" aria-pressed="${r}">${K(u,19)}Guided</button><button data-action="manual" aria-pressed="${!r}">${K(l,19)}Manual</button></div>
 <form>
 <div class="instructions">${a?`<button type="button" data-action="finish">${K(c,16)}Finish on ${ef(n)} · ≈ ${ld(a)}</button><p>Or take another highway</p>`:`<h2>${r?`Choose`:`Enter`} a highway</h2><p>${s}${r&&t.length>6?` · ${t.length} options`:``}</p>`}</div>
 ${r?`<div class="options ${t.length>4?`dense`:``}">${o}</div>`:`<div class="manual">
 <label for="number">Interstate number</label><input id="number" placeholder="Type a number or I-…" autocomplete="off" maxlength="24" required spellcheck="false">
 <p role="alert" id="error"></p></div>`}
 <button type="submit" class="confirm" ${r&&!$?`disabled`:``}>Confirm highway ${K(e,21)}</button>
 </form>
 <button class="give" data-action="give">${K(c,15)}Give up</button>`}function uf(){G(`footer`).innerHTML=(X?`<button data-action="daily">`+K(t,16)+`Back to daily</button>`:`<span>`+K(t,15)+`Next challenge in <time></time></span>`)+`<span class="decoration"></span>`+(X?`<button data-action="practice">`+K(g,16)+`New trip</button>`:`<button data-action="practice">`+K(g,16)+`Practice mode</button>`),df()}function df(){let e=document.querySelector(`time`);if(!e)return;let t=new Date,n=new Date(t);n.setHours(24,0,0,0),e.textContent=new Date(Math.max(0,n.getTime()-t.getTime())).toISOString().slice(11,19)}function ep(e=!1){let t=ed?od():Q.path,n=J()?cu.drive(Z.from,t,ed||Q.finish).segments:ee(Z,t);nu(Z,t,n,e,ad())}function tp(e=!1){of(),sf(),lf(),uf(),ep(e)}function np(){if(X)return;let e=J()?`time.`:``;au(e+`day`+Y,Q),ad()&&(td[q][Y]=dd(),au(e+`results`,td[q]))}function rp(e){if(X=e,Y=ne(),X){let e=Z;do Z=ce(Math.floor(Math.random()*1e7));while(Z.from===e.from&&Z.to===e.to)}else Z=ce(Y);cu=uc(Z.to),uu=lu(),ip(q)}function ip(e){q=e,Q=uu[q],ed=Q.gaveUp,$=``,ul(`fit`),tp()}function ap(e){let t=document.querySelector(`.choice[aria-pressed=true] .shield,#number`)?.getBoundingClientRect();e?Q.path.push(e):Q.finish=!0,$=``,np(),tp(!0);let n=G(`.trail span:last-child .shield`);if(e&&t&&!matchMedia(`(prefers-reduced-motion:reduce)`).matches){let e=n.getBoundingClientRect(),r=t.x+t.width/2-e.x-e.width/2,i=t.y-e.y,a=n.cloneNode(!0);a.style.cssText=`position:fixed;pointer-events:none;z-index:8;left:${e.x}px;top:${e.y}px;width:${e.width}px;height:${e.height}px`,document.body.append(a),n.style.opacity=`0`,a.animate([{transform:`translate(${r}px,${i}px) scale(1.2)`},{transform:`translate(${r*.55}px,${i*.55-65}px) scale(1.7) rotate(-12deg)`},{transform:`none`}],{duration:600,easing:`ease-in-out`}).onfinish=()=>{a.remove(),n.style.opacity=`1`}}id()?(nf(`Destination reached. `+ud()+`. `+dd()+` out of 100.`),matchMedia(`(max-width: 760px)`).matches&&G(`.result`).scrollIntoView({block:`nearest`})):(nf(w(Q.path.at(-1))+` added. `+ud()),du===`manual`&&G(`#number`).focus({preventScroll:!0}))}document.addEventListener(`submit`,e=>{if(e.preventDefault(),!ad()){if(du===`manual`){let e=G(`#number`),t=te(e.value,D(Z,Q.path));if(t.length!==1){G(`#error`).textContent=t.length?`Two corridors share that number. Add East or West.`:`No connection here. Try another interstate.`,e.select();return}$=t[0]}$&&ap($)}});function op(e,t){nd.innerHTML=`<div class="row"><h2 id="modal-title">${e}</h2>${af(`close`,`Close`,v)}</div>`+t,nd.showModal()}function sp(){let e=td[q],t=Object.values(e),n=e[Y]==null?Y-1:Y,r=0;for(;e[n--]>0;)r++;let i=[[t.length,`Played`],[t.filter(e=>e>0).length,`Finished`],[t.filter(e=>e===100).length,`Perfect`],[r,`Day streak`]];op(`Daily stats · `+su[q],`<div class="stats">`+i.map(([e,t])=>`<div><strong>`+e+`</strong>`+t+`</div>`).join(``)+`</div><p>Average score &nbsp; <b>`+(t.length?Math.round(t.reduce((e,t)=>e+t,0)/t.length)+` / 100`:`—`)+`</b></p><p>Daily results are saved on this device. Practice trips don’t count.</p>`)}var cp=()=>`<p>Play the same trip two ways. <b>Fewest hops</b> counts each confirmed interstate as one hop. <b>Fastest time</b> rewards the quickest drive, even if you change highways more often. Each tab saves its own progress and score.</p>
<p><b>Guided</b> lists connecting highways, major routes first. In <b>Manual</b>, type a number or a name like I-10. Switch modes at any time.</p>
<p>Confirm a highway to see its full length in translucent red. Choose the next one and the car fills in the stretch you drove. At the interchange, the red preview switches to your new highway. The trip ends when you reach B.</p>
<p>This simplified network treats highways in the same metro as connected. It skips local roads, beltways and some smaller corridors.</p>
${J()?`<p><b>Drive time</b> counts completed stretches. Your first highway stays at 0m until you choose an exit. When roads meet twice, the game picks the quickest transfer. If a shortcut is possible, you can finish on the current highway or keep choosing.</p>
<p>Times use approximate road distances and typical state speed limits, with slower city approaches. Traffic and stops are excluded.</p>
<p><b>Scoring</b> compares the fastest time with yours, rounded to minutes. Matching the fastest time earns 100. Taking 4 hours on a 3-hour trip earns 75.</p>`:`<p><b>Scoring</b> gives 100 points for any shortest route. Three optimal hops in four earns 75.</p>`}
<p>Undo removes the last highway. Giving up reveals the route for zero points.</p>
<button class="confirm" data-action="close">Got it ${K(i)}</button>`;async function lp(){let e=`Highwaydle · ${tf()} · ${su[q]}
${sd(Z.from)} → ${sd(Z.to)}
${Q.gaveUp?`Gave up`:ud()}${J()?` · Fastest `+ld(cu.fastest[Z.from].seconds):``} · ${dd()}/100`;try{await navigator.clipboard.writeText(e),G(`[data-action=share]`).innerHTML=K(i)+`Copied!`,nf(`Result copied`)}catch{op(`Share result`,`<textarea readonly></textarea>`);let t=G(`textarea`);t.value=e,t.select()}}nd.addEventListener(`click`,e=>{if(e.target===nd){let t=nd.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&nd.close()}}),document.addEventListener(`click`,t=>{let n=t.target.closest(`button`);if(!n||n.disabled)return;let{id:r,action:i}=n.dataset;if(r){$=r;for(let e of document.querySelectorAll(`.choice`))e.setAttribute(`aria-pressed`,String(e===n));if(G(`.confirm`).disabled=!1,J()&&Q.path.length){let t=cu.drive(Z.from,[...Q.path,r]);G(`.confirm`).innerHTML=`Confirm · ≈ ${ld(t.seconds)} ${K(e,21)}`}}switch(i){case`in`:case`out`:case`fit`:ul(i);break;case`help`:op(`How to play`,cp());break;case`hops`:case`time`:i!==q&&(au(`objective`,i),ip(i),nf(su[i]+`. `+ud()));break;case`finish`:ap();break;case`stats`:sp();break;case`close`:nd.close();break;case`guided`:case`manual`:if(du===i)break;du=i,au(`mode`,du),$=``,lf(),du===`manual`&&G(`#number`).focus();break;case`give`:op(`End this trip?`,`<p>Reveal the optimal route and finish ${X?`this trip`:`today’s challenge`} with zero points.</p><button class="confirm" data-action="reveal">Give up and reveal</button><button class="more" data-action="close">Keep playing</button>`);break;case`reveal`:nd.close(),Q.gaveUp=!0,np(),ed=!0,tp();break;case`compare`:ed=!ed,lf(),ul(`fit`),ep();break;case`share`:lp();break;case`practice`:rp(!0);break;case`daily`:rp(!1);break;case`undo`:Q.path.pop(),$=``,np(),tp(),nf(`Last hop removed`)}}),setInterval(()=>{!X&&ne()!==Y&&(nd.close(),rp(!1)),df()},1e3),tp();