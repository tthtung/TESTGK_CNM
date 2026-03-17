const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient } = require('@aws-sdk/lib-dynamodb');

// Configure AWS SDK v3 for local DynamoDB
const client = new DynamoDBClient({
  region: 'us-east-1',
  credentials: {
    accessKeyId: 'local',
    secretAccessKey: 'local'
  },
  endpoint: process.env.DYNAMODB_ENDPOINT || 'http://localhost:8000'
});

const dynamoDb = DynamoDBDocumentClient.from(client);

module.exports = dynamoDb;

