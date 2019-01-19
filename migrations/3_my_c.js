var colors = require('colors');
var logger = require('tracer').colorConsole({
  format: "{{timestamp.green}} <{{title.yellow}}> {{message.cyan}} (in {{file.red}}:{{line}})",
  dateformat: "HH:MM:ss.L"
})

var MyC = artifacts.require("./MyC.sol");
var ERC820Registry = artifacts.require("./ERC820/ERC820Registry.sol");

module.exports = function(deployer) {
  let ERC820Registry_addr = ERC820Registry.address

  deployer.deploy(MyC, ERC820Registry_addr);
  // console.log('wwwaaaa')
  logger.log({ERC820Registry_addr})

};

