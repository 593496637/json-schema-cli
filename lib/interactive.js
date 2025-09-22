import inquirer from 'inquirer';

export async function promptSingleURL() {
  return await inquirer.prompt([
    {
      type: 'input',
      name: 'url',
      message: 'Enter the URL to fetch JSON data from:',
      validate: (input) => {
        try {
          new URL(input);
          return true;
        } catch {
          return 'Please enter a valid URL';
        }
      }
    },
    {
      type: 'input',
      name: 'typeName',
      message: 'Enter the type name (default: GeneratedType):',
      default: 'GeneratedType'
    },
    {
      type: 'confirm',
      name: 'saveToFile',
      message: 'Do you want to save the types to a file?',
      default: true
    },
    {
      type: 'input',
      name: 'output',
      message: 'Enter the output file path:',
      default: './types.d.ts',
      when: (answers) => answers.saveToFile
    }
  ]);
}

export async function promptMultipleURLs() {
  const { urls } = await inquirer.prompt([
    {
      type: 'input',
      name: 'urls',
      message: 'Enter URLs separated by comma:',
      validate: (input) => {
        const urlList = input.split(',').map(u => u.trim());
        for (const url of urlList) {
          try {
            new URL(url);
          } catch {
            return `Invalid URL: ${url}`;
          }
        }
        return true;
      }
    }
  ]);

  const { outputDir, concurrent } = await inquirer.prompt([
    {
      type: 'input',
      name: 'outputDir',
      message: 'Enter output directory:',
      default: './types'
    },
    {
      type: 'confirm',
      name: 'concurrent',
      message: 'Process URLs concurrently (faster but may hit rate limits)?',
      default: true
    }
  ]);

  return {
    urls: urls.split(',').map(u => u.trim()),
    outputDir,
    concurrent
  };
}