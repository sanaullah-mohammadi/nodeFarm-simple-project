// const hello = "hellow world";

const fs = require('fs');
const http = require('http');
const path = require('path');
const url = require('url');
const slugify = require('slugify');

// without js ext it points to the js file
const replaceTemplate = require('./module/replaceTemplate');
//////////////////////file////////////////////

// syncronous
// const textIn = fs.readFileSync("./txt/input.txt", "utf-8");
// console.log(textIn);

// const textOut = `sanaullah is the best student in our \n class ${textIn} ${Date.now()}`;
// fs.writeFileSync("./txt/output.txt", textOut);
// console.log("file is written successfully");

// asyncconous
// fs.readFile("./txt/start.txt", "utf-8", (err, data1) => {
//   if (err) {
//     return console.log("error occured 😟");
//   }
//   fs.readFile(`./txt/${data1}.txt`, "utf-8", (err, data2) => {
//     console.log(data2);
//     fs.readFile(`./txt/append.txt`, "utf-8", (err, data) => {
//       console.log(data);
//       fs.writeFile("./txt/final.txt", `${data2}\n ${data}`, (err) => {
//         console.log("your file has been written");
//       });
//     });
//   });
// });

// console.log("none blocking");

////////////server/////////////////////

/* const replaceTemplate = (temp, product) => {
  let output = temp.replace(/{%PRODUCTNAME%}/g, product.productName);

  output = output.replace(/{%IMAGE%}/g, product.image);

  output = output.replace(/{%PRICE%}/g, product.price);

  output = output.replace(/{%FROM%}/g, product.from);

  output = output.replace(/{%NUTRIENTS%}/g, product.nutrients);

  output = output.replace(/{%QUANTITY%}/g, product.quantity);

  output = output.replace(/{%DESCRIPTION%}/g, product.description);
  output = output.replace(/{%ID%}/g, product.id);

  output = output.replace(
    /{%NOT_ORGANIC%}/g,
    product.organic ? "" : "not-organic",
  );
  return output;
}; */
const tempOverview = fs.readFileSync(
  `${__dirname}/templates/template-overview.html`,
  'utf-8',
);

const tempCard = fs.readFileSync(
  `${__dirname}/templates/template-card.html`,
  'utf-8',
);

const tempProduct = fs.readFileSync(
  `${__dirname}/templates/template-product.html`,
  'utf-8',
);
const data = fs.readFileSync(`${__dirname}/dev-data/data.json`, 'utf-8');
const dataObj = JSON.parse(data);
// const slug = dataObj.map((el) => slugify(el.productName, { lower: true }));
// console.log(slug);

console.log(
  slugify('Fresh Avocado', {
    lower: true,
  }),
);
const server = http.createServer((req, res) => {
  const { query, pathname } = url.parse(req.url, true);
  // const pathname = req.url;
  if (pathname === '/' || pathname === '/overview') {
    res.writeHead(200, {
      'content-type': 'text/html',
    });
    const cardHtml = dataObj
      .map((el) => replaceTemplate(tempCard, el))
      .join('');
    const output = tempOverview.replace('{%PRODUCT_CARDS%}', cardHtml);
    res.end(output);
  } else if (pathname === '/product') {
    res.writeHead(200, {
      'content-type': 'text/html',
    });
    const product = dataObj[query.id];
    const output = replaceTemplate(tempProduct, product);
    res.end(output);
    // API
  } else if (pathname === '/api') {
    // fs.readFile(`${__dirname}/dev-data/data.json`, "utf-8", (err, data) => {
    //   const productData = JSON.parse(data);
    //   console.log(productData);
    // });
    res.writeHead(200, {
      'content-type': 'application/json',
    });
    res.end(data);
  } else {
    res.writeHead(404, {
      'content-type': 'text/html',
      'my-own-header': 'hellow world',
    });
    res.end(`<h1> page not pound</h1>`);
  }
});
// Friendly error handling when the port/address is already in use
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(
      'Error: Port 8000 is already in use. Free the port or change the port number.',
    );
    process.exit(1);
  }
  console.error(err);
});

// Listen on localhost and log the correct port
server.listen(8000, '127.0.0.1', () => {
  console.log('Listening to requests on port 8000');
});

// const server1 = http.createServer((req, res) => {
//   res.end("hellow world3");
// });

// server1.listen(800, "127.2.2.1", () => {
//   console.log("server listning on 80000");
// });

//
