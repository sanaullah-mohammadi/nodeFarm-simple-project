// const hello = "hellow world";

const fs = require("fs");
const http = require("http");
const path = require("path");
const url = require("url");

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

const replaceTemplate = (temp, product) => {
  let output = temp.replace(/{%PRODUCTNAME%}/g, product.productName);

  output = output.replace(/{%IMAGE%}/g, product.image);

  output = output.replace(/{%PRICE%}/g, product.price);

  output = output.replace(/{%FROM%}/g, product.from);

  output = output.replace(/{%NUTRIENTS%}/g, product.nutrients);

  output = output.replace(/{%QUANTITY%}/g, product.quantity);

  output = output.replace(/{%DESCRIPTION%}/g, product.discription);
  output = output.replace(/{%ID%}/g, product.id);

  output = output.replace(
    /{%NOT_ORGANIC%}/g,
    product.organic ? "" : "not-organic",
  );
  return output;
};
const tempOverview = fs.readFileSync(
  `${__dirname}/templates/template-overview.html`,
  "utf-8",
);

const tempCard = fs.readFileSync(
  `${__dirname}/templates/template-card.html`,
  "utf-8",
);

const tempProduct = fs.readFileSync(
  `${__dirname}/templates/template-product.html`,
  "utf-8",
);
const data = fs.readFileSync(`${__dirname}/dev-data/data.json`, "utf-8");
const dataObj = JSON.parse(data);

const server = http.createServer((req, res) => {
  const pathName = req.url;
  if (pathName === "/" || pathName === "/overview") {
    res.writeHead(200, { "content-type": "text/html" });
    const cardHtml = dataObj
      .map((el) => replaceTemplate(tempCard, el))
      .join("");
    const output = tempOverview.replace("{%PRODUCT_CARDS%}", cardHtml);
    res.end(output);
  } else if (pathName === "/product") {
    res.end("this is the product");
    // API
  } else if (pathName === "/api") {
    // fs.readFile(`${__dirname}/dev-data/data.json`, "utf-8", (err, data) => {
    //   const productData = JSON.parse(data);
    //   console.log(productData);
    // });
    res.writeHead(200, { "content-type": "application/json" });
    res.end(data);
  } else {
    res.writeHead(404, {
      "content-type": "text/html",
      "my-own-header": "hellow world",
    });
    res.end(`<h1> page not pound</h1>`);
  }
});
server.listen(8000, "127.0.0.2", () => {
  console.log("Listening to requests on port 8009");
});

// const server1 = http.createServer((req, res) => {
//   res.end("hellow world3");
// });

// server1.listen(800, "127.2.2.1", () => {
//   console.log("server listning on 80000");
// });

//
