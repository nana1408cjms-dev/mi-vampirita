document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('overlay-inicio');
    const musica = document.getElementById('musicaFondo');
    const cuerpo = document.body;
    const btnNo = document.getElementById('btn-no');

    if (overlay) {
        overlay.addEventListener('click', () => {
            overlay.style.opacity = '0';
            if (musica) {
                musica.play().catch(e => console.error("Error:", e));
            }
            cuerpo.classList.add('neblina-active'); // Asegúrate que el CSS use este nombre
            setTimeout(() => overlay.remove(), 1000);
        });
    }

    if (btnNo) {
        btnNo.addEventListener('mouseover', () => {
            btnNo.style.position = 'fixed'; 
            const x = Math.random() * (window.innerWidth - btnNo.offsetWidth);
            const y = Math.random() * (window.innerHeight - btnNo.offsetHeight);
            
            // ¡OJO AQUÍ! Usa las tildes invertidas ` `
            btnNo.style.left = `${x}px`;
            btnNo.style.top = `${y}px`;
        });
    }
});