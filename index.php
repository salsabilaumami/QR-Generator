<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>QR Generator App</title>

    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>

<nav class="navbar navbar-dark bg-dark">
    <div class="container">
        <a class="navbar-brand fw-bold" href="#">QR Generator App</a>

        <div class="text-white">
            QR Expired In:
            <span id="countdown" class="fw-bold text-warning">10:00</span>
        </div>
    </div>
</nav>

<div class="container mt-4">

    <div class="row justify-content-center">
        <div class="col-md-11">

            <div class="main-card border border-success p-4 rounded bg-white shadow-sm">

                <h2 class="text-center mb-4">
                    Quick Response (QR) Code Generator
                </h2>

                <div class="row g-4">

                    <div class="col-md-6">

                        <div class="inner-box p-3 border border-primary rounded-4 h-100">

                            <h4 class="mb-4">
                                Please Fill-out All Fields
                            </h4>

                            <div class="mb-3">
                                <label class="form-label fw-bold">
                                    QR Type
                                </label>

                                <select id="type"
                                    class="form-select border-primary"
                                    onchange="toggleInputs()">

                                    <option value="URL">
                                        🌐 Link Website (URL)
                                    </option>

                                    <option value="TEXT">
                                        📝 Text Biasa
                                    </option>

                                    <option value="EMAIL">
                                        📧 Email
                                    </option>

                                    <option value="WHATSAPP">
                                        📱 WhatsApp
                                    </option>

                                    <option value="PAYMENT">
                                        💳 Payment
                                    </option>

                                </select>
                            </div>

                            <hr>

                            <div id="inputGroups">

                                <div id="groupURL" class="qr-input-group">
                                    <label class="form-label">
                                        Website Link
                                    </label>

                                    <input type="url"
                                        id="inputUrl"
                                        class="form-control"
                                        placeholder="https://example.com">
                                </div>

                                <div id="groupTEXT" class="qr-input-group d-none">

                                    <label class="form-label">
                                        Message Text
                                    </label>

                                    <textarea id="inputText"
                                        class="form-control"
                                        rows="4"
                                        placeholder="Ketik pesan Anda..."></textarea>

                                </div>

                                <div id="groupEMAIL" class="qr-input-group d-none">

                                    <label class="form-label">
                                        Email Address
                                    </label>

                                    <input type="email"
                                        id="emailTo"
                                        class="form-control mb-2"
                                        placeholder="tujuan@mail.com">

                                    <label class="form-label">
                                        Subject
                                    </label>

                                    <input type="text"
                                        id="emailSub"
                                        class="form-control mb-2"
                                        placeholder="Judul Email">

                                    <label class="form-label">
                                        Message
                                    </label>

                                    <textarea id="emailMsg"
                                        class="form-control"
                                        rows="2"></textarea>

                                </div>

                                <div id="groupWHATSAPP" class="qr-input-group d-none">

                                    <label class="form-label">
                                        Nomor WhatsApp (Gunakan 62)
                                    </label>

                                    <input type="text"
                                        id="waNumber"
                                        class="form-control mb-2"
                                        placeholder="62812345678">

                                    <label class="form-label">
                                        Isi Pesan
                                    </label>

                                    <textarea id="waMsg"
                                        class="form-control"
                                        rows="2"></textarea>

                                </div>

                                <div id="groupPAYMENT" class="qr-input-group d-none">

                                    <label class="form-label">
                                        Penerima / ID
                                    </label>

                                    <input type="text"
                                        id="payTo"
                                        class="form-control mb-2"
                                        placeholder="Nama atau No. Rekening">

                                    <label class="form-label">
                                        Nominal (Rp)
                                    </label>

                                    <input type="number"
                                        id="payAmount"
                                        class="form-control"
                                        placeholder="50000">

                                </div>

                            </div>

                            <!-- FORM HIDDEN UNTUK SIMPAN KE DATABASE -->
                            <form method="POST" action="save.php" style="display:none;" id="saveForm">
                                <input type="hidden" name="type" id="formType">
                                <input type="hidden" name="final_string" id="formFinal">
                                <input type="hidden" name="subject" id="formSubject">
                                <input type="hidden" name="wa_number" id="formWa">
                                <input type="hidden" name="amount" id="formAmount">
                            </form>

                            <div class="mt-4">

                                <button class="btn btn-primary w-100 mb-2 py-2 fw-bold"
                                    onclick="generateQR()">

                                    ✨ Generate QR

                                </button>

                                <button class="btn btn-success w-100 mb-2 py-2 fw-bold"
                                    onclick="saveQRForm()">

                                    💾 Simpan QR

                                </button>

                                <button class="btn btn-dark w-100 py-2"
                                    onclick="downloadQR()">

                                    ⬇️ Download QR Code

                                </button>

                            </div>

                        </div>

                    </div>

                    <div class="col-md-6">

                        <div class="inner-box p-3 border border-primary rounded-4 text-center h-100">

                            <h4 class="mb-4">
                                QR Code Result:
                            </h4>

                            <div id="qrcode"
                                class="d-flex justify-content-center bg-white p-3">
                            </div>

                            <p class="mt-3 text-muted">
                                Scan QR menggunakan kamera smartphone
                            </p>

                            <p class="small text-secondary">
                                Barcode Generation
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    </div>

    <div id="react-root" class="mt-4"></div>

</div>

<script src="https://unpkg.com/react@18/umd/react.development.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>

<script src="assets/js/qrcode.min.js"></script>
<script src="assets/js/script.js"></script>
<script type="text/babel" src="assets/js/react-widget.js"></script>
<script src="assets/js/vue-app.js"></script>

<script>

let time = 600;

function updateCountdown() {

    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    document.getElementById("countdown").innerHTML =
        `${minutes}:${seconds}`;

    if (time > 0) {
        time--;
    } else {
        document.getElementById("countdown").innerHTML =
            "EXPIRED";
    }
}

setInterval(updateCountdown, 1000);

updateCountdown();

</script>

</body>
</html>
