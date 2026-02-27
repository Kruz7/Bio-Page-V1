document.addEventListener('DOMContentLoaded', function() {
  var playBtn = document.getElementById('playBtn');
  var audio = document.getElementById('myAudio');
  var musicBox = document.getElementById('musicBox');

  function updateIcon() {
    if (musicBox) {
      if (audio.paused) {
        musicBox.classList.remove('playing');
      } else {
        musicBox.classList.add('playing');
      }
    }
  }

  if (playBtn && audio) {
    playBtn.onclick = function(e) {
      e.preventDefault();
      if (audio.paused) {
        audio.play().catch(function() {});
      } else {
        audio.pause();
      }
    };
    audio.addEventListener('play', updateIcon);
    audio.addEventListener('pause', updateIcon);
    updateIcon();
  }
});
