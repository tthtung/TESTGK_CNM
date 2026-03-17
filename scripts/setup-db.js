#!/usr/bin/env node

/**
 * Database Setup Script
 * Khởi tạo bảng Products trong DynamoDB Local
 */

const { DynamoDBClient, CreateTableCommand, ListTablesCommand } = require('@aws-sdk/client-dynamodb');

const dynamoDb = new DynamoDBClient({
  region: 'us-east-1',
  credentials: {
    accessKeyId: 'local',
    secretAccessKey: 'local'
  },
  endpoint: process.env.DYNAMODB_ENDPOINT || 'http://localhost:8000'
});

console.log('🔄 Checking DynamoDB connection...\n');

// Test connection
dynamoDb.send(new ListTablesCommand({}))
  .then((data) => {
    console.log('✓ Connected to DynamoDB Local');
    console.log('✓ Existing tables:', data.TableNames.join(', ') || 'None\n');

    // Create Products table if not exists
    if (!data.TableNames.includes('Products')) {
      createProductsTable();
    } else {
      console.log('✓ Products table already exists');
      process.exit(0);
    }
  })
  .catch((err) => {
    console.error('❌ Cannot connect to DynamoDB');
    console.error('Please make sure Docker is running DynamoDB Local');
    console.error('Run: docker-compose up -d\n');
    process.exit(1);
  });

function createProductsTable() {
  console.log('📋 Creating Products table...\n');

  const params = {
    TableName: 'Products',
    KeySchema: [
      { AttributeName: 'id', KeyType: 'HASH' }
    ],
    AttributeDefinitions: [
      { AttributeName: 'id', AttributeType: 'S' }
    ],
    BillingMode: 'PAY_PER_REQUEST'
  };

  dynamoDb.send(new CreateTableCommand(params))
    .then((data) => {
      console.log('✓ Products table created successfully');
      console.log('\nTable details:');
      console.log('  - Name: Products');
      console.log('  - Primary Key: id (String)');
      console.log('  - Attributes: id, name, price, unit_in_stock, url_image, createdAt, updatedAt');
      console.log('\n✓ Database setup complete!\n');
      process.exit(0);
    })
    .catch((err) => {
      console.error('❌ Error creating table:', err.message);
      process.exit(1);
    });
}

