const { DynamoDBClient, CreateTableCommand, ListTablesCommand } = require('@aws-sdk/client-dynamodb');

const dynamoDb = new DynamoDBClient({
  region: 'us-east-1',
  credentials: {
    accessKeyId: 'local',
    secretAccessKey: 'local'
  },
  endpoint: process.env.DYNAMODB_ENDPOINT || 'http://localhost:8000'
});

// First, list tables to check if Products exists
dynamoDb.send(new ListTablesCommand({})).then((data) => {
  if (data.TableNames && data.TableNames.includes('Products')) {
    console.log('✓ Table "Products" already exists');
  } else {
    createProductsTable();
  }
}).catch((err) => {
  console.error('Error listing tables:', err);
});

function createProductsTable() {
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
      console.log('✓ Table "Products" created successfully');
    })
    .catch((err) => {
      if (err.name === 'ResourceInUseException') {
        console.log('✓ Table "Products" already exists');
      } else {
        console.error('Error creating table:', err);
      }
    });
}

