async function generateQR() {
    const text = document.getElementById('qrText').value;
    const logoInput = document.getElementById('logoInput');
    const canvas = document.getElementById('qrCanvas');

    if(!text) {
        alert('Please enter text or URL');
        return;
    }

    // Create QR code on canvas
    await QRCode.toCanvas(canvas, text, { width: 300, margin: 2 });

    if(logoInput.files.length > 0) {
        const ctx = canvas.getContext('2d');
        const logo = new Image();
        logo.src = URL.createObjectURL(logoInput.files[0]);
        logo.onload = () => {
            const logoSize = canvas.width * 0.2; // logo 20% of QR
            const x = (canvas.width - logoSize) / 2;
            const y = (canvas.height - logoSize) / 2;
            ctx.drawImage(logo, x, y, logoSize, logoSize);
        }
    }
}