// عداد من 10 إلى 0 + مؤثرات احتفال
const amrName = document.getElementById('amrName');
const countdownEl = document.getElementById('countdown');
const confettiEl = document.getElementById('confetti');

amrName.addEventListener('click', () => {
  amrName.style.display = 'none';
  countdownEl.style.display = 'block';
  let count = 10;
  countdownEl.textContent = count;

  const interval = setInterval(() => {
    count--;
    countdownEl.textContent = count;
    if(count <= 0){
      clearInterval(interval);
      countdownEl.style.display = 'none';
      showConfetti();
    }
  }, 1000);
});

function showConfetti(){
  confettiEl.style.display = 'block';
  confettiEl.innerHTML = '🎉✨🎊🎈🥳';
  setTimeout(() => {
    confettiEl.style.display = 'none';
    document.querySelector('.choices').style.display = 'flex';
  }, 1000);
}

// إظهار وإخفاء المحتوى لكل اختيار
function toggleContent(id){
  const contents = document.querySelectorAll('.choice-content');
  contents.forEach(c => {
    if(c.id === id){
      c.style.display = (c.style.display === 'block') ? 'none' : 'block';
    } else {
      c.style.display = 'none';
    }
  });
}

// البداية: الاختيارات مخفية
document.querySelector('.choices').style.display = 'none';