import fs from 'fs';
import path from 'path';

function findUrls(fileContent: string, filePath: string) {
  const lines = fileContent.split('\n');
  const results: { url: string, context: string, file: string }[] = [];
  
  const regex = /https:\/\/[^"'\s)]+\.(jpg|jpeg|png|webp|gif|mp4)/g;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const matches = line.match(regex);
    if (matches) {
      for (const url of matches) {
        // Find variable name or key
        let context = line.trim();
        // If it's too long, truncate it
        if (context.length > 50) {
           let m = line.match(/(const|let|var)\s+(\w+)\s*=/);
           if (m) {
             context = m[2];
           } else {
             m = line.match(/(\w+)\s*:/);
             if (m) {
               context = m[1];
               // Maybe check previous lines for context if needed
               if (context === 'url' || context === 'src' || context === 'image') {
                   // try to get context from previous lines
                   for (let j = i - 1; j >= 0; j--) {
                       if (lines[j].includes('title:') || lines[j].includes('name:')) {
                           const titleMatch = lines[j].match(/(title|name)\s*:\s*["']([^"']+)["']/);
                           if (titleMatch) {
                               context = titleMatch[2];
                               break;
                           }
                       }
                   }
               }
             }
           }
        }
        
        results.push({ url, context: context, file: path.basename(filePath) });
      }
    }
  }
  return results;
}

function scanDir(dir: string, allResults: any[]) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    if (file === 'node_modules' || file === 'dist' || file === '.git' || file === 'backup') continue;
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      scanDir(fullPath, allResults);
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      const content = fs.readFileSync(fullPath, 'utf-8');
      const results = findUrls(content, fullPath);
      results.forEach(r => allResults.push(r));
    }
  }
}

const allResults: any[] = [];
scanDir('.', allResults);

const result = allResults
  .filter(r => !r.url.includes('github.io') && !r.url.includes('localhost') && !r.url.includes('transparenttextures.com'));

// remove duplicates by url
const uniqueResults = [];
const seen = new Set();
for (const r of result) {
    if (!seen.has(r.url)) {
        seen.add(r.url);
        uniqueResults.push(r);
    }
}

const markdownTable = [
  "| 檔案 | 變數名稱/上下文 | 圖片/影片連結 |",
  "|---|---|---|",
  ...uniqueResults.map(r => `| ${r.file} | \`${r.context.replace(/\|/g, '\\|')}\` | ${r.url} |`)
].join('\n');

console.log(markdownTable);
