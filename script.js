// Stopwatch using performance.now() for accuracy
(function(){
  const display = document.getElementById('display');
  const startBtn = document.getElementById('startBtn');
  const stopBtn = document.getElementById('stopBtn');
  const resetBtn = document.getElementById('resetBtn');
  const lapBtn = document.getElementById('lapBtn');
  const lapsList = document.getElementById('lapsList');
  const themeToggle = document.getElementById('themeToggle');

  let startTime = 0;
  let elapsed = 0; // ms
  let rafId = null;
  let running = false;
  let lastLap = 0;
  let lapCount = 0;

  function format(ms){
    const total = Math.max(0, ms|0);
    const msPart = total % 1000;
    const s = Math.floor(total / 1000) % 60;
    const m = Math.floor(total / 60000) % 60;
    const h = Math.floor(total / 3600000);
    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}.${String(msPart).padStart(3,'0')}`;
  }

  function update(){
    const now = performance.now();
    elapsed = now - startTime;
    display.textContent = format(elapsedTotal());
    rafId = requestAnimationFrame(update);
  }

  function elapsedTotal(){
    // when running: previous offset + current elapsed
    return (running ? (performance.now() - startTime) : 0) + (startOffset || 0);
  }

  // We use startOffset to keep paused time
  let startOffset = 0;

  function start(){
    if(running) return;
    running = true;
    startTime = performance.now();
    rafId = requestAnimationFrame(update);
    startBtn.disabled = true;
    stopBtn.textContent = 'Pause';
    stopBtn.disabled = false;
    resetBtn.disabled = false;
    lapBtn.disabled = false;
  }

  function stop(){
    if(!running) return;
    running = false;
    cancelAnimationFrame(rafId);
    startOffset = elapsedTotal(); // store accumulated
    display.textContent = format(startOffset);
    startBtn.disabled = false;
    stopBtn.textContent = 'Resume';
    stopBtn.disabled = false;
    lapBtn.disabled = true;
  }

  function reset(){
    running = false;
    cancelAnimationFrame(rafId);
    startOffset = 0;
    elapsed = 0;
    lastLap = 0;
    lapCount = 0;
    lapsList.innerHTML = '';
    display.textContent = "00:00:00.000";
    startBtn.disabled = false;
    stopBtn.textContent = 'Pause';
    stopBtn.disabled = true;
    lapBtn.disabled = true;
    resetBtn.disabled = true;
  }

  function lap(){
    // record current time
    const time = running ? elapsedTotal() : startOffset;
    lapCount += 1;
    const lapTime = time - lastLap;
    lastLap = time;
    const li = document.createElement('li');
    li.innerHTML = `<span>Lap ${lapCount}</span><span>${format(lapTime)}</span>`;
    // highest at top
    lapsList.prepend(li);
  }

  // Toggle theme
  function toggleTheme() {
    document.body.classList.toggle('light-theme');
  }

  // attach events
  startBtn.addEventListener('click', start);
  stopBtn.addEventListener('click', stop);
  resetBtn.addEventListener('click', reset);
  lapBtn.addEventListener('click', lap);
  themeToggle.addEventListener('change', toggleTheme);

  // initialize
  reset();
})();