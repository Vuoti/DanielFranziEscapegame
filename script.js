document.getElementById('playBtn').addEventListener('click', () => {
  const audio = document.getElementById('audio');
  audio.play();
});

const currentHintIndex = {
  r1: 0,
  r2: 0,
  r3: 0
};

function showHint(group, index) {
  currentHintIndex[group] = index;
  document.getElementById(`${group}_${index}`).style.display = 'block';
}

function nextHint(group) {
  const i = ++currentHintIndex[group];
  const hint = document.getElementById(`${group}_${i}`);
  if (hint) hint.style.display = 'block';
}