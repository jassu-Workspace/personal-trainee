const fs = require('fs');

function extractPages(filename) {
  if (!fs.existsSync(filename)) return [];
  const content = fs.readFileSync(filename, 'utf8');
  const docs = content.split('<!DOCTYPE html>');
  const pages = [];
  
  // docs[0] is everything before the first <!DOCTYPE html>
  for (let i = 1; i < docs.length; i++) {
    const docContent = '<!DOCTYPE html>' + docs[i];
    
    // Try to find the title
    let title = `page_${i}`;
    const titleMatch = docContent.match(/<title>(.*?)<\/title>/);
    if (titleMatch && titleMatch[1]) {
      title = titleMatch[1].replace(/[^a-z0-9]/gi, '_').toLowerCase();
    }
    
    pages.push({ title: title + '_' + filename.replace('.txt',''), content: docContent });
  }
  return pages;
}

fs.rmSync('temp_ui', { recursive: true, force: true });
fs.mkdirSync('temp_ui', { recursive: true });

const pages1 = extractPages('ui1.txt');
pages1.forEach(p => fs.writeFileSync(`temp_ui/${p.title}.html`, p.content));

const pages2 = extractPages('ui2.txt');
pages2.forEach(p => fs.writeFileSync(`temp_ui/${p.title}.html`, p.content));

console.log('Pages generated:', pages1.length + pages2.length);
pages1.concat(pages2).forEach(p => console.log(p.title));
