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
   let sign_agreement = await Della_inst.sign_terms_and_agreement("Dave", "111.111.111.111", {from:one})
   let sign_agreement_2 = await Della_inst.sign_terms_and_agreement("two", "222.222.222.222", {from:two})
   let sign_agreement_3 = await Della_inst.sign_terms_and_agreement("three", "333.333.333.333", {from:three})
   let sign_agreement_4 = await Della_inst.sign_terms_and_agreement("four", "4444.4444.4444.4444", {from:four})
   let sign_agreement_5 = await Della_inst.sign_terms_and_agreement("five", "555.555.555.555", {from:five})
   
    /* AUTHORIZE THIS USER */
    let investor_auth = await Della_inst.set_authorized_investor(one, true, {from:one})
    await Della_inst.set_authorized_investor(two, true, {from:one})
    await Della_inst.set_authorized_investor(three, true, {from:one})
    await Della_inst.set_authorized_investor(four, true, {from:one})
    await Della_inst.set_authorized_investor(five, true, {from:one})

    TS.make_campaign_and_complete(two, 38000, [one, two, three, four, five])
    //  logger.log({investor_auth})
    // Data_Storage_inst.set_authorized_investor(three, true)

    /* Crowdsale goal */
  //  let USD_GOAL = 3800
  //  logger.log(`-----------------   Test Campaign goal $${USD_GOAL}.00   ----------------------`)
  // TS.calc_rate(USD_GOAL)

// return
  //   let deploy_first_campaign_transaction = await Della_inst.make_tokenized_campaign(
  //    USD_GOAL,//uint goal, in USD? 
  //    one,//address wallet, 
  //    2//uint256 time_limit, in seconds
  //  , {
  //    from:one
  //  })

  // var {
  //   campaign_address,
  //    token_address, 
  //    wallet_address} = await TS.start_crowdsale(two, 3800);


   
  //  logger.log(deploy_first_campaign_transaction)
  //  logger.log(deploy_first_campaign_transaction.logs)
  //  logger.log(deploy_first_campaign_transaction.receipt.rawLogs)
  //  logger.log(deploy_first_campaign_transaction.logs)
  //  event_parser.parse_logs(deploy_first_campaign_transaction.receipt.rawLogs)

  //  var {campaign_address, token_address, wallet_address} = event_parser.parse_new_campaign_details(deploy_first_campaign_transaction.logs)
  //  let first_campaign_address = campaign_address
  //  let first_token_address = token_address


  //  logger.log({first_campaign_address, first_token_address})
   
  //  //create instance of the first campaign
  //  let first_Campaign_Crowdsale = await Campaign_Crowdsale.at(first_campaign_address)
  //  let first_Della_Security_Token = await Della_Security_Token.at(first_token_address)
  //  let escrow_address = await first_Campaign_Crowdsale.escrow_address()
  //  logger.log({escrow_address})
  //  let escrow_inst = await RefundEscrow.at(escrow_address)
  //  let bene = await escrow_inst.beneficiary()
  //  logger.log({bene})

  //  var rate = await first_Campaign_Crowdsale.rate()//20000000000000000000
  //  rate = new web3.utils.BN(rate);
  //  logger.log(`Rate is ${rate}`)
  //  logger.log(web3.utils.fromWei(rate, 'ether'))//  35971223021582733
  //  //Loging a token balance          
  //  M.log_token_balance(first_Della_Security_Token, 'first_Della_Security_Token', first_campaign_address, 'first_campaign_address')    
  //  var one_eth_balance_before = await M.log_eth_balance(one, 'one_eth_balance_before')
  //  // one_eth_balance_before = one_eth_balance_before.toString();
   // logger.log({one_eth_balance_before})
   // 100000000000000000000   
   //35971223021582733000 
  //  M.log_eth_balance(first_campaign_address, 'first_campaign_address');

  //  M.log_eth_balance(one, 'one');
  //  M.log_eth_balance(two, 'two');
  //  M.log_eth_balance(three, 'three');
  //  M.log_eth_balance(four, 'four');
  //  M.log_eth_balance(five, 'five');


  //  M.log_token_balance(first_Della_Security_Token, 'first_Della_Security_Token', one, 'account one')    
  //  M.log_token_balance(first_Della_Security_Token, 'first_Della_Security_Token', two, 'account two')    
  //  M.log_token_balance(first_Della_Security_Token, 'first_Della_Security_Token', three, 'account three')    
  //  M.log_token_balance(first_Della_Security_Token, 'first_Della_Security_Token', four, 'account four')    
  //  M.log_token_balance(first_Della_Security_Token, 'first_Della_Security_Token', five, 'account five')    



   //get total token supply
  //  var first_token_supply = await first_Della_Security_Token.totalSupply()
  //    first_token_supply = first_token_supply.toString()
  //  logger.log({first_token_supply})

   //get total token decimals
  //  var first_token_decimals = await first_Della_Security_Token.decimals()
  //  first_token_decimals = first_token_decimals.toNumber()
  //  logger.log({first_token_decimals})

      /* TOKEN COUNT */
  // let TOKEN_COUNT = 15;
  // let buy_token_receipt = 
  //   await TS.buy_campaign_tokens(
  //     first_campaign_address, TOKEN_COUNT, one
  //   );
  // let buy_token_receipt_2 = 
  //   await TS.buy_campaign_tokens(
  //     first_campaign_address, TOKEN_COUNT, two
  //   );

  // let buy_all_campaign_tokens = 
  //   await TS.buy_all_campaign_tokens(
  //     first_campaign_address, [three, four, five]
  //   );
  //  var token_count = new web3.utils.BN(TOKEN_COUNT)
  //  let val_for_tokens = rate.mul(token_count)
  //  logger.log(`Val for tokens is ${val_for_tokens}`)


  //  var BN = web3.utils.BN
  //  let granularity = await first_Della_Security_Token.granularity()
  //  let granularity_ = granularity.toString()
  //  logger.log({granularity_})

  //  logger.log(`------------------------------  PURCHASE ${token_count} TOKENS  ------------------------------------`)
  //  let buy_token_receipt = await first_Campaign_Crowdsale.sendTransaction({from:one, value: val_for_tokens})
  //  await M.log_eth_balance(first_campaign_address, 'first_campaign_address')

  //  let buy_token_receipt_2 = await first_Campaign_Crowdsale.sendTransaction({from:two, value: val_for_tokens})
  //  await M.log_eth_balance(first_campaign_address, 'first_campaign_address')

  //  let buy_token_receipt_3 = await first_Campaign_Crowdsale.sendTransaction({from:three, value: val_for_tokens})
  //  await M.log_eth_balance(first_campaign_address, 'first_campaign_address')

  //  let buy_token_receipt_4 = await first_Campaign_Crowdsale.sendTransaction({from:four, value: val_for_tokens})
  //  await M.log_eth_balance(first_campaign_address, 'first_campaign_address')

  //  let buy_token_receipt_5 = await first_Campaign_Crowdsale.sendTransaction({from:five, value: val_for_tokens})
  //  await M.log_eth_balance(first_campaign_address, 'first_campaign_address')

  //  logger.log('buy_token_receipt'.green)
  //  logger.log(buy_token_receipt)
  //  logger.log({buy_token_receipt_2,
  //   buy_token_receipt_3,
  //   buy_token_receipt_4,
    // logger.log({buy_token_receipt_5})
  //  event_parser.parse_logs(buy_token_receipt.receipt.logs)
  //  event_parser.parse_logs(buy_token_receipt_5.receipt.rawLogs)
  //  logger.log(buy_token_receipt)
  //  event_parser.parse_token_purchase(buy_token_receipt.logs)
  //  //Loging a token balance
  //  M.log_token_balance(first_Della_Security_Token, 'first_Della_Security_Token', first_campaign_address, 'first_campaign_address')    
  //  M.log_token_balance(first_Della_Security_Token, 'first_Della_Security_Token', one, 'account one')    


  //  var one_eth_balance_after = await M.log_eth_balance(one, 'one_eth_balance_after')
  //  await M.log_eth_balance(first_campaign_address, 'first_campaign_address')
  //  M.log_eth_balance(one, 'one');
  //  M.log_eth_balance(two, 'two');
  //  M.log_eth_balance(three, 'three');
  //  M.log_eth_balance(four, 'four');
  //  M.log_eth_balance(five, 'five');


  //  M.log_token_balance(first_Della_Security_Token, 'first_Della_Security_Token', one, 'account one')    
  //  M.log_token_balance(first_Della_Security_Token, 'first_Della_Security_Token', two, 'account two')    
  //  M.log_token_balance(first_Della_Security_Token, 'first_Della_Security_Token', three, 'account three')    
  //  M.log_token_balance(first_Della_Security_Token, 'first_Della_Security_Token', four, 'account four')    
  //  M.log_token_balance(first_Della_Security_Token, 'first_Della_Security_Token', five, 'account five')    
  
  //  await M.log_eth_balance(escrow_address, 'escrow_address')
   
  //  var total_spend_on_tokens = new BN(new BN(one_eth_balance_before).sub(new BN(one_eth_balance_after)))
  //  var tx_cost = new BN(total_spend_on_tokens.sub((new BN(val_for_tokens))))

  //  total_spend_on_tokens = web3.utils.fromWei(total_spend_on_tokens, 'ether')
  //  // total_spend_on_tokens=total_spend_on_tokens.toString()

   
  //  tx_cost = new BN(web3.utils.fromWei(tx_cost, 'ether'))
  //  tx_cost = tx_cost.toString()
   
  //  val_for_tokens = new BN(web3.utils.fromWei(new BN(val_for_tokens), 'ether'))
  //  val_for_tokens = val_for_tokens.toString()

  //  logger.log({val_for_tokens})
  //  logger.log({total_spend_on_tokens})
  //  logger.log({tx_cost})
  //  var weiRaised = await first_Campaign_Crowdsale.weiRaised()
  //  var ethRaised = web3.utils.fromWei(new BN(weiRaised), 'ether')


  //  // ethRaised = ethRaised.toNumber()
  //  logger.log({ethRaised})
  //  logger.log(`======================   `+`should be finalized  `.magenta+`  ================================`.cyan)
  //  var is_finalized = await first_Campaign_Crowdsale.finalized()
  //  var goal = await first_Campaign_Crowdsale.goal()
  //  var raised = await first_Campaign_Crowdsale.weiRaised()
  //  var goal_reached = await first_Campaign_Crowdsale.goalReached()
  //  logger.log({goal_reached})
  //  // goal=goal.toNumber()
  //  // raised=raised.toNumber()
  //  logger.log({is_finalized})
  //  logger.log({goal})
  //  logger.log({raised})
  //  let is_goal_met = raised >= goal 
  //  logger.log({is_goal_met})


//Enable trading
  //  await Data_Storage_inst.set_enabled_campaign(first_campaign_address, true, {from:one});

//transfer to another account...
// var transfer_to_two = await first_Della_Security_Token.transfer(two, web3.utils.toWei(new BN(3), "ether"), {from:one})
// /* SHOULD FAIL GRANULARITY TEST */
// // let transfer_to_two = await first_Della_Security_Token.transfer(two, 10, {from:one})
// // logger.log({transfer_to_two})
//    event_parser.parse_logs(transfer_to_two.receipt.rawLogs)

// M.log_token_balance(first_Della_Security_Token, 'first_Della_Security_Token', one, 'account one')    
// M.log_token_balance(first_Della_Security_Token, 'first_Della_Security_Token', two, 'account two')    
// M.log_token_balance(first_Della_Security_Token, 'first_Della_Security_Token', three, 'account three')    

/* CONTROLLER TRANSFERS ERC1644 */
// let is_controllable = await first_Della_Security_Token.isControllable()
// logger.log({is_controllable})
// var can_transfer = await Della_inst.controlled_transfer( 
//   first_token_address,/* Token address */
//  two, /* _from */ three, /* _to */
//  // 1,//should fail granularity test
//  web3.utils.toWei(new BN(4), 'ether'), //1 token @ 1*10^18
//  web3.utils.fromAscii("OPERATOR TEST!!")
//  ,
//  {from:one}
// )

// can_transfer = can_transfer.toNumber()
// logger.log({can_transfer})    
// logger.log(can_transfer.receipt.rawLogs)
// event_parser.parse_logs(can_transfer.receipt.rawLogs)
// M.log_token_balance(first_Della_Security_Token, 'first_Della_Security_Token', one, 'account one')    
// M.log_token_balance(first_Della_Security_Token, 'first_Della_Security_Token', two, 'account two')    
// M.log_token_balance(first_Della_Security_Token, 'first_Della_Security_Token', three, 'account three')    

// /* Document Managememt ERC1643 */
// var doc_name = web3.utils.toHex("doc name");
// var doc_uri = "www.google.com"
// var doc_hash = web3.utils.toHex('Document text')
// logger.log({doc_hash, doc_name, doc_uri})
// var setting_document_resp = await Della_inst.setDocument(
//      first_token_address, doc_name, doc_uri, doc_hash, {from:one});
//  logger.log({setting_document_resp})

//  /* Request Refunds */
//  await setTimeout(async () => {
//   logger.log('WAITT!!'.red)
//   try {
    /* Della balance should be 4 */
    // M.log_token_balance(first_Della_Security_Token, 'first_Della_Security_Token', Della_addr, 'Della')    
    // var goal = await first_Campaign_Crowdsale.goal();
    //     goal = goal.toString();
    // var wei_raised = await first_Campaign_Crowdsale.weiRaised()
    //     wei_raised = wei_raised.toString()
    // logger.log({wei_raised, goal})
    //     /* Total value raised USD? */
    //     var rate = await first_Campaign_Crowdsale.rate()
    //     var eth_price = await eth_price_oracle_inst.get_eth_price()
    //     var eth_P = eth_price[0].toString()
    //     logger.log({eth_P})
    //     logger.log({eth_price})
    //     let eth_rasied = web3.utils.fromWei(new BN(wei_raised), 'ether')
    //     logger.log({eth_rasied})
    //     let USDRaised = Math.round(eth_P*ethRaised/100);
    //     logger.log({USDRaised})
  // TS.verify_goal_in_USD(first_campaign_address)

    /* Testing Refunds */
    // logger.log(`Eth balance before REFUND`.yellow)
    // M.log_eth_balance(one, 'one');

    // let one_refund = await first_Campaign_Crowdsale.claimRefund(one)
    // M.log_eth_balance(one, 'one');
    // logger.log(`Eth balance after REFUND`.green)
//   } catch (err) {
//     logger.log('err'.bgRed)
//     logger.log(err)
//   }
// }, 2000);

/* Run Full campaign, and trade tokens? */
// let deploy_second_campaign_transaction = await Della_inst.make_tokenized_campaign(
//   1000,//uint goal, in USD? 
//   one,//address wallet, 
//   1//uint256 time_limit, in seconds
// , {
//   from:one
// })



//  logger.log(deploy_second_campaign_transaction)
//  logger.log(deploy_second_campaign_transaction.logs)
//  logger.log(deploy_second_campaign_transaction.receipt.rawLogs)
//  logger.log(deploy_second_campaign_transaction.logs)
// event_parser.parse_logs(deploy_second_campaign_transaction.receipt.rawLogs)

// var {campaign_address, token_address, wallet_address} = event_parser.parse_new_campaign_details(deploy_second_campaign_transaction.logs)
// let second_campaign_address = campaign_address
// let second_token_address = token_address


// logger.log({second_campaign_address, second_token_address})
// let second_Campaign_Crowdsale = await Campaign_Crowdsale.at(second_campaign_address)
// let second_Della_Security_Token = await Della_Security_Token.at(second_token_address)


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
