// Chapter buttons below each video: jump to the chapter and highlight the current one.
document.querySelectorAll('.chap').forEach(list => {
  const video = document.getElementById(list.dataset.video);
  const buttons = [...list.querySelectorAll('button')];
  buttons.forEach(b => b.addEventListener('click', () => { video.currentTime = Number(b.dataset.t); video.play(); }));
  const update = () => {
    const now = buttons.findLastIndex(b => Number(b.dataset.t) <= video.currentTime + 0.05);
    buttons.forEach((b, i) => b.classList.toggle('on', i === now));
  };
  video.addEventListener('timeupdate', update);
  video.addEventListener('seeked', update);
});
