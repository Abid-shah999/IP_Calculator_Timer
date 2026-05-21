
function appendValue(val) {
  document.getElementById('display').value += val;
}

function clearDisplay() {
  document.getElementById('display').value = '';
}

function calculate() {
  try {
    document.getElementById('display').value =
      eval(document.getElementById('display').value);
  } catch {
    document.getElementById('display').value = 'Error';
  }
}


let timer;
let seconds = 0;

function startTimer() {
  if (!timer) {
    timer = setInterval(() => {
      seconds++;
      document.getElementById('time').textContent = formatTime(seconds);
    }, 1000);
  }
}

function stopTimer() {
  clearInterval(timer);
  timer = null;
}

function resetTimer() {
  clearInterval(timer);
  timer = null;
  seconds = 0;
  document.getElementById('time').textContent = "00:00:00";
}

function formatTime(sec) {
  let hrs = Math.floor(sec / 3600);
  let mins = Math.floor((sec % 3600) / 60);
  let secs = sec % 60;
  return `${String(hrs).padStart(2,'0')}:${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
}
