document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-qr-btn');
    const qrContainer = document.getElementById('qrcode');
    let qrCodeGenerated = false;

    // URL to encode in the QR code (this could be the actual hosted URL of the card)
    const cardUrl = window.location.href;

    generateBtn.addEventListener('click', () => {
        if (!qrCodeGenerated) {
            // Generate QR Code
            new QRCode(qrContainer, {
                text: cardUrl,
                width: 128,
                height: 128,
                colorDark : "#0f172a",
                colorLight : "#ffffff",
                correctLevel : QRCode.CorrectLevel.H
            });
            qrCodeGenerated = true;
            generateBtn.textContent = "Hide QR Code";
            qrContainer.classList.add('active');
        } else {
            // Toggle visibility
            const isActive = qrContainer.classList.contains('active');
            if (isActive) {
                qrContainer.classList.remove('active');
                generateBtn.textContent = "Show QR Code";
            } else {
                qrContainer.classList.add('active');
                generateBtn.textContent = "Hide QR Code";
            }
        }
    });

    // Optional: Add a subtle 3D tilt effect to the card on mousemove for desktop
    const card = document.querySelector('.card');
    const container = document.querySelector('.card-container');

    container.addEventListener('mousemove', (e) => {
        // Only apply on larger screens where hover makes sense
        if (window.innerWidth > 768) {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            card.style.transform = `translateY(-5px) rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        }
    });

    container.addEventListener('mouseenter', () => {
        card.style.transition = 'none';
    });

    container.addEventListener('mouseleave', () => {
        card.style.transition = 'transform 0.5s ease';
        card.style.transform = `translateY(0) rotateY(0deg) rotateX(0deg)`;
    });
});
