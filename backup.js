function actualizarBackup() {
    const ventas = JSON.parse(localStorage.getItem('ventas') || '[]');
    const hoy = new Date().toISOString().split('T')[0];
    const ventasHoy = ventas.filter(v => v.fecha === hoy);

    const backup = {
        fecha: hoy,
        totalVentas: ventasHoy.length,
        montoTotal: ventasHoy.reduce((a, b) => a + (b.total || 0), 0),
        ventas: ventasHoy
    };

    localStorage.setItem('backup_hoy', JSON.stringify(backup));
}

function descargarBackup() {
    const backupStr = localStorage.getItem('backup_hoy');
    if (!backupStr) {
        alert('No hay backup disponible para hoy');
        return;
    }

    const backup = JSON.parse(backupStr);
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_ventas_${backup.fecha}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

function eliminarBackup() {
    localStorage.removeItem('backup_hoy');
}
