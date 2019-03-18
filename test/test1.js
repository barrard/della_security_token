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
const make_camp = async addr => await Campaign_Crowdsale.at(addr);


contract("Campaign_Deployer", async accounts => {
  try {
    const TS = await require("./test_scenarios.js")();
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
    accounts.map(account=>TS.eth_balance(account))

    let Della_inst = await Della.deployed();
    let Data_Storage_inst = await Data_Storage.deployed();
    let eth_price_oracle_inst = await Eth_price_Oracle.deployed();
    let Token_Creator_inst = await Token_Creator.deployed();
    let ERC820Registry_inst = await ERC820Registry.deployed();
    let Campaign_Deployer_inst = await Campaign_Deployer.deployed();
    let Della_Stable_Token_inst = await Della_Stable_Token.deployed();
    let Della_Stable_Token_address = await Della_Stable_Token_inst.address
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
    const CAN_START_VALUE = 1000000
    const ACCOUNT_STARTING_CROWDSALE = three
    const DST_purchaser= four;
    await TS.set_can_start_campaign(ACCOUNT_STARTING_CROWDSALE, CAN_START_VALUE, { from: one });

    /* Testing Stable Tokens purchase */
      // TS.Tokens_for_Tokens_purchase(DST_purchaser, CAN_START_VALUE, ACCOUNT_STARTING_CROWDSALE)


    //return
    /* Testing transfer functions */

    // await TS.make_campaign_then_test_transfers(three, 5000, accounts)

    /* Testing get/set document */

    // await TS.get_set_documents(three, 0, [one, two, three, four, five])

    // await     TS.get_set_documents(three, 10000, [one, two, three, four, five])

    /* FULL BAISC TEST */
    // return;
    /* Should fail, only owner of Della may do this */
    assert(
      await expectThrow(
        Della_inst.set_authorized_investor(six, true, { from: six })
      )
    );

    // TS.make_campaign_and_complete(two, 38000, [one, two, three, four, five])

    /* Returns true for valid/authorized users */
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

    /* This is the line to set Can start crowdsale */
    await TS.set_can_start_campaign(two, 10500, { from: one });
    
    
    /* Make campaign, buy some tokens, and try to trade */
    var { campaign_address, token_address } = await TS.start_crowdsale(
      two,
      10500
      );
      logger.log({campaign_address, token_address})
      const campaign1 = await make_camp(campaign_address)
      var rate = await campaign1.TOTAL_RATE();
      logger.log(`rate ${rate}`)
      TS.check_balanceOf(token_address, campaign_address, 'campaign_address');
      

    /* Listed for token_cal event */
    // let token_cal_events = await Campaign_Deployer_inst.getPastEvents(
    //   "token_cal",
    //   {
    //     fromBlock: 0,
    //     toBlock: "latest"
    //   }
    // );
    // logger.log({
    //   token_cal_events
    // })
    // logger.log(token_cal_events[0].returnValues)
    // goal_in_wei: '30101800000000000000',
    // rate: '510200000000000000',
    // total_token_bits: '59000000000000000000',
    // della_tokens: '2000000000000000000' }
var static_rate = 500;
    /* Authorized investros need to buy Della Stable Tokens */
//                            Nuber of tokens, address 
    await TS.buy_della_stable_tokens((10*static_rate), one)
    await TS.buy_della_stable_tokens((10*static_rate), three)

    /* Buy a few tokens */
    var token_amount = (10*static_rate).toFixed(4)

                  await TS.buy_tokens_with_tokens(token_amount, campaign_address, one)
    var receipt = await TS.buy_tokens_with_tokens(token_amount, campaign_address, three)
    // await TS.buy_campaign_tokens(campaign_address, 5, one);
    // var receipt = await TS.buy_campaign_tokens(campaign_address, 5, three);
    // logger.log(receipt)
    // logger.log(receipt.receipt.logs)
    // logger.log(receipt.receipt.rawLogs)
    event_parser.parse_raw_logs(receipt)
    TS.check_balanceOf(token_address, one);
    TS.check_balanceOf(token_address, three);
    TS.check_balanceOf(token_address, campaign_address, 'campaign_address');
    TS.check_balanceOf(token_address,Della_addr, 'Della_addr')
    var rate = await campaign1.TOTAL_RATE();

    logger.log(`rate ${rate}`)
    /* Try and trade tokens, should fail */
    var goalReached = await campaign1.goalReached();
    var rate = await campaign1.TOTAL_RATE();
    var finalized = await campaign1.finalized();
    logger.log(`goalReached ${goalReached}`)
    logger.log(`finalized ${finalized}`)
    logger.log(`rate ${rate}`)
    var stableCoinRaised = await campaign1.stable_tokens_raised();
    logger.log(`stableCoinRaised ${stableCoinRaised}`)
    TS.check_balanceOf(Della_Stable_Token_address, campaign_address, 'Della_Stable_Tokens of campaign1')
    

    assert(
      await expectThrow(
        TS.send_tokens(one, two, 5, token_address),
        "campaign is not done, tokens arent tradable"
      )
    );

    /* Finish buying tokens, and try trade again */
    await TS.buy_all_campaign_tokens(campaign_address, [four, five]);
    /* This trade should work */
        /* Check balances to verify tokens send */
        logger.log(`Security Token Balances`)
        TS.check_balanceOf(token_address, one, 'one');
        TS.check_balanceOf(token_address, three, 'three');
        TS.check_balanceOf(token_address, four, 'four');
        TS.check_balanceOf(token_address, five, 'five');
        TS.check_balanceOf(token_address, campaign_address, 'campaign_address');
            /* Check balances to verify tokens send */
            logger.log(`STABLE Token Balances`)

    TS.check_balanceOf(Della_Stable_Token_address, one, 'one');
    TS.check_balanceOf(Della_Stable_Token_address, three, 'three');
    TS.check_balanceOf(Della_Stable_Token_address, four, 'four');
    TS.check_balanceOf(Della_Stable_Token_address, five, 'five');
    TS.check_balanceOf(Della_Stable_Token_address, campaign_address, 'campaign_address');
    var goalReached = await campaign1.goalReached();
    var finalized = await campaign1.finalized();
    logger.log(`goalReached ${goalReached}`)
    logger.log(`finalized ${finalized}`)
    var stableCoinRaised = await campaign1.stable_tokens_raised();
    var goalReached = await campaign1.goalReached();
    logger.log(`stableCoinRaised ${stableCoinRaised}`)
    var finalized = await campaign1.finalized();
    var goal = await campaign1.goal();
    var rate = await campaign1.TOTAL_RATE();
    logger.log(`goal ${goal}`)
    logger.log(`rate ${rate}`)
    logger.log(`goalReached ${goalReached}`)
    logger.log(`finalized ${finalized}`)

    // return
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
    await TS.check_balanceOf(token_address, one, 'one');
    await TS.check_balanceOf(token_address, two, 'two');
    logger.log(`TESTS ARE DONE WOOHOO!!`.green)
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

