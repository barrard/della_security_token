colors = require("colors");
logger = require("tracer").colorConsole({
  format:
    "{{timestamp.green}} <{{title.yellow}}> {{message.cyan}} (in {{file.red}}:{{line}})",
  dateformat: "HH:MM:ss.L"
});
const fs = require("fs");
const contract_abi_file = "./custom_abi_build.js";
const es5_contract_abi_file = "./es5_custom_abi_build.js";
const PATH_TO_CONTRACTS = __dirname + "/build/contracts/"
/* Clear original file by opeing with 'w' flag*/
clear_file(contract_abi_file, ()=>{
  clear_file(es5_contract_abi_file, ()=>{
    readFiles(PATH_TO_CONTRACTS);

  })
})



function clear_file(FILE_PATH, cb){
  fs.open(FILE_PATH, "w", (err, fd) => {
    if (err) throw `${FILE_PATH}  No Found`;
    else {
      fs.close(fd, err => {
        if (err) throw "WTF?";
        /* Once file is cleared, make the new ABI */
        else cb(true)
      });
    }
  });
}




// let code = ''
function generate_code({ abi, address, contractName }) {
  let code = "";
  let es5_code = '';
  es5_code += `\nmodule.exports.${contractName}_abi = ${JSON.stringify(abi)}`; 
  code += `\nexport const ${contractName}_abi = ${JSON.stringify(abi)} \n\n`;
  if (address) {
    code += `\nexport const ${contractName}_address = "${address}" \n`;
    es5_code += `\nmodule.exports.${contractName}_address = "${address}" \n`;
  }
  write_file(contract_abi_file, code);
  write_file(es5_contract_abi_file, es5_code);
  // logger.log(code);

  // return code
}

function onFileContent(filename, content) {
  let json = JSON.parse(content);
  let { abi, networks, contractName } = json;
  // logger.log(abi.length)
  logger.log({ contractName });
  let address;
  if (Object.keys(networks).length) {
    for (let k in networks) {
      logger.log(k)
      // if(k == 4) address = networks[k].address//rinkeby
      if(k == 1552747048398) address = networks[k].address//ganache

      const network_data = networks[k];
      address = network_data.address;
    }
  }
  generate_code({ abi, address, contractName });
}

function onError(err) {
  logger.log(err);
}

function readFiles(dirname) {
  logger.log("READ " + dirname);
  fs.readdir(dirname, function(err, filenames) {
    if (err) {
      onError(err);
      return;
    }
    const file_count = filenames.length;
    let count = 0;
    const file_timer = setInterval(() => {
      logger.log(count);
      logger.log(file_count);
      if (count == file_count) clearInterval(file_timer);

      const filename = filenames[count];
      logger.log(filename);
      fs.readFile(dirname + filename, "utf-8", function(err, content) {
        if (err) {
          onError(err);
          logger.log(`Possible off by one here ${count} vs ${filenames.length}`)
          return;
        }
        onFileContent(filename, content);
      });
      count++;

    }, 10);
  });
}

function write_file(filename, data) {
  fs.writeFile(filename, data, { flag: "a+" }, write_file_cb);
}

function write_file_cb(err) {
  if (err) throw `Error writing file ${filename}`;
}
