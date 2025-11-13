export default async function handler(req, res) {
    const signature = req.headers['x-hub-signature'];
    // проверка подписи...
    
    await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPO}/dispatches`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GITHUB_TOKEN}`,
      },
      body: JSON.stringify({
        event_type: req.body.webhookEvent,
        client_payload: req.body
      })
    });
    
    res.status(200).json({ success: true });
  }