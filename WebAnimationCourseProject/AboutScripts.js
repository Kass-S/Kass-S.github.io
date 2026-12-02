
const imgRotate = document.getElementById('aboutRotateLogo');
let animateRotate;

const hoverArea = imgRotate.parentElement; 

const currentTransform = () => {
  const t = getComputedStyle(imgRotate).transform;
  return t === 'none' ? 'rotate(0deg)' : t;
};

hoverArea.addEventListener('mouseenter', () => {
  const from = currentTransform();
  animateRotate?.cancel();

  animateRotate = imgRotate.animate(
    [
      { transform: from },
      { transform: 'rotate(720deg) translateX(40%)' }
    ],
    {
      duration: 5000,
      easing: 'ease-in-out',
      iterations: Infinity,
      direction: 'alternate'
    }
  );
});

hoverArea.addEventListener('mouseleave', () => {
  if (!animateRotate) return;

  const from = currentTransform();
  animateRotate.cancel();

  animateRotate = imgRotate.animate(
    [
      { transform: from },
      { transform: 'none' }
    ],
    {
      duration: 600,
      easing: 'ease-out'
    }
  );
});