var ERC820Registry = artifacts.require("./ERC820/ERC820Registry.sol");

module.exports = function(deployer) {
  deployer.deploy(ERC820Registry);
};
