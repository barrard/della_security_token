colors = require('colors');
logger = require('tracer').colorConsole({
 format: "{{timestamp.green}} <{{title.yellow}}> {{message.cyan}} (in {{file.red}}:{{line}})",
 dateformat: "HH:MM:ss.L"
})
const assert = require('assert');
const expectThrow = require('./helper.js');
const M = require('./methods.js');
const event_parser = require('./event_parser.js');
// const web3 = require('web3');
// const web3 = new web3();
const Eth_price_Oracle = artifacts.require('Eth_price_Oracle')
const Campaign_Deployer = artifacts.require('Campaign_Deployer')
const Campaign_Crowdsale = artifacts.require('Campaign_Crowdsale')
const RefundEscrow = artifacts.require('RefundEscrow')
const Della = artifacts.require('Della')
const Della_Security_Token = artifacts.require('Della_Security_Token')
const Data_Storage = artifacts.require("./Data_Storage.sol");
const Token_Creator = artifacts.require("./Token_Creator.sol");
const ERC820Registry = artifacts.require("./ERC820Registry.sol");



contract('Campaign_Deployer', async (accounts)=>{
 try {
   logger.log({accounts})
   one = accounts[0]
   two = accounts[1]
   three = accounts[2]
   four = accounts[3]
   five = accounts[4]
   six = accounts[5]
   seven = accounts[6]
   eight = accounts[7]
   nine = accounts[8]
   ten = accounts[9]
   const TS = await require('./test_scenarios.js')();



   let Della_inst = await Della.deployed();
   let Data_Storage_inst = await Data_Storage.deployed();
   let eth_price_oracle_inst = await Eth_price_Oracle.deployed();
   let Token_Creator_inst = await Token_Creator.deployed()
   let ERC820Registry_inst = await ERC820Registry.deployed()
   let Campaign_Deployer_inst = await Campaign_Deployer.deployed()

   let ERC820Registry_addr = await ERC820Registry_inst.address
   let Della_addr = await Della_inst.address
   let della_owner = await Della_inst.owner();
   logger.log({della_owner})
   logger.log(`~~~~~~~~~   TEST    ~~~~~~~~~~~~~`.cyan)

  //  let campaign_deployer_addr = Campaign_Deployer_inst.address
   // logger.log({campaign_deployer_address})
   // var campaign_count = await campaign_deployer.campaign_count.call()
   //  campaign_count = campaign_count.toNumber()
   // logger.log({campaign_count})

   //deploy 10 campaigns.....
   // let ten_deployed_campaign_tx = await deploy_ten_campaigns(accounts, Della_inst)
   
   /* SIGN TERMS AND AGREEMENT */
   let sign_agreement_1 = await Della_inst.sign_terms_and_agreement("Dave", "111.111.111.111", {from:one})
   let sign_agreement_2 = await Della_inst.sign_terms_and_agreement("two", "222.222.222.222", {from:two})
   let sign_agreement_3 = await Della_inst.sign_terms_and_agreement("three", "333.333.333.333", {from:three})
   let sign_agreement_4 = await Della_inst.sign_terms_and_agreement("four", "4444.4444.4444.4444", {from:four})
   let sign_agreement_5 = await Della_inst.sign_terms_and_agreement("five", "555.555.555.555", {from:five})
   /* Check this recepit for event, and other data */
   TS.verify_investor_signed_agreement(sign_agreement_1);
    /* AUTHORIZE THIS USER */
    let investor_auth = await Della_inst.set_authorized_investor(one, true, {from:one})
    await Della_inst.set_authorized_investor(two, true, {from:one})
    await Della_inst.set_authorized_investor(three, true, {from:one})
    await Della_inst.set_authorized_investor(four, true, {from:one})
    await Della_inst.set_authorized_investor(five, true, {from:one})

    /* Should fail, only owner of Della may do this */
    assert(await expectThrow(Della_inst.set_authorized_investor(six, true, {from:six})))

    // TS.make_campaign_and_complete(two, 38000, [one, two, three, four, five])

    /* All authorized users */
    await TS.check_valid_users( [one, two, three, four, five])
    /* All non-authorized users */
    await TS.check_valid_users( [six, seven, eight, nine, ten])
  
    /* Make with Unauthorized user */
    assert(await expectThrow(TS.start_crowdsale(six, 10000)))

    /* Make campaign, buy some tokens, and try to trade */
    var {campaign_address, token_address} = await TS.start_crowdsale(two, 3000)

    /* Buy a few tokens */
    await TS.buy_campaign_tokens(campaign_address, 5, one);
    var receipt = await TS.buy_campaign_tokens(campaign_address, 5, three);
    TS.check_token_purchase(receipt);
    TS.check_balanceOf(token_address, one)
    TS.check_balanceOf(token_address, three)

    /* Try and trade tokens, should fail */ 
    assert(await expectThrow(TS.send_tokens(one, two, 5, token_address)))

    /* Finish buying tokens, and try trade again */
    await TS.buy_all_campaign_tokens(campaign_address, [four, five])
    /* This trade should work */
    /* Send function */
    await TS.send_tokens(one, two, 1, token_address)
    /* Send with data function */
    await TS.send_tokens(one, two, 1, token_address, 'DATA')

    /* Failed transfers */
    assert(await expectThrow(await TS.token_transfer(three, seven, 1, token_address)))
    /* Check balances to verify tokens send */
    TS.check_balanceOf(token_address, one)
    TS.check_balanceOf(token_address, two)
    //token transfers  
    //transferWithData(
      // address _to, 
      // uint256 _value,
      //  bytes memory _data)
      // function transferFromWithData(address _from, address _to, uint256 _value, bytes memory _data) public {
      //   function transfer(address _to, uint256 _amount) public erc20 returns (bool success) {
      //     function transferFrom(address _from, address _to, uint256 _amount) public erc20 returns (bool success) {






  
    


 } catch (err) {
   logger.log('err'.bgRed)
   logger.log(err)
 }

})


// async function deploy_ten_campaigns(accounts, Della_inst){
//  new Promise(function(resolve, reject){
//    accounts.forEach(async account =>{
//      let deploy_first_campaign_transaction = await Della_inst.make_tokenized_campaign(
//        100000,//uint goal, 
//        account,//address wallet, 
//        10000//uint256 time_limit, in seconds
//      , {
//        from:account
//      })
     
//    })
//    resolve()
//  })
// }
