function toggleInputs() {
    const type = document.getElementById('type').value;
    
    document.querySelectorAll('.qr-input-group').forEach(group => {
        group.classList.add('d-none');
    });

    document.getElementById('group' + type).classList.remove('d-none');
}

function generateQR() {
    const type = document.getElementById('type').value;
    let finalContent = "";

    if (type === "URL") {
        finalContent = document.getElementById('inputUrl').value;
    } else if (type === "TEXT") {
        finalContent = document.getElementById('inputText').value;
    } else if (type === "EMAIL") {
        const to = document.getElementById('emailTo').value;
        const sub = document.getElementById('emailSub').value;
        const msg = document.getElementById('emailMsg').value;
        finalContent = `mailto:${to}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(msg)}`;
    } else if (type === "WHATSAPP") {
        const num = document.getElementById('waNumber').value;
        const msg = document.getElementById('waMsg').value;
        finalContent = `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
    } else if (type === "PAYMENT") {
        const payTo = document.getElementById('payTo').value;
        const amt = document.getElementById('payAmount').value;
        finalContent = `PAYMENT_ID:${payTo}|AMOUNT:${amt}`;
    }

    if (!finalContent) {
        alert("Harap isi konten terlebih dahulu!");
        return;
    }

    document.getElementById("qrcode").innerHTML = "";

    new QRCode(document.getElementById("qrcode"), {
        text: finalContent,
        width: 256,
        height: 256,
        colorDark : "#000000",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });

    // Otomatis simpan ke database setelah QR berhasil di-generate
    setTimeout(() => {
        saveQRToDB(type, finalContent);
    }, 500);
}

function saveQRToDB(type, finalContent) {
    // Set nilai ke form hidden
    document.getElementById('formType').value = type;
    document.getElementById('formFinal').value = finalContent;
    document.getElementById('formSubject').value = document.getElementById('emailSub')?.value || '';
    document.getElementById('formWa').value = document.getElementById('waNumber')?.value || '';
    document.getElementById('formAmount').value = document.getElementById('payAmount')?.value || 0;

    // Submit form ke save.php
    document.getElementById('saveForm').submit();
}

function downloadQR() {
    const img = document.querySelector("#qrcode img");
    if (img) {
        const link = document.createElement("a");
        link.href = img.src;
        link.download = "qrcode.png";
        link.click();
    } else {
        alert("Generate QR dulu baru bisa di-download!");
    }
}

function saveQRForm() {
    const type = document.getElementById('type').value;
    let finalContent = "";

    if (type === "URL") {
        finalContent = document.getElementById('inputUrl').value;
    } else if (type === "TEXT") {
        finalContent = document.getElementById('inputText').value;
    } else if (type === "EMAIL") {
        const to = document.getElementById('emailTo').value;
        const sub = document.getElementById('emailSub').value;
        const msg = document.getElementById('emailMsg').value;
        finalContent = `mailto:${to}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(msg)}`;
    } else if (type === "WHATSAPP") {
        const num = document.getElementById('waNumber').value;
        const msg = document.getElementById('waMsg').value;
        finalContent = `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
    } else if (type === "PAYMENT") {
        const payTo = document.getElementById('payTo').value;
        const amt = document.getElementById('payAmount').value;
        finalContent = `PAYMENT_ID:${payTo}|AMOUNT:${amt}`;
    }

    if (!finalContent) {
        alert("⚠️ Harap generate QR terlebih dahulu!");
        return;
    }

    document.getElementById('formType').value = type;
    document.getElementById('formFinal').value = finalContent;
    document.getElementById('formSubject').value = document.getElementById('emailSub')?.value || '';
    document.getElementById('formWa').value = document.getElementById('waNumber')?.value || '';
    document.getElementById('formAmount').value = document.getElementById('payAmount')?.value || 0;

    document.getElementById('saveForm').submit();
}
