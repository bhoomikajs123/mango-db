// Simple test script to verify API endpoints are working
const axios = require('axios');

async function testAPI() {
  try {
    console.log('Testing API endpoints...');
    
    // Test GET /users (should return empty array initially)
    const usersResponse = await axios.get('http://localhost:3000/users');
    console.log('✅ GET /users:', usersResponse.status, usersResponse.data);
    
    // Test POST /users (create a new user)
    const newUser = {
      name: 'Test User',
      email: 'test@example.com',
      age: 25
    };
    
    const createResponse = await axios.post('http://localhost:3000/users', newUser);
    console.log('✅ POST /users:', createResponse.status, createResponse.data);
    
    // Get the created user ID
    const userId = createResponse.data._id;
    
    // Test GET /users/:id (get specific user)
    const getUserResponse = await axios.get(`http://localhost:3000/users/${userId}`);
    console.log('✅ GET /users/:id:', getUserResponse.status, getUserResponse.data);
    
    // Test PATCH /users/:id (update user)
    const updateResponse = await axios.patch(`http://localhost:3000/users/${userId}`, { age: 26 });
    console.log('✅ PATCH /users/:id:', updateResponse.status, updateResponse.data);
    
    // Test DELETE /users/:id (delete user)
    const deleteResponse = await axios.delete(`http://localhost:3000/users/${userId}`);
    console.log('✅ DELETE /users/:id:', deleteResponse.status, deleteResponse.data);
    
    console.log('\n🎉 All API tests passed!');
  } catch (error) {
    console.error('❌ API test failed:', error.message);
    if (error.response) {
      console.error('Response:', error.response.status, error.response.data);
    }
  }
}

testAPI();