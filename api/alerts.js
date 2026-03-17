export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  
  const headers = {
    'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15',
    'Referer': 'https://www.oref.org.il/',
    'X-Requested-With': 'XMLHttpRequest',
    'Accept': 'application/json',
  };

  const urls = [
    'https://www.oref.org.il/WarningMessages/alert/alerts.json',
    'https://alerts.oref.org.il/WarningMessages/alert/alerts.json',
  ];

  for (const url of urls) {
    try {
      const response = await fetch(url, { headers });
      if (response.ok) {
        const text = await response.text();
        res.setHeader('Content-Type', 'application/json');
        return res.status(200).send(text || '[]');
      }
    } catch (e) {}
  }

  res.status(200).send('[]');
}
