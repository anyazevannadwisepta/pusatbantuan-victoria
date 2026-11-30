module.exports = async (req, res) => {
  // 1. Atur Header CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'OPTIONS,POST');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  // 2. Tangani Preflight Request
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // 3. Hanya izinkan POST
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  try {
    const { text } = req.body;

    // GANTI DENGAN API KEY ASLI ANDA JIKA SUDAH DIGANTI
    const API_KEY = "sk-api-3en3pv71jxwjro2ytvnxtllklb5hl7llqsm2bqta"; 
    
    // Tembak API VPS Murah
    const response = await fetch("https://my.vpsmurah.co.id/api/svc/v1/wa-api/messages", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        to: "6281918500110", // Nomor WA Admin
        text: text 
      })
    });

    const data = await response.json();
    return res.status(200).json({ success: true, data });

  } catch (error) {
    console.error("Error API:", error);
    return res.status(500).json({ success: false, error: error.message });
  }
};
