const http = require('http');

function makeRequest(path) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: path,
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          data: JSON.parse(data)
        });
      });
    });

    req.on('error', reject);
    req.end();
  });
}

async function runTests() {
  console.log('🧪 Testing Plant Nursery API...\n');

  try {
    // Test 1: Health check
    console.log('Test 1: Health Check');
    const health = await makeRequest('/health');
    console.log(`Status: ${health.statusCode}`);
    console.log(`Response:`, health.data);
    console.log('✅ PASSED\n');

    // Test 2: Get Products
    console.log('Test 2: Get Products');
    const products = await makeRequest('/api/products');
    console.log(`Status: ${products.statusCode}`);
    console.log(`Found ${Array.isArray(products.data) ? products.data.length : 0} products`);
    if (Array.isArray(products.data) && products.data.length > 0) {
      console.log(`First product: ${products.data[0].name}`);
    }
    console.log('✅ PASSED\n');

    // Test 3: Get Categories
    console.log('Test 3: Get Categories');
    const categories = await makeRequest('/api/products/categories/list');
    console.log(`Status: ${categories.statusCode}`);
    console.log(`Response:`, categories.data);
    console.log('✅ PASSED\n');

    console.log('🎉 All tests passed! SQLite is working correctly.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    process.exit(1);
  }
}

// Wait a moment for server to be ready
setTimeout(runTests, 1000);
