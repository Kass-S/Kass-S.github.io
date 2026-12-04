(function () {
    const canvas = document.getElementById('spinCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const toggleBtn = document.getElementById('toggleAnimation');

    const SPIN_SECONDS = 12;   // one full rotation
    const GLOW_SECONDS = 2;    // one glow pulse
    const LOGO_WIDTH = 200;

    const img = new Image();
    let imgReady = false;
    img.onload = () => { imgReady = true; draw(); };
    img.src = 'logoMid.png';

    let time = 0;
    let last = null;
    let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function draw() {
        const angle = (time / SPIN_SECONDS) * Math.PI * 2;
        const pulse = (Math.sin((time / GLOW_SECONDS) * Math.PI * 2) + 1) / 2; // 0 to 1

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (imgReady) {
            const h = LOGO_WIDTH * (img.naturalHeight / img.naturalWidth);
            ctx.save();
            ctx.translate(canvas.width / 2, 140);
            ctx.rotate(angle);
            ctx.shadowColor = 'rgba(255, 51, 51, ' + (0.4 + 0.6 * pulse).toFixed(2) + ')';
            ctx.shadowBlur = 6 + 24 * pulse;
            ctx.drawImage(img, -LOGO_WIDTH / 2, -h / 2, LOGO_WIDTH, h);
            ctx.restore();
        }

        ctx.save();
        ctx.font = '600 18px Jura, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(255, 80, 80, ' + (0.4 + 0.6 * pulse).toFixed(2) + ')';
        ctx.shadowColor = 'rgba(255, 51, 51, 0.8)';
        ctx.shadowBlur = 10 * pulse;
        ctx.fillText('UMBRELLA CORPORATION', canvas.width / 2, 290);
        ctx.restore();
    }

    function loop(now) {
        if (last === null) last = now;
        const dt = Math.min(now - last, 100) / 1000
        last = now;

        if (!paused) time += dt;
        draw();
        requestAnimationFrame(loop);
    }

    toggleBtn.addEventListener('click', () => {
        paused = !paused;
        toggleBtn.textContent = paused ? 'Play animation' : 'Pause animation';
    });

    toggleBtn.textContent = paused ? 'Play animation' : 'Pause animation';
    requestAnimationFrame(loop);
})();