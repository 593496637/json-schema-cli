import { promises as fs } from 'fs';
import path from 'path';
import chalk from 'chalk';

export async function saveToFile(content, outputPath) {
  try {
    const fullPath = path.resolve(outputPath);
    const dir = path.dirname(fullPath);

    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(fullPath, content, 'utf8');

    return fullPath;
  } catch (error) {
    throw new Error(`Failed to save file: ${error.message}`);
  }
}

export function displayTypes(types, title = 'Generated TypeScript Types') {
  console.log('\n' + chalk.cyan(title));
  console.log(chalk.gray('─'.repeat(50)));
  console.log(types);
  console.log(chalk.gray('─'.repeat(50)));
}