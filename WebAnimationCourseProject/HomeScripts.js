const introOverlay = document.getElementById('introOverlay');
const introLogo = document.getElementById('introLogo');

document.body.style.overflow = 'hidden';

const finishIntro = () => {
  introOverlay.remove();
  document.body.style.overflow = '';
};

const logoAnim = introLogo.animate(
  [
    { 
        transform: 'scale(0.1) rotate(0deg)', 
        opacity: 0, filter: 'blur(0px)', 
        offset: 0 
    },
    { 
        transform: 'scale(1) rotate(720deg)', 
        opacity: 1, filter: 'blur(0px)', 
        offset: 0.75 
    },
    { 
        transform: 'scale(4) rotate(900deg)', 
        opacity: 0, filter: 'blur(12px)', 
        offset: 1 
    }
  ],
  {
    duration: 3000,
    easing: 'ease-in-out',
    fill: 'forwards'
  }
);

const bgAnim = introOverlay.animate(
    [
        { 
            opacity: 1, 
            offset: 0 
        },
        { 
            opacity: 1, 
            offset: 0.75 
        },
        { 
            opacity: 0, 
            offset: 1 
        }
    ],
    { 
        duration: 3000, 
        fill: 'forwards' 
    }
);

logoAnim.finished.then(finishIntro);


setTimeout(() => document.body.classList.add('introDone'), 2400);
logoAnim.finished.then(finishIntro);