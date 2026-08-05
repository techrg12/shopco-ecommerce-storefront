import fs from "fs";

// fs.writeFileSync("testfile.txt", "Hello from node.js");
// const readf = fs.readFileSync("./testfile.txt", "utf-8");
// console.log(readf)

fs.appendFileSync("testfile.txt", `${Date.now().toString()} \n`)

fs.readFile("testfile.txt", "utf-8", (err, result) => {
    err ? console.log(err) : console.log(result)
})



