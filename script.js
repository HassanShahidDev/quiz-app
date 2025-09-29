const questions = [
  {q:'Capital of Pakistan?', choices:['Lahore','Islamabad','Karachi','Peshawar'], a:1},
  {q:'2 + 2 = ?', choices:['3','4','22','5'], a:1},
  {q:'HTML stands for?', choices:['Hyper Text Markup Language','Home Tool...','Hyperlinks...','None'], a:0},
  {q:'Which is frontend?', choices:['Node','Express','React','Flask'], a:2},
  {q:'CSS is for?', choices:['Data','Style','Logic','Storage'], a:1}
];

let current = 0, score = 0;
const qEl = document.getElementById('q'), choicesEl = document.getElementById('choices'), nextBtn = document.getElementById('next'), scoreEl = document.getElementById('score');

function render(){
  if(current >= questions.length){
    qEl.textContent = 'Quiz Completed';
    choicesEl.innerHTML = '';
    nextBtn.style.display = 'none';
    scoreEl.style.display = 'block';
    scoreEl.textContent = `Score: ${score} / ${questions.length}`;
    return;
  }
  const item = questions[current];
  qEl.textContent = item.q;
  choicesEl.innerHTML = '';
  item.choices.forEach((c,i)=>{
    const div = document.createElement('div');
    div.className = 'choice';
    div.textContent = c;
    div.onclick = ()=> {
      document.querySelectorAll('.choice').forEach(x=>x.classList.remove('active'));
      div.classList.add('active');
      div.dataset.selected = i;
    };
    choicesEl.appendChild(div);
  });
}

nextBtn.onclick = ()=>{
  const selected = document.querySelector('.choice.active');
  if(!selected) return alert('Select an answer');
  const chosen = Number(selected.dataset.selected);
  if(chosen === questions[current].a) score++;
  current++;
  render();
};

render();
