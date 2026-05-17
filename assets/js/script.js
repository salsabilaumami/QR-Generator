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

    if (window.addToQRHistory) {
        window.addToQRHistory(type, finalContent);
    }

    setTimeout(() => {
        saveQRToDB(type, finalContent);
    }, 500);
}

function saveQRToDB(type, finalContent) {
    const formData = new FormData();
    formData.append('type', type);
    formData.append('final_string', finalContent);
    formData.append('subject', document.getElementById('emailSub')?.value || '');
    formData.append('wa_number', document.getElementById('waNumber')?.value || '');
    formData.append('amount', document.getElementById('payAmount')?.value || 0);

    fetch('save.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.text())
    .then(data => {
        console.log('Data berhasil disimpan ke DB:', data);
    })
    .catch(error => {
        console.error('Gagal menyimpan ke DB:', error);
    });
}
