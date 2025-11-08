const { mdToPdf } = require('md-to-pdf');
const path = require('path');
const fs = require('fs');

async function generatePDFs() {
  console.log('Starting PDF generation...\n');

  const files = [
    {
      input: 'README.md',
      output: 'README.pdf',
      title: 'Keet Test Automation Framework - Documentation'
    },
    {
      input: 'BUGS_REPORT.md',
      output: 'BUGS_REPORT.pdf',
      title: 'Keet Mobile App - Comprehensive Bug Report'
    },
    {
      input: 'TEST_CASES.md',
      output: 'TEST_CASES.pdf',
      title: 'Keet Mobile App - Comprehensive Test Cases'
    }
  ];

  for (const file of files) {
    try {
      console.log(`Generating ${file.output}...`);
      
      const inputPath = path.join(__dirname, '..', file.input);
      const outputPath = path.join(__dirname, '..', file.output);

      // Check if input file exists
      if (!fs.existsSync(inputPath)) {
        console.error(`Error: ${file.input} not found`);
        continue;
      }

      const pdf = await mdToPdf(
        { path: inputPath },
        {
          dest: outputPath,
          pdf_options: {
            format: 'A4',
            margin: {
              top: '20mm',
              right: '15mm',
              bottom: '20mm',
              left: '15mm'
            },
            printBackground: true,
            displayHeaderFooter: true,
            headerTemplate: `
              <div style="font-size: 9px; width: 100%; text-align: center; color: #666;">
                <span>${file.title}</span>
              </div>
            `,
            footerTemplate: `
              <div style="font-size: 9px; width: 100%; text-align: center; color: #666; padding: 5px;">
                <span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span>
              </div>
            `
          },
          stylesheet: `
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              line-height: 1.6;
              color: #333;
            }
            h1 {
              color: #2c3e50;
              border-bottom: 3px solid #3498db;
              padding-bottom: 10px;
              page-break-before: always;
            }
            h1:first-of-type {
              page-break-before: avoid;
            }
            h2 {
              color: #34495e;
              border-bottom: 2px solid #95a5a6;
              padding-bottom: 5px;
              margin-top: 30px;
            }
            h3 {
              color: #7f8c8d;
              margin-top: 20px;
            }
            code {
              background-color: #f4f4f4;
              padding: 2px 6px;
              border-radius: 3px;
              font-family: 'Courier New', monospace;
              font-size: 0.9em;
            }
            pre {
              background-color: #f4f4f4;
              padding: 15px;
              border-radius: 5px;
              border-left: 4px solid #3498db;
              overflow-x: auto;
            }
            pre code {
              background-color: transparent;
              padding: 0;
            }
            table {
              border-collapse: collapse;
              width: 100%;
              margin: 20px 0;
            }
            th, td {
              border: 1px solid #ddd;
              padding: 12px;
              text-align: left;
            }
            th {
              background-color: #3498db;
              color: white;
              font-weight: bold;
            }
            tr:nth-child(even) {
              background-color: #f9f9f9;
            }
            blockquote {
              border-left: 4px solid #3498db;
              padding-left: 20px;
              margin-left: 0;
              color: #555;
              font-style: italic;
            }
            ul, ol {
              margin-left: 20px;
            }
            li {
              margin: 5px 0;
            }
            strong {
              color: #2c3e50;
            }
            a {
              color: #3498db;
              text-decoration: none;
            }
            a:hover {
              text-decoration: underline;
            }
            hr {
              border: none;
              border-top: 2px solid #ecf0f1;
              margin: 30px 0;
            }
          `
        }
      );

      console.log(`Successfully generated ${file.output}\n`);
    } catch (error) {
      console.error(`Error generating ${file.output}:`, error.message);
    }
  }

  console.log('PDF generation complete!');
  console.log('\nGenerated files:');
  console.log('- README.pdf');
  console.log('- BUGS_REPORT.pdf');
  console.log('- TEST_CASES.pdf');
}

generatePDFs().catch(console.error);

