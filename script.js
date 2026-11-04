const navRail = document.getElementById('navRail');
const menuToggle = document.getElementById('menuToggle');
menuToggle.addEventListener('click', () => {
  const open = navRail.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => {
  document.querySelectorAll('.nav-link').forEach(item => item.classList.remove('active'));
  link.classList.add('active');
  navRail.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
const sections = [...document.querySelectorAll('main section[id]')];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, {rootMargin:'-35% 0px -55% 0px'});
sections.forEach(section => observer.observe(section));

const flowModes = {
  sadar: {
    kicker:'MODE 01 / CONSCIOUS', title:'Kamu memutuskan<br>untuk mengambil buku.',
    description:'Gerak sadar dilakukan atas kehendak kita. Otak mengolah informasi dan mengirim perintah menuju otot.',
    example:'Mengambil buku di meja.',
    steps:[['Rangsangan','Mata melihat buku'],['Diproses','Informasi ke otak'],['Perintah','Otak mengirim sinyal'],['Respons','Otot menggerakkan tangan']]
  },
  refleks: {
    kicker:'MODE 02 / REFLEX', title:'Tubuh merespons<br>secara cepat.',
    description:'Pada gerak refleks tertentu, sumsum tulang belakang dapat memproses respons dengan cepat tanpa menunggu perintah sadar dari otak.',
    example:'Menarik tangan saat terkena rangsangan panas (cukup pelajari lewat ilustrasi).',
    steps:[['Rangsangan','Reseptor menerima'],['Diteruskan','Impuls menuju sumsum'],['Diproses','Sumsum mengatur respons'],['Respons','Otot bergerak cepat']]
  }
};
document.querySelectorAll('.flow-tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.flow-tab').forEach(t => {t.classList.remove('selected');t.setAttribute('aria-selected','false')});
  tab.classList.add('selected'); tab.setAttribute('aria-selected','true');
  const mode = flowModes[tab.dataset.flow];
  document.getElementById('flowKicker').textContent = mode.kicker;
  document.getElementById('flowTitle').innerHTML = mode.title;
  document.getElementById('flowDescription').textContent = mode.description;
  document.getElementById('flowExample').innerHTML = `<span>CONTOH</span> ${mode.example}`;
  document.getElementById('flowSteps').innerHTML = mode.steps.map((step,i) =>
    `${i?'<div class="flow-arrow">→</div>':''}<div class="flow-step ${i===3?'final-step':''}"><span>0${i+1}</span><b>${step[0]}</b><small>${step[1]}</small></div>`
  ).join('');
}));

const questions = [
 {q:'Apa fungsi utama otak dalam sistem saraf?',a:['Memompa darah ke seluruh tubuh','Mengolah informasi dan mengoordinasi tubuh','Menghubungkan tulang satu sama lain','Menghasilkan sel darah merah'],correct:1,why:'Otak merupakan pusat pengolahan informasi dan koordinasi tubuh.'},
 {q:'Bagian sistem saraf yang menjadi jalur penghantar impuls dan pusat refleks tertentu adalah...',a:['Otot','Sendi','Sumsum tulang belakang','Tulang'],correct:2,why:'Sumsum tulang belakang menghantarkan impuls dan menjadi pusat refleks tertentu.'},
 {q:'Apa fungsi utama tulang dalam sistem gerak?',a:['Menopang tubuh dan melindungi organ','Mengolah informasi','Mengirim impuls saraf','Menerima rangsangan dari luar'],correct:0,why:'Tulang menopang tubuh dan melindungi organ.'},
 {q:'Bagian yang menghubungkan tulang dan memungkinkan gerakan tertentu disebut...',a:['Saraf tepi','Otak','Otot','Sendi'],correct:3,why:'Sendi menghubungkan tulang dan memungkinkan gerakan tertentu.'},
 {q:'Pada gerak refleks tertentu, respons cepat dapat diproses oleh...',a:['Kulit','Sumsum tulang belakang','Tulang kaki','Otot lengan'],correct:1,why:'Sumsum tulang belakang dapat memproses respons refleks tertentu dengan cepat.'}
];
let current=0, score=0, answered=false;
const questionText=document.getElementById('questionText'), answers=document.getElementById('answers');
const count=document.getElementById('questionCount'), progress=document.getElementById('progressFill');
const feedback=document.getElementById('quizFeedback'), next=document.getElementById('nextQuestion');
function renderQuestion(){
  answered=false; next.disabled=true; next.innerHTML='LANJUT <span>→</span>';
  const item=questions[current]; count.textContent=`QUESTION 0${current+1} / 05`;
  progress.style.width=`${(current+1)*20}%`; questionText.textContent=item.q;
  feedback.textContent='PILIH JAWABAN YANG PALING TEPAT';
  answers.innerHTML='';
  item.a.forEach((answer,i)=>{
    const button=document.createElement('button'); button.className='answer-option';
    button.innerHTML=`${String.fromCharCode(65+i)} <span>${answer}</span>`;
    button.addEventListener('click',()=>chooseAnswer(i)); answers.appendChild(button);
  });
}
function chooseAnswer(index){
  if(answered)return; answered=true;
  const item=questions[current], options=[...answers.children];
  options.forEach((button,i)=>{button.disabled=true;if(i===item.correct)button.classList.add('correct');if(i===index&&i!==item.correct)button.classList.add('wrong')});
  if(index===item.correct){score++;feedback.textContent='✓ BENAR! '+item.why}
  else feedback.textContent='BELUM TEPAT. '+item.why;
  next.disabled=false; next.innerHTML=current===questions.length-1?'LIHAT HASIL <span>↗</span>':'LANJUT <span>→</span>';
}
next.addEventListener('click',()=>{
  if(!answered)return;
  current++;
  if(current<questions.length)renderQuestion();
  else showResult();
});
function showResult(){
  document.getElementById('quizBox').classList.add('hidden');
  const result=document.getElementById('quizResult'); result.classList.remove('hidden');
  document.getElementById('resultTitle').textContent=score>=4?'Keren banget!':score>=3?'Good job!':'Terus belajar!';
  document.getElementById('resultText').textContent=`Skor kamu ${score} dari 5. ${score===5?'Perfect! Kamu menguasai materi dasar sistem saraf dan gerak.':'Yuk, baca lagi materinya dan coba sekali lagi.'}`;
}
document.getElementById('restartQuiz').addEventListener('click',()=>{
  current=0;score=0;document.getElementById('quizResult').classList.add('hidden');
  document.getElementById('quizBox').classList.remove('hidden');renderQuestion();
});
renderQuestion();
