export default async function handler(req, res) {
    // Hanya izinkan metode POST
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    // Ambil action (create/delete) dan nama karakter dari web
    const { action, name } = req.body;

    // Ambil kunci rahasia dari Environment Variables Vercel
    const PTERO_URL = process.env.PTERO_URL; https://domayer.notmemc.my.id
    const SERVER_ID = process.env.SERVER_ID; 44b3bc0b
    const API_KEY = process.env.PTERO_API_KEY; ptlc_RupOn6gyuxZjcEkgkFEjgDiCOTvXWs6Kg5EOWQ42VTN

    // Cek apakah konfigurasi sudah lengkap
    if (!PTERO_URL || !SERVER_ID || !API_KEY) {
        return res.status(500).json({ error: 'Konfigurasi Vercel (Env Vars) belum lengkap.' });
    }

    try {
        // JIKA WEB MINTA BUAT FILE BARU (SAAT DAFTAR)
        if (action === 'create') {
            // Endpoint API Pterodactyl untuk menulis file
            const endpoint = `${PTERO_URL}/api/client/servers/${SERVER_ID}/files/write?file=/scriptfiles/whitelist/${name}.txt`;
            
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${API_KEY}`,
                    'Content-Type': 'text/plain',
                    'Accept': 'application/json'
                },
                body: 'Whitelisted via Web AIR INDO' // Isi teks di dalam file .txt
            });

            if (response.ok) {
                return res.status(200).json({ success: true, message: 'File berhasil dibuat' });
            }
            
            const errorData = await response.json();
            throw new Error(errorData.errors ? errorData.errors[0].detail : 'Gagal membuat file. Pastikan folder /scriptfiles/whitelist/ ada.');
        }

        // JIKA ADMIN MINTA HAPUS FILE
        if (action === 'delete') {
            // Endpoint API Pterodactyl untuk menghapus file
            const endpoint = `${PTERO_URL}/api/client/servers/${SERVER_ID}/files/delete`;
            
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${API_KEY}`,
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    root: "/scriptfiles/whitelist",
                    files: [`${name}.txt`]
                })
            });

            if (response.ok) {
                return res.status(200).json({ success: true, message: 'File berhasil dihapus' });
            }
            
            throw new Error('Gagal menghapus file di Pterodactyl');
        }

        // Jika action tidak dikenal
        return res.status(400).json({ error: 'Action tidak valid' });

    } catch (error) {
        console.error('API Error:', error.message);
        return res.status(500).json({ error: error.message });
    }
        }
