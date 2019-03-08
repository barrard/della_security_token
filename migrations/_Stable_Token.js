// var colors = require("colors");
// var logger = require("tracer").colorConsole({
//   format:
//     "{{timestamp.green}} <{{title.yellow}}> {{message.cyan}} (in {{file.red}}:{{line}})",
//   dateformat: "HH:MM:ss.L"
// });

// /* FOR TESTING ONLY */
// var ERC820Registry = artifacts.require("./ERC820/ERC820Registry.sol");
// var Eth_price_Oracle = artifacts.require("./Eth_price_Oracle.sol");
// var Della_Stable_Token = artifacts.require("./Della_Stable_Token.sol");

// /* DellaContracts */
// /* Della is the main link to campaign deployer */
// var Della = artifacts.require("./Della.sol");

// // var Restricted_transfer_service = artifacts.require("./Restricted_transfer_service.sol");

// module.exports = function(deployer, netowrk, accounts) {
//   /* Deploy ERC820 Registry ONLY FOR TESTING */
//   let ERC820Registry_addr = ERC820Registry.address;
//   let Eth_price_Oracle_addr = Eth_price_Oracle.address;

//   /* Deploy Della */
//   deployer.deploy(Della_Stable_Token, Eth_price_Oracle_addr, ERC820Registry_addr).then(async () => {
//     /* Deploy Eth Price Oracle */

//     let Della_Stable_Token_inst = await Della_Stable_Token.deployed();
//     let addr = await Della_Stable_Token_inst.address;
//     logger.log(`Della_Stable_Token_inst addr is ${addr}`)
//   })
// }