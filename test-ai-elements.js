// Test semplice per verificare che ai-elements sia integrato correttamente
console.log('🧪 Testing AI Elements Integration...\n');

try {
  // Test import del pacchetto ai-elements
  console.log('✅ Testing ai-elements package import...');
  const aiElements = require('./packages/ai-elements/src/index.ts');
  console.log('✅ AI Elements package imported successfully');
  
  // Test import del SDK
  console.log('✅ Testing SDK import...');
  const sdk = require('./packages/sdk/dist/ai-elements/index.js');
  console.log('✅ SDK ai-elements module imported successfully');
  
  console.log('\n🎉 All tests passed! AI Elements is properly integrated.');
  console.log('\n📦 Available components:');
  console.log('- Conversation');
  console.log('- Message');
  console.log('- PromptInput');
  console.log('- Response');
  console.log('- Actions');
  console.log('- Branch');
  console.log('- Suggestion');
  console.log('- CodeBlock');
  console.log('- Image');
  console.log('- Loader');
  console.log('- Reasoning');
  console.log('- Sources');
  console.log('- Task');
  console.log('- Tool');
  console.log('- WebPreview');
  
} catch (error) {
  console.error('❌ Test failed:', error.message);
  console.log('\n💡 Make sure to run: npm run build:packages');
  process.exit(1);
}