const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI('AIzaSyCJ9rq74_Fft04HAjPilJo2GDuYNH2YDTE');

async function testModels() {
  const models = [
    'gemini-pro',
    'gemini-1.5-flash',
    'gemini-1.5-pro',
    'text-bison-001',
    'chat-bison-001'
  ];
  
  for (const modelName of models) {
    try {
      console.log(`Testing model: ${modelName}`);
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent('What are symptoms of diabetes?');
      const response = result.response.text();
      console.log(`✅ SUCCESS with ${modelName}:`, response.substring(0, 100));
      break;
    } catch (error) {
      console.log(`❌ FAILED ${modelName}:`, error.message);
    }
  }
}

testModels();