import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

test.describe('Advanced Playwright: File Upload and Download', () => {
  test(
    'should upload a file using setInputFiles',
    { tag: ['@advanced'] },
    async ({ page }) => {
      const tempDir = path.resolve(__dirname, '../../test-results/temp');
      fs.mkdirSync(tempDir, { recursive: true });
      const sampleFilePath = path.join(tempDir, 'sample-upload.txt');
      fs.writeFileSync(sampleFilePath, 'Playwright file upload test content');

      await page.setContent(`
        <input id="file-upload" type="file" />
        <p id="file-name"></p>
        <script>
          const input = document.getElementById('file-upload');
          input.addEventListener('change', () => {
            document.getElementById('file-name').textContent = input.files[0]?.name || '';
          });
        </script>
      `);

      await page.locator('#file-upload').setInputFiles(sampleFilePath);
      await expect(page.locator('#file-name')).toHaveText('sample-upload.txt');
    }
  );

  test(
    'should handle file download and verify downloaded filename',
    { tag: ['@advanced'] },
    async ({ page }) => {
      await page.setContent(`
        <a id="download-link" href="data:text/plain;charset=utf-8,Sample%20Report%20Data" download="qa-report.txt">
          Download Report
        </a>
      `);

      const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('#download-link').click(),
      ]);

      expect(download.suggestedFilename()).toBe('qa-report.txt');

      const downloadDir = path.resolve(__dirname, '../../test-results/downloads');
      fs.mkdirSync(downloadDir, { recursive: true });
      const savedPath = path.join(downloadDir, download.suggestedFilename());
      await download.saveAs(savedPath);

      expect(fs.existsSync(savedPath)).toBe(true);
    }
  );
});