const rippleBg = document.getElementById("rippleBg");

function animateRipple() {
  let scale = 1;
  let opacity = 0.08;
  const maxScale = 6;
  const interval = 16; // ~60fps

  function frame() {
    scale += (maxScale - scale) * 0.02; // 점점 느려지는 증가
    opacity -= 0.0015; // 서서히 사라짐
    rippleBg.style.transform = `translate(-50%, -50%) scale(${scale})`;
    rippleBg.style.opacity = opacity;

    if (scale < maxScale && opacity > 0) {
      requestAnimationFrame(frame);
    } else {
      scale = 1;
      opacity = 0.08;
      requestAnimationFrame(frame);
    }
  }
  frame();
}

animateRipple();
