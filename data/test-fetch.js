const http = require('http');

http.get('http://localhost:5173/src/pages/ServiceFulfillmentPage.tsx', (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => {
    console.log('Status 5173:', res.statusCode);
    console.log('Has pricing-estimator in source:', body.includes('pricing-estimator'));
    console.log('Has FulfillmentPricingCalculator in source:', body.includes('FulfillmentPricingCalculator'));
  });
}).on('error', err => console.error(err));
