colors = require("colors");
logger = require("tracer").colorConsole({
  format:
    "{{timestamp.green}} <{{title.yellow}}> {{message.cyan}} (in {{file.red}}:{{line}})",
  dateformat: "HH:MM:ss.L"
});
const assert = require("assert");
const expectThrow = require("./helper.js");
const M = require("./methods.js");
const event_parser = require("./event_parser.js");
// const web3 = require('web3');
// const web3 = new web3();
const Eth_price_Oracle = artifacts.require("Eth_price_Oracle");
const Campaign_Deployer = artifacts.require("Campaign_Deployer");
const Campaign_Crowdsale = artifacts.require("Campaign_Crowdsale");
const RefundEscrow = artifacts.require("RefundEscrow");
const Della = artifacts.require("Della");
const Della_Security_Token = artifacts.require("Della_Security_Token");
const Data_Storage = artifacts.require("./Data_Storage.sol");
const Token_Creator = artifacts.require("./Token_Creator.sol");
const ERC820Registry = artifacts.require("./ERC820Registry.sol");
const Della_Stable_Token = artifacts.require("./Della_Stable_Token.sol");
const BN = web3.utils.BN;

contract("Campaign_Deployer", async accounts => {
  try {
    logger.log({ accounts });
    one = accounts[0];
    two = accounts[1];
    three = accounts[2];
    four = accounts[3];
    five = accounts[4];
    six = accounts[5];
    seven = accounts[6];
    eight = accounts[7];
    nine = accounts[8];
    ten = accounts[9];
    const TS = await require("./test_scenarios.js")();

    let Della_inst = await Della.deployed();
    let Data_Storage_inst = await Data_Storage.deployed();
    let eth_price_oracle_inst = await Eth_price_Oracle.deployed();
    let Token_Creator_inst = await Token_Creator.deployed();
    let ERC820Registry_inst = await ERC820Registry.deployed();
    let Campaign_Deployer_inst = await Campaign_Deployer.deployed();
    let Della_Stable_Token_inst = await Della_Stable_Token.deployed();

    let ERC820Registry_addr = await ERC820Registry_inst.address;
    let Della_addr = await Della_inst.address;
    let della_owner = await Della_inst.owner();
    logger.log({ della_owner });
    logger.log(`~~~~~~~~~   TEST    ~~~~~~~~~~~~~`.cyan);

    //  let campaign_deployer_addr = Campaign_Deployer_inst.address
    // logger.log({campaign_deployer_address})
    // var campaign_count = await campaign_deployer.campaign_count.call()
    //  campaign_count = campaign_count.toNumber()
    // logger.log({campaign_count})
    //  TS.calc_rate(50000)
    //  return

    //deploy 10 campaigns.....
    // let ten_deployed_campaign_tx = await deploy_ten_campaigns(accounts, Della_inst)

    /* SIGN TERMS AND AGREEMENT */
    logger.log(one);
    logger.log(accounts[0]);
    let sign_agreement_1 = await TS.sign_agreement("Dave", { from: one });
    let sign_agreement_2 = await TS.sign_agreement("two", { from: two });
    let sign_agreement_3 = await TS.sign_agreement("three", { from: three });
    let sign_agreement_4 = await TS.sign_agreement("four", { from: four });
    let sign_agreement_5 = await TS.sign_agreement("five", { from: five });
    /* Check this recepit for event, and other data */
    TS.verify_investor_signed_agreement(sign_agreement_1);
    /* AUTHORIZE THIS USER */
    await TS.authorize_user(one, true, { from: one });
    await TS.authorize_user(two, true, { from: one });
    await TS.authorize_user(three, true, { from: one });
    await TS.authorize_user(four, true, { from: one });
    await TS.authorize_user(five, true, { from: one });
    const CAN_START_VALUE = 3000
    const ACCOUNT_STARTING_CROWDSALE = three
    await TS.set_can_start_campaign(ACCOUNT_STARTING_CROWDSALE, CAN_START_VALUE, { from: one });

    /* Testing Stable Tokens purchase */
    const Della_Stable_Token_addr = await Della_Stable_Token_inst.address;
    var value_to_buy_DTS = new web3.utils.BN("10");
    var DST_purchaser = four;
    value_to_buy_DTS = web3.utils.toWei(value_to_buy_DTS, "ether");
    let buy_DST_receipt = await Della_Stable_Token_inst.sendTransaction({
      from: DST_purchaser,
      value: value_to_buy_DTS
    });

    let buy_DST_receipt_six = await Della_Stable_Token_inst.sendTransaction({
      from: six,
      value: value_to_buy_DTS
    });
    // logger.log({ buy_DST_receipt });
    var dell_event_info = event_parser._get_event_data_from_logs(
      buy_DST_receipt.logs,
      "Della_Stable_Coins_Purchased"
    );
    logger.log(dell_event_info);
    to_string(dell_event_info["eth_price"], "eth_price");
    to_string(dell_event_info["wei_per_penny"], "wei_per_penny");
    to_string(dell_event_info["weiAmount"], "weiAmount");
    to_string(dell_event_info["tokens"], "tokens");
    to_string(dell_event_info["token_bits"], "token_bits");

    // event_parser.parse_raw_logs(buy_DST_receipt);
    TS.check_balanceOf(
      Della_Stable_Token_addr,
      DST_purchaser,
      "Della_Stable_Token balance DST_purchaser"
    );
    

    var { campaign_address, token_address } = await TS.start_crowdsale(
      ACCOUNT_STARTING_CROWDSALE,
      CAN_START_VALUE
    );
    logger.log({campaign_address, token_address, Della_Stable_Token_addr})
    TS.check_balanceOf(
      token_address,
      campaign_address,
      "campaing starting tokens"
    );

    let xx = await Della_Stable_Token_inst.Send_crowdsale_stable_tokens_for_change(
      campaign_address, web3.utils.toWei(new BN(50), 'ether'), {from:two}
    )
    logger.log(xx)
    TS.check_balanceOf(
      Della_Stable_Token_addr,
      campaign_address,
      "CHANGECOINS"
    );
    let campaign_crowdsale11 = await Campaign_Crowdsale.at(campaign_address);

 
// return
    let campaign_crowdsale = await Campaign_Crowdsale.at(campaign_address);
    // logger.log(campaign_crowdsale);
    // logger.log(campaign_crowdsale.contract.events);

    var tokens_to_send = web3.utils.toWei(new BN(55), "ether");

    let tokens_for_tokens_receipt = await Della_Stable_Token_inst.send(
      campaign_address, //to
      tokens_to_send, //amount
      web3.utils.toHex("I LIKE BUY TOKENS"), //data
      { from: DST_purchaser }
    );

    // logger.log(tokens_for_tokens_receipt);
    // logger.log(tokens_for_tokens_receipt.logs);
    // logger.log(tokens_for_tokens_receipt.receipt.rawLogs);
    // event_parser.parse_raw_logs(tokens_for_tokens_receipt);
    TS.check_balanceOf(
      Della_Stable_Token_addr,
      DST_purchaser,
      "Della_Stable_Token balance one"
    );
    TS.check_balanceOf(
      token_address,
      DST_purchaser,
      "campaign_tokens balance DST_PURCAHCER"
    );

    /* Subscribe to events */
    let Tokens_received_For_Change = await campaign_crowdsale11.getPastEvents(
      "Tokens_received_For_Change",
      {
        fromBlock: 0,
        toBlock: "latest"
      }
    );
    Tokens_received_For_Change.forEach(data => logger.log(data.returnValues))
    // let Tokens_received_For_Tokens = await campaign_crowdsale.getPastEvents(
    //   "Tokens_received_For_Tokens",
    //   {
    //     fromBlock: 0,
    //     toBlock: "latest"
    //   }
    // );

    // logger.log({ Tokens_received_For_Tokens });
    // // logger.log(Tokens_received_For_Tokens[0].returnValues);
    // let Receive_It_event = await campaign_crowdsale.getPastEvents(
    //   "Receive_It",
    //   {
    //     fromBlock: 0,
    //     toBlock: "latest"
    //   }
    // );

    // logger.log({ Receive_It_event });
    // logger.log(Receive_It_event[0].returnValues);

    // let token_calc = await campaign_crowdsale.getPastEvents(
    //   "Receive_It",
    //   {
    //     fromBlock: 0,
    //     toBlock: "latest"
    //   }
    // );
    // logger.log(Receive_It_event[0].returnValues);


    //return
    /* Testing transfer functions */

    // await TS.make_campaign_then_test_transfers(three, 5000, accounts)

    /* Testing get/set document */

    // await TS.get_set_documents(three, 0, [one, two, three, four, five])

    // await     TS.get_set_documents(three, 10000, [one, two, three, four, five])

    /* FULL BAISC TEST */
    return;
    /* Should fail, only owner of Della may do this */
    assert(
      await expectThrow(
        Della_inst.set_authorized_investor(six, true, { from: six })
      )
    );

    // TS.make_campaign_and_complete(two, 38000, [one, two, three, four, five])

    /* All authorized users */
    await TS.check_valid_users([one, two, three, four, five]);
    /* All non-authorized users */
    await TS.check_valid_users([six, seven, eight, nine, ten]);

    /* Make with Unauthorized user */
    assert(
      await expectThrow(
        TS.start_crowdsale(six, 10000),
        "Testing unauthorized user trying to start a campaign"
      )
    );

    /* Make campaign, buy some tokens, and try to trade */
    var { campaign_address, token_address } = await TS.start_crowdsale(
      two,
      3000
    );

    /* Listed for token_cal event */
    let token_cal_events = await Campaign_Deployer_inst.getPastEvents(
      "token_cal",
      {
        fromBlock: 0,
        toBlock: "latest"
      }
    );
    logger.log({
      token_cal_events
    })
    logger.log(token_cal_events[0].returnValues)
    // goal_in_wei: '30101800000000000000',
    // rate: '510200000000000000',
    // total_token_bits: '59000000000000000000',
    // della_tokens: '2000000000000000000' }

    /* Buy a few tokens */
    await TS.buy_campaign_tokens(campaign_address, 5, one);
    var receipt = await TS.buy_campaign_tokens(campaign_address, 5, three);
    TS.check_token_purchase(receipt);
    TS.check_balanceOf(token_address, one);
    TS.check_balanceOf(token_address, three);

    /* Try and trade tokens, should fail */

    assert(
      await expectThrow(
        TS.send_tokens(one, two, 5, token_address),
        "campaign is not done, tokens arent tradable"
      )
    );

    /* Finish buying tokens, and try trade again */
    await TS.buy_all_campaign_tokens(campaign_address, [four, five]);
    /* This trade should work */
    /* Send function */
    await TS.send_tokens(one, two, 1, token_address);
    /* Send with data function */
    await TS.send_tokens(one, two, 1, token_address, "DATA");
    /* transfer and transfer with data */
    await TS.token_transfer(one, two, 1, token_address);
    await TS.token_transfer(one, two, 1, token_address, "Worthless data");

    /* Failed transfers */
    assert(
      await expectThrow(
        TS.token_transfer(three, seven, 1, token_address),
        "Testing transfer to unauthorized user"
      )
    );
    /* Check balances to verify tokens send */
    TS.check_balanceOf(token_address, one);
    TS.check_balanceOf(token_address, two);
  } catch (err) {
    logger.log("err".bgRed);
    logger.log(err);
  }
});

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

function to_string(BN, msg) {
  // const obj={
  //   [BN]:BN.toString()
  // }
  // console.log(obj)
  console.log(`${msg} is ${BN.toString()}`);
  return BN.toString();
}
