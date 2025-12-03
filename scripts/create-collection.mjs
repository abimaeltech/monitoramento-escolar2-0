// Script para criar a collection do AWS Rekognition
import { RekognitionClient, CreateCollectionCommand, ListCollectionsCommand } from '@aws-sdk/client-rekognition';

const rekognitionClient = new RekognitionClient({
  region: process.env.AWS_REGION || 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

const COLLECTION_ID = 'escola-alunos-principal';

async function createCollection() {
  try {
    console.log('🔍 Verificando collections existentes...');
    
    const listCommand = new ListCollectionsCommand({});
    const listResult = await rekognitionClient.send(listCommand);
    
    if (listResult.CollectionIds?.includes(COLLECTION_ID)) {
      console.log(`✅ Collection "${COLLECTION_ID}" já existe!`);
      return;
    }

    console.log(`📦 Criando collection "${COLLECTION_ID}"...`);
    
    const createCommand = new CreateCollectionCommand({
      CollectionId: COLLECTION_ID,
    });
    
    const result = await rekognitionClient.send(createCommand);
    
    console.log('✅ Collection criada com sucesso!');
    console.log(`   ARN: ${result.CollectionArn}`);
    console.log(`   Status Code: ${result.StatusCode}`);
    
  } catch (error) {
    console.error('❌ Erro ao criar collection:', error.message);
    
    if (error.name === 'ResourceAlreadyExistsException') {
      console.log('ℹ️  A collection já existe.');
    } else if (error.name === 'InvalidParameterException') {
      console.log('ℹ️  Parâmetros inválidos. Verifique o COLLECTION_ID.');
    } else if (error.name === 'CredentialsError' || error.name === 'UnrecognizedClientException') {
      console.log('ℹ️  Erro de credenciais. Verifique as variáveis de ambiente:');
      console.log('   - AWS_REGION');
      console.log('   - AWS_ACCESS_KEY_ID');
      console.log('   - AWS_SECRET_ACCESS_KEY');
    }
    
    process.exit(1);
  }
}

createCollection();
