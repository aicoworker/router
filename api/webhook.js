export default async function handler(req, res) {
    console.log('Headers:', req.headers);
    console.log('Body:', req.body);
    
    const signature = req.headers['x-hub-signature-256'];
    // проверка подписи...
    
    const eventType = req.body.webhookEvent || 'unknown_event';
    console.log('Event type to GitHub:', eventType);
    console.log('Full payload sending to GitHub:', {
      event_type: eventType,
      client_payload: req.body
    });
    
    const response = await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPO}/dispatches`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GITHUB_TOKEN}`,
        'Accept': 'application/vnd.github.v3+json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        event_type: eventType.replace(':', '_'), // GitHub не любит : в типах
        client_payload: req.body
      })
    });
    
    console.log('GitHub response status:', response.status);
    
    if (response.status !== 204) {
      console.error('GitHub API error:', response.status, await response.text());
      return res.status(500).json({ error: 'GitHub API failed' });
    }
    
    console.log('Success for event:', eventType);
    res.status(200).json({ success: true, event: eventType });
  }