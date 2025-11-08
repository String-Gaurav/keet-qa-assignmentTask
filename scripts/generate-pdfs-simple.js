const { mdToPdf } = require('md-to-pdf');
const path = require('path');
const fs = require('fs');

async function generatePDFs() {
  console.log('Starting PDF generation...\n');

  const files = [
    {
      input: 'README.md',
      output: 'README.pdf',
      title: 'Keet Test Automation Framework'
    },
    {
      input: 'BUGS_REPORT.md',
      output: 'BUGS_REPORT.pdf',
      title: 'Keet Bug Report'
    },
    {
      input: 'TEST_CASES.md',
      output: 'TEST_CASES.pdf',
      title: 'Keet Test Cases'
    }
  ];

  for (const file of files) {
    try {
      console.log(`Generating ${file.output}...`);
      
      const inputPath = path.join(__dirname, '..', file.input);
      const outputPath = path.join(__dirname, '..', file.output);

      if (!fs.existsSync(inputPath)) {
        console.error(`Error: ${file.input} not found`);
        continue;
      }

      await mdToPdf(
        { path: inputPath },
        {
          dest: outputPath,
          pdf_options: {
            format: 'A4',
            margin: '20mm',
            printBackground: true
          }
        }
      );

      console.log(`✓ Successfully generated ${file.output}\n`);
    } catch (error) {
      console.error(`✗ Error generating ${file.output}:`, error.message);
    }
  }

  console.log('\n==============================================');
  console.log('PDF Generation Complete!');
  console.log('==============================================\n');
  console.log('Generated PDFs:');
  console.log('  1. README.pdf');
  console.log('  2. BUGS_REPORT.pdf');
  console.log('  3. TEST_CASES.pdf');
  console.log('\nThese files are ready for submission.\n');
}

generatePDFs().catch(console.error);

