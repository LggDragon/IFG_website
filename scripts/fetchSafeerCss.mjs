import https from 'https';

function get(url) {
  return new Promise((resolve, reject) => {
    https.get(url, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function run() {
  const html = await get('https://safeers.webflow.io/');
  console.log('=== SAFEER HTML HEAD ===');
  console.log(html.slice(0, 2500));
  const cssMatches = html.match(/https:\/\/[^"']+\.css/g) || [];
  for (const cssUrl of cssMatches) {
    const css = await get(cssUrl);
    console.log('\n=== SAFEER CSS FONT RULES ===');
    console.log('font-smoothing:', css.match(/[a-z-]*font-smoothing[^;\}]+/g));
    console.log('text-rendering:', css.match(/text-rendering[^;\}]+/g));
    const fontFaces = css.match(/@font-face\s*\{[^}]+\}/g) || [];
    fontFaces.forEach(f => {
      if (!f.includes('webflow-icons')) console.log('font-face:', f);
    });
  }
}

run().catch(console.error);
