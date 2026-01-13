const http = require('http');

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/routes/search?from=Hua%20Thanon&to=Market',
    method: 'GET'
};

const req = http.request(options, (res) => {
    let data = '';

    console.log(`Status Code: ${res.statusCode}`);

    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        try {
            const json = JSON.parse(data);
            console.log('Response JSON:', JSON.stringify(json, null, 2));
            if (json.success && json.data.length > 0) {
                console.log('TEST PASSED: Routes found.');
            } else {
                console.log('TEST FAILEDOrEmpty: No routes found or error.');
            }
        } catch (e) {
            console.error('TEST FAILED: Invalid JSON', data);
        }
    });
});

req.on('error', (error) => {
    console.error('TEST ERROR:', error);
});

req.end();
