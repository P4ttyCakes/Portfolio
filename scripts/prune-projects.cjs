#!/usr/bin/env node
/* Remove unused legacy project components to trim bundle size */
const fs = require('fs');
const path = require('path');

const files = [
  'src/components/ProjectTable.js',
  'src/components/DraggableProjectCard.js',
  'src/components/LazyProjectSection.js',
  'src/components/LazyProjectsLite.js',
  'src/components/ProjectCards.js',
  'src/components/ProjectCard.js',
];

for (const rel of files) {
  const p = path.join(process.cwd(), rel);
  if (fs.existsSync(p)) {
    fs.unlinkSync(p);
    console.log('Removed', rel);
  }
}





