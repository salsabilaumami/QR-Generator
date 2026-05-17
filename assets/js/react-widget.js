function ReactWidget() {
    const [qrHistory, setQrHistory] = React.useState([]);
    
    React.useEffect(() => {
        window.addToQRHistory = function(type, content) {
            const newQR = {
                id: Date.now(),
                type: type,
                content: content,
                timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
            };

            setQrHistory(prevHistory => [newQR, ...prevHistory]);
        };
    }, []); 

    return (
        <div className="card border-info mt-4 shadow-sm bg-white rounded-3">
            <div className="card-header bg-info text-dark fw-bold py-2">
                📊 QR Code History (React Widget)
            </div>
            <div className="card-body p-3">
                <p className="text-muted small mb-2">Total Generated: <span className="badge bg-primary">{qrHistory.length}</span></p>

                {qrHistory.length > 0 ? (
                    <div style={{ maxHeight: '250px', overflowY: 'auto' }}>
                        <table className="table table-sm table-hover align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th style={{ width: '25%' }}>Type</th>
                                    <th style={{ width: '55%' }}>Content</th>
                                    <th style={{ width: '20%' }}>Time</th>
                                </tr>
                            </thead>
                            <tbody>
                                {qrHistory.map((qr) => (
                                    <tr key={qr.id}>
                                        <td>
                                            <span className="badge bg-secondary">{qr.type}</span>
                                        </td>
                                        <td style={{ fontSize: '12px', wordBreak: 'break-all' }}>
                                            <code>{qr.content.length > 40 ? qr.content.substring(0, 40) + '...' : qr.content}</code>
                                        </td>
                                        <td style={{ fontSize: '11px' }} className="text-muted">{qr.timestamp}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="text-muted text-center py-3 mb-0">Belum ada QR Code yang di-generate</p>
                )}

                {qrHistory.length > 0 && (
                    <button 
                        className="btn btn-sm btn-outline-danger mt-2"
                        onClick={() => setQrHistory([])}
                    >
                        🗑️ Hapus History
                    </button>
                )}
            </div>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('react-root'));
root.render(<ReactWidget />);
