const request = require('supertest');
const app = require('./dist/app').default;

async function test() {
  try {
    const response = await request(app)
      .post('/api/ai/parse-order')
      .send({
        text: 'I need 2kg atta and 1 liter milk',
        shopId: 'test-shop',
        locale: 'en',
      });
    console.log('Status:', response.status);
    console.log('Body:', JSON.stringify(response.body, null, 2));
  } catch (error) {
    console.error('Error:', error);
  }
}

test();
