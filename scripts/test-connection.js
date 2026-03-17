#!/usr/bin/env node

/**
 * Connection Tester
 * Kiểm tra kết nối DynamoDB Local
 */

const { DynamoDBClient, ListTablesCommand } = require('@aws-sdk/client-dynamodb');

console.log('\n🔍 Testing DynamoDB Connection...\n');

const dynamoDb = new DynamoDBClient({
  region: 'us-east-1',
  credentials: {
    accessKeyId: 'local',
    secretAccessKey: 'local'
  },
  endpoint: process.env.DYNAMODB_ENDPOINT || 'http://localhost:8000'
});

// Test connection
dynamoDb.send(new ListTablesCommand({}))
  .then((data) => {
    console.log('✅ Successfully connected to DynamoDB');
    console.log('');
    console.log('Connection details:');
    console.log('  • Endpoint: http://localhost:8000');
    console.log('  • Region: us-east-1');
    console.log('  • Status: Connected ✓');
    console.log('');

    console.log('Existing tables:');
    if (data.TableNames && data.TableNames.length > 0) {
      data.TableNames.forEach(table => {
        console.log('  • ' + table);
      });
    } else {
      console.log('  • No tables found');
    }

    console.log('');
    console.log('✓ Connection test passed!');
    process.exit(0);
  })
  .catch((err) => {
    console.log('❌ Cannot connect to DynamoDB Local');
    console.log('');
    console.log('Troubleshooting steps:');
    console.log('1. Make sure Docker is installed and running:');
    console.log('   docker -v');
    console.log('');
    console.log('2. Start DynamoDB Local:');
    console.log('   docker-compose up -d');
    console.log('');
    console.log('3. Verify DynamoDB is running:');
    console.log('   docker ps | grep dynamodb');
    console.log('');
    console.log('4. Check DynamoDB logs:');
    console.log('   docker logs dynamodb-local');
    console.log('');
    console.log('Error details:', err.message);
    process.exit(1);
  });

