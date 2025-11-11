
const fs = require('fs');


const args = process.argv.slice(2);

if (args.length === 0) {
  console.log("Usage:");
  console.log("1) node exo4.js <text>");
  console.log("2) node exo4.js <filename> <text>");
  process.exit(1);
}

let fileName, text;

if (args.length === 1) {
  
  fileName = 'f.txt';
  text = args[0];
} else {
  
  fileName = args[0];
  text = args.slice(1).join(' '); 
}


fs.writeFile(fileName, text, (err) => {
  if (err) {
    console.error("An error occurred while saving the file:", err);
  } else {
    console.log(`The file '${fileName}' has been saved!`);

    
    if (args.length >= 2) {
      fs.readFile(fileName, 'utf8', (err, data) => {
        if (err) {
          console.error("Error reading the file:", err);
        } else {
          console.log(data);
        }
      });
    }
  }
});

