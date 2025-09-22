#!/usr/bin/env node

import { program } from 'commander';
import figlet from 'figlet';
import lolcatjs from '@darkobits/lolcatjs';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import ora from 'ora';
import chalk from 'chalk';
import path from 'path';

import { generateTypeFromJSON } from '../lib/type-generator.js';
import { fetchJSONFromURL, fetchMultipleURLs } from '../lib/api-client.js';
import { promptSingleURL, promptMultipleURLs } from '../lib/interactive.js';
import { saveToFile, displayTypes } from '../lib/file-utils.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const packageJson = JSON.parse(readFileSync(join(__dirname, '../package.json'), 'utf8'));
const version = packageJson.version;

const versionString = figlet.textSync('LKK-GEN', { font: 'Standard' });
const result = lolcatjs.fromString(`⭐脚手架${version} \n ${versionString}`);
console.log(result);

async function generateTypeFromURL(url, options = {}) {
  const spinner = ora('Fetching data from URL...').start();

  try {
    const jsonData = await fetchJSONFromURL(url);
    spinner.succeed('Data fetched successfully');

    spinner.start('Generating TypeScript types...');
    const tsTypes = await generateTypeFromJSON(
      JSON.stringify(jsonData),
      options.typeName || 'GeneratedType'
    );
    spinner.succeed('TypeScript types generated');

    if (options.output) {
      spinner.start(`Saving to ${options.output}...`);
      const outputPath = await saveToFile(tsTypes, options.output);
      spinner.succeed(chalk.green(`Types saved to ${outputPath}`));
    } else {
      displayTypes(tsTypes);
    }

    return tsTypes;
  } catch (error) {
    spinner.fail(chalk.red(`Error: ${error.message}`));
    throw error;
  }
}

async function interactiveGenerate() {
  try {
    const answers = await promptSingleURL();
    await generateTypeFromURL(answers.url, {
      typeName: answers.typeName,
      output: answers.saveToFile ? answers.output : null
    });
  } catch (error) {
    console.error(chalk.red(`Error: ${error.message}`));
    process.exit(1);
  }
}

async function generateMultipleTypes() {
  try {
    const { urls, outputDir, concurrent } = await promptMultipleURLs();

    console.log(chalk.cyan(`\nProcessing ${urls.length} URLs ${concurrent ? 'concurrently' : 'sequentially'}...`));

    const results = await fetchMultipleURLs(urls, { concurrent });

    let successCount = 0;
    let failureCount = 0;

    for (let i = 0; i < results.length; i++) {
      const result = results[i];
      const urlIndex = i + 1;

      if (concurrent && result.status === 'fulfilled') {
        result.value = result.value || result;
      }

      const data = concurrent ? (result.status === 'fulfilled' ? result.value : null) : result;

      if (!data || !data.success) {
        const error = concurrent ? result.reason?.message || 'Unknown error' : data?.error || 'Unknown error';
        console.log(chalk.red(`✗ ${urlIndex}/${urls.length}: ${data?.url || urls[i]} - ${error}`));
        failureCount++;
        continue;
      }

      try {
        const typeName = `Type${urlIndex}`;
        const outputPath = path.join(outputDir, `type${urlIndex}.d.ts`);

        const tsTypes = await generateTypeFromJSON(
          JSON.stringify(data.data),
          typeName
        );

        await saveToFile(tsTypes, outputPath);
        console.log(chalk.green(`✓ ${urlIndex}/${urls.length}: ${data.url} → ${outputPath}`));
        successCount++;
      } catch (error) {
        console.log(chalk.red(`✗ ${urlIndex}/${urls.length}: ${data.url} - ${error.message}`));
        failureCount++;
      }
    }

    console.log(chalk.cyan(`\n📊 Summary: ${successCount} successful, ${failureCount} failed`));

    if (successCount > 0) {
      console.log(chalk.green('✨ Type generation completed!'));
    }
  } catch (error) {
    console.error(chalk.red(`Error: ${error.message}`));
    process.exit(1);
  }
}

program.version(version, '-v, --version', 'output the version number');

program
  .command('create <project-name>')
  .description('create a new project')
  .option('-t, --template <template>', 'the template to use')
  .option('-f, --force', 'overwrite target directory if it exists')
  .option('-d, --debug', 'output debug information')
  .option('-v, --verbose', 'output verbose information')
  .action((projectName) => {
    console.log(`create a new project ${projectName}`);
  });

program
  .command('gen-type')
  .alias('gt')
  .description('Generate TypeScript types from a URL returning JSON')
  .option('-u, --url <url>', 'URL to fetch JSON data from')
  .option('-o, --output <path>', 'Output file path for generated types')
  .option('-n, --type-name <name>', 'Name for the generated type', 'GeneratedType')
  .option('-i, --interactive', 'Run in interactive mode')
  .action(async (options) => {
    try {
      if (options.interactive || !options.url) {
        await interactiveGenerate();
      } else {
        await generateTypeFromURL(options.url, {
          typeName: options.typeName,
          output: options.output
        });
      }
    } catch (error) {
      console.error(chalk.red(`Error: ${error.message}`));
      process.exit(1);
    }
  });

program
  .command('gen-type-multi')
  .alias('gtm')
  .description('Generate TypeScript types from multiple URLs')
  .action(generateMultipleTypes);

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}