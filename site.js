'use strict';
const $=id=>document.getElementById(id),all=s=>[...document.querySelectorAll(s)];
const live=location.hostname==='fragiplace.github.io',repo='https://github.com/fragiplace/echo-chess';
for(const a of all('[data-file]'))a.href=(live?repo+'/releases/latest/download/':'../distribution/')+a.dataset.file;
$('scan').onclick=()=>$('qr').showModal();$('close').onclick=()=>$('qr').close();
let en=false,index=0,group=0,answer='';
const t=(el,eng)=>en?eng:el;
const slides=[['game','Παρτίδα','Game','Knight F three','Nf3'],['memory','Μνήμη','Memory','Memory mode','01'],['puzzles','Γρίφοι','Puzzles','Audio puzzles','02'],['academy','Academy','Academy','Level three','03']];
function slide(delta=0){
 index=(index+delta+slides.length)%slides.length;
 const [name,el,eng,say,san]=slides[index];
 $('shot').src=name+'.png';$('shot').alt='Echo Chess · '+t(el,eng);
 $('slideName').textContent=t(el,eng);$('phrase').textContent=say;$('san').textContent=san;
}
$('prev').onclick=()=>slide(-1);$('next').onclick=()=>slide(1);
$('sample').onclick=()=>{
 const reset=()=>$('play').textContent='▶';
 const fail=()=>{$('play').textContent='×';$('phrase').textContent=t('Χωρίς φωνή','No voice');setTimeout(()=>{reset();slide()},2000)};
 if(!window.speechSynthesis)return fail();
 speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(slides[index][3]);u.lang='en-US';u.rate=.88;u.onend=reset;u.onerror=fail;
 $('play').textContent='…';speechSynthesis.speak(u)
};
for(const [id,n] of [['wave',111],['mini',26]])for(let j=0;j<n;j++){
 const i=document.createElement('i'),x=Math.min(j,n-1-j)/n;
 i.style.height=(4+90*Math.abs(Math.sin(x*22))*(.3+.7*Math.abs(Math.cos(x*61)))*Math.min(x*9,1))+'%';
 i.style.opacity=Math.min(.18+x*3,1);$(id).append(i)
}
function board(){
 const win=answer==='b8';
 $('board').replaceChildren();
 for(let j=0;j<64;j++){
  const c=document.createElement('div'),square='abcdefgh'[j%8]+(8-Math.floor(j/8));
  if((j+Math.floor(j/8))%2)c.className='dark';
  if(win&&[1,2,3,11].includes(j))c.className='path';
  if(j===(win?1:11))c.innerHTML='<svg viewBox="0 0 32 32"><path fill="white" stroke="#132923" stroke-width="1.6" d="M5 4h5v4h4V4h4v4h4V4h5v8l-4 3v7l4 4v3H5v-3l4-4v-7l-4-3Z M6 12h20M9 15h14M9 22h14M5 26h22"/></svg>';
  else if(j<8||j%8===0)c.textContent=square;
  $('board').append(c)
 }
 $('result').textContent=!answer?'':win?t('Σωστά! d7 → d8 → c8 → b8.','Correct! d7 → d8 → c8 → b8.'):t('Δοκίμασε ξανά. Ξεκίνα από το d8 και πήγαινε δύο αριστερά.','Try again. Start on d8 and go two left.');
}
for(const b of all('#quiz button'))b.onclick=()=>{answer=b.textContent;board()};
const groups=[
 ['Μενού','Menu',[
 ['Start my daily training','Προσωπικό πρόγραμμα με τον AI Coach','Adaptive daily plan'],['My statistics','Βαθμολογίες ανά δεξιότητα','Skill ratings'],['Check for updates','Έλεγχος έκδοσης στο GitHub','Check GitHub for updates'],['New game','Νέα παρτίδα','Start a game'],['Game settings','Ρυθμίσεις παρτίδας','Game settings'],['Audio puzzles','Ηχητικοί γρίφοι','Open audio puzzles'],['Memory mode','Ασκήσεις μνήμης','Train your memory'],['Academy','Μαθήματα','Open lessons'],['Daily challenge','Ημερήσια πρόκληση','Daily challenge'],['My puzzles','Γρίφοι από τις παρτίδες σου','Puzzles from your games'],['Exit','Επιστροφή με Yes, ακύρωση με No','Yes to return, No to stay'],['Help','Διαθέσιμες εντολές','Hear available commands']]],
 ['Παρτίδα','Game',[
 ['E four','e4 · Κίνηση πιονιού','e4 · Pawn move'],['Knight takes G four','Nxg4 · Ο ίππος παίρνει στο g4','Nxg4 · Knight captures on g4'],['Queen D one mate','Qd1# · Ματ με τη βασίλισσα','Qd1# · Queen checkmate'],['Short castle','O-O · Μικρό ροκέ','O-O · Short castle'],['Long castle','O-O-O · Μεγάλο ροκέ','O-O-O · Long castle'],['Show board / Hide board','Εμφάνιση ή απόκρυψη σκακιέρας','Toggle board visibility'],['Evaluation','Εκτίμηση θέσης','Evaluate the position'],['Best move','Προτεινόμενη κίνηση','Suggest a move'],['Coach on / off','Σχολιασμός κινήσεων','Move feedback']]],
 ['Προπόνηση','Training',[
 ['Visualization','Νοερή απεικόνιση','Visualization drills'],['Opening trainer','Εξάσκηση σε ανοίγματα','Opening practice'],['Blindfold level five','Τρεις ματιές στη σκακιέρα ανά παρτίδα','Three peeks per game'],['Puzzle library','Γρίφοι Lichess με φίλτρα','Filtered Lichess puzzles'],['Next block','Επόμενη ενότητα του AI Coach','Next coach block'],['Auto next on','Συνέχεια μετά από σωστή απάντηση','Advance on success'],['Analyze game','Ανάλυση του PGN που φόρτωσες','Analyze the loaded PGN'],['Level three','Στο Academy, διαδρομές ίππου','In Academy, shortest knight routes'],['Next / Previous','Επόμενη ή προηγούμενη άσκηση','Next or previous exercise'],['Repeat','Επανάληψη εκφώνησης','Repeat the prompt'],['Hint','Υπόδειξη','Get a clue'],['Solution','Άκου τη λύση','Hear the solution'],['Rook B eight','Απάντηση σε άσκηση μνήμης','Memory exercise answer'],['My progress','Πρόοδος','Your progress']]],
 ['Ήχος','Audio',[
 ['Train my voice','Προσωπική δοκιμή φωνής','Personal voice practice'],['Hands free on','Ακρόαση με κλειδωμένη οθόνη Android','Keep listening on the Android lock screen'],['Next voice','Αλλαγή εγκατεστημένης αγγλικής φωνής','Cycle English voices'],['Sound check','Δοκιμή μικροφώνου','Test the microphone'],['Quiet speech on / off','Ευαισθησία σε χαμηλή φωνή','Quiet voice sensitivity'],['Noisy room on','Πες «Chess» πριν από την εντολή','Prefix commands with “Chess”'],['Chess noisy room off','Απενεργοποίηση λειτουργίας θορύβου','Disable noisy room mode'],['Listening tone on / off','Ηχητικό σήμα ακρόασης','Listening cue']]]
];
function commands(){
 $('tabs').replaceChildren();$('rows').replaceChildren();
 const q=$('search').value.toLowerCase().trim();
 groups.forEach((g,k)=>{
  const b=document.createElement('button');b.textContent=g[+en];b.setAttribute('aria-pressed',!q&&group===k);
  b.onclick=()=>{group=k;$('search').value='';commands()};$('tabs').append(b);
  for(const row of g[2]){
   if(q?!row.join(' ').toLowerCase().includes(q):group!==k)continue;
   const line=document.createElement('div'),label=document.createElement('b');label.textContent=row[0];
   line.append(label,row[1+Number(en)]);$('rows').append(line)
  }
 });
 if(!$('rows').children.length)$('rows').textContent=t('Δεν βρέθηκε εντολή.','No commands found.')
}
$('search').oninput=commands;
function language(english){
 en=english;document.documentElement.lang=en?'en':'el';
 document.title='Echo Chess · '+t('Σκάκι με τη φωνή σου','Play chess by voice');
 $('en').setAttribute('aria-pressed',en);$('el').setAttribute('aria-pressed',!en);
 for(const a of all('[data-en]')){a.dataset.el??=a.textContent;a.textContent=t(a.dataset.el,a.dataset.en)}
 $('search').placeholder=t('Αναζήτηση εντολής','Search commands');
 document.querySelector('.stats b').textContent=t('40.000','40,000');
 $('qrNote').textContent=live?'fragiplace.github.io/echo-chess/':t('Το QR θα λειτουργεί μετά τη δημοσίευση.','QR available after publication.');
 if(live)$('report').href=repo+'/issues/new';
 else{
  $('report').download='echo-chess-issue.txt';$('report').textContent=t('Λήψη προτύπου αναφοράς','Download issue template');
  $('report').href='data:text/plain;charset=utf-8,'+encodeURIComponent('Echo Chess 2.0.0\n'+t('Συσκευή\n\nΤι είπα\n\nΤι συνέβη','Device\n\nWhat I said\n\nWhat happened'))
 }
 slide();board();commands()
}
$('el').onclick=()=>language(false);$('en').onclick=()=>language(true);language(false);