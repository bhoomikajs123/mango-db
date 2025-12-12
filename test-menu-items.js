// Test script specifically for menu item creation
const axios = require('axios');

async function testMenuItems() {
  try {
    console.log('Testing Menu Item Creation...');
    
    // Test POST /menu (create a new menu item)
    const newMenuItem = {
      name: 'Cheeseburger',
      price: 8.99,
      category: 'main',
      availability: true,
      description: 'Delicious cheeseburger with fresh ingredients'
    };
    
    console.log('Creating menu item:', newMenuItem);
    
    const createResponse = await axios.post('http://localhost:3000/menu', newMenuItem);
    console.log('✅ POST /menu:', createResponse.status, createResponse.data);
    
    // Get the created menu item ID
    const menuItemId = createResponse.data._id;
    console.log('Created menu item ID:', menuItemId);
    
    // Test GET /menu (get all menu items)
    const getAllResponse = await axios.get('http://localhost:3000/menu');
    console.log('✅ GET /menu:', getAllResponse.status, `Found ${getAllResponse.data.length} items`);
    
    // Test GET /menu/:id (get specific menu item)
    const getOneResponse = await axios.get(`http://localhost:3000/menu/${menuItemId}`);
    console.log('✅ GET /menu/:id:', getOneResponse.status, getOneResponse.data);
    
    // Test PATCH /menu/:id (update menu item)
    const updateResponse = await axios.patch(`http://localhost:3000/menu/${menuItemId}`, { 
      price: 9.99,
      description: 'Updated delicious cheeseburger'
    });
    console.log('✅ PATCH /menu/:id:', updateResponse.status, updateResponse.data);
    
    // Test DELETE /menu/:id (delete menu item)
    const deleteResponse = await axios.delete(`http://localhost:3000/menu/${menuItemId}`);
    console.log('✅ DELETE /menu/:id:', deleteResponse.status, deleteResponse.data);
    
    console.log('\n🎉 All Menu Item tests passed!');
  } catch (error) {
    console.error('❌ Menu Item test failed:', error.message);
    if (error.response) {
      console.error('Response:', error.response.status, error.response.data);
    }
  }
}

testMenuItems();