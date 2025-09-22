import { quicktype, InputData, jsonInputForTargetLanguage } from 'quicktype-core';

export async function generateTypeFromJSON(jsonString, typeName = 'GeneratedType') {
  const jsonInput = jsonInputForTargetLanguage('typescript');

  await jsonInput.addSource({
    name: typeName,
    samples: [jsonString]
  });

  const inputData = new InputData();
  inputData.addInput(jsonInput);

  const result = await quicktype({
    inputData,
    lang: 'typescript',
    rendererOptions: {
      'just-types': true,
      'prefer-unions': true
    }
  });

  return result.lines.join('\n');
}