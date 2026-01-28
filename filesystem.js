const fs = require('fs');

// 1. Create a file named "welcome.txt"
fs.writeFile('welcome.txt', 'Hello Node', (err) => {
  if (err) throw err;
  console.log('File "welcome.txt" created successfully!');

  // 2. Read the file (We read welcome.txt here)
  fs.readFile('welcome.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log('Content of file:', data);
  });
});