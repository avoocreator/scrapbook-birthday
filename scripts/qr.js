import QRCode from 'qrcode'
const url = process.argv[2]
if (!url) { console.log('Pakai: npm run qr -- https://link-web-kamu'); process.exit(1) }
await QRCode.toFile('qr-untuk-gina.png', url, { width: 1200, margin: 3, color: { dark: '#27506f', light: '#ffffff' } })
console.log('Tersimpan: qr-untuk-gina.png')
