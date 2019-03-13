
// 03:21:50.97 <log> 820 addr is 0xaa6f1535B1c4e63457bDA11572D3Bae4e39d5cD0 (in 2_ERC820_deploy.js:14)
// 03:21:53.68 <log> Della_Stable_Token_inst addr is 0x90CDc21aa774303D664bC5a33C0E3A8372878631 (in 4_Della_contracts.js:37)
// 03:21:54.10 <log> { Eth_price_Oracle_addr: '0xc7c5db6d2f47E434F38025c985Ac4A1D4fC36016' } (in 4_Della_contracts.js:67)
// 03:21:54.10 <log> { Della_addr: '0xfB0c9F0E0C9D157f75E3096104D47108bB021D9C' } (in 4_Della_contracts.js:68)
// 03:21:54.10 <log> { Campaign_Deployer_addr: '0x16De1Ab8dcd929D5EedF04b92f4C59a3e570383A' } (in 4_Della_contracts.js:69)
// 03:21:54.11 <log> { Token_Creator_addr: '0xc96b6f3765aB8dc5bf7EC6bE038b8C240444204B' } (in 4_Della_contracts.js:70)
// 03:21:54.11 <log> { Data_Storage_addr: '0x4207fFf931024a4B9F72E7ed0452d0232993432A' } (in 4_Della_contracts.js:72)
// 03:21:54.36 <log> { Della_Owner: '0xF4346f47B8f2E2c2F1B3ef9455Dc10256A6d843B' } (in 4_Della_contracts.js:83)
// 03:21:56.65 <log> { accounts: 
//    [ '0xF4346f47B8f2E2c2F1B3ef9455Dc10256A6d843B',
//      '0x39D251f17C852a95973b2e3B68f53A6854181f32',
//      '0xA485C9a2D5eC3bA8C5cB1a7D82ab3d63C118EbeB',
//      '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
//      '0x3Efa83D06ED3D21Fe8a2C20C9A42D256f1163973',
//      '0x5CB27645a4D42919382adEBBC20B16E7d1A008b1',
//      '0xa512917B7FFF9aC7f4FB1FcCADB90C01cF2A4671',
//      '0xf302c2a27bEAAc2794Ff1A669Cc4BF8742C83567',
//      '0x4b35c7d11D53a95671554Fa0F92C26368A84e126',
//      '0x36d3B08414c930601de5dD1bd423cdd42E8F2bd6' ] } (in test1.js:27)
// /home/dave/code/ethereum/della_security_token/test/zzz.js:1
// (function (exports, require, module, __filename, __dirname) { 46:29.58 <log> 820 addr is 0x07C116Bddb76B79B194F0E8B9A625EfFff0de0DA (in 2_ERC820_deploy.js:14)
//                                                                 ^

// SyntaxError: Unexpected token :
//     at createScript (vm.js:80:10)
//     at Object.runInThisContext (vm.js:139:10)
//     at Module._compile (module.js:616:28)
//     at Object.Module._extensions..js (module.js:663:10)
//     at Module.load (module.js:565:32)
//     at tryModuleLoad (module.js:505:12)
//     at Function.Module._load (module.js:497:3)
//     at Module.require (module.js:596:17)
//     at require (internal/module.js:11:18)
//     at /home/dave/.nvm/versions/node/v8.11.1/lib/node_modules/truffle/node_modules/mocha/lib/mocha.js:231:27
//     at Array.forEach (<anonymous>)
//     at Mocha.loadFiles (/home/dave/.nvm/versions/node/v8.11.1/lib/node_modules/truffle/node_modules/mocha/lib/mocha.js:228:14)
//     at Mocha.run (/home/dave/.nvm/versions/node/v8.11.1/lib/node_modules/truffle/node_modules/mocha/lib/mocha.js:536:10)
//     at /home/dave/.nvm/versions/node/v8.11.1/lib/node_modules/truffle/build/webpack:/packages/truffle-core/lib/test.js:118:1
//     at <anonymous>
//     at process._tickDomainCallback (internal/process/next_tick.js:228:7)
// truffle(develop)> 03:21:58.26 <log> { della_owner: '0xF4346f47B8f2E2c2F1B3ef9455Dc10256A6d843B' } (in test1.js:51)
// 03:21:58.27 <log> ~~~~~~~~~   TEST    ~~~~~~~~~~~~~ (in test1.js:52)
// 03:21:58.27 <log> 0xF4346f47B8f2E2c2F1B3ef9455Dc10256A6d843B (in test1.js:66)
// 03:21:58.27 <log> 0xF4346f47B8f2E2c2F1B3ef9455Dc10256A6d843B (in test1.js:67)
// 03:21:58.60 <log> Terms_and_agreement_signed (in event_parser.js:27)
// 03:21:58.60 <log> Result {
//   '0': <BN: 5c83bdf6>,
//   '1': '0xF4346f47B8f2E2c2F1B3ef9455Dc10256A6d843B',
//   '2': 'Dave',
//   __length__: 3,
//   event_time: <BN: 5c83bdf6>,
//   fundraiser_address: '0xF4346f47B8f2E2c2F1B3ef9455Dc10256A6d843B',
//   name: 'Dave' } (in test_scenarios.js:430)
// 03:21:59.06 <log> Della_Stable_Coins_Purchased (in event_parser.js:27)
// 03:21:59.06 <log> Result {
//   '0': '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
//   '1': <BN: 2710>,
//   '2': <BN: 5af3107a4000>,
//   '3': <BN: 8ac7230489e80000>,
//   '4': <BN: 3e8>,
//   '5': <BN: 3635c9adc5dea00000>,
//   __length__: 6,
//   purchaser: '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
//   eth_price: <BN: 2710>,
//   wei_per_penny: <BN: 5af3107a4000>,
//   weiAmount: <BN: 8ac7230489e80000>,
//   tokens: <BN: 3e8>,
//   token_bits: <BN: 3635c9adc5dea00000> } (in test1.js:104)
// eth_price is 10000
// wei_per_penny is 100000000000000
// weiAmount is 10000000000000000000
// tokens is 1000
// token_bits is 1000000000000000000000
// 03:21:59.35 <log> logs length is 6 (in event_parser.js:48)
// 03:21:59.37 <log> Balance of Della_Stable_Token balance DST_purchaser (in test_scenarios.js:269)
// 03:21:59.37 <log> <BN: 3635c9adc5dea00000> (in test_scenarios.js:270)
// 03:21:59.37 <log> 1000000000000000000000 (in test_scenarios.js:271)
// 03:21:59.37 <log> 1000 (in test_scenarios.js:273)
// 03:21:59.41 <log> { escrow_address: '0x34FadFC2674d9d308Af260B40D67763e3AF4C9C2' } (in test_scenarios.js:414)
// 03:21:59.45 <log> { bene: '0xA485C9a2D5eC3bA8C5cB1a7D82ab3d63C118EbeB' } (in test_scenarios.js:417)
// 03:21:59.45 <log> { campaign_address: '0xCEa156E84e462aB2e7C32d0F01a652fCc1029A0b',
//   token_address: '0xc8274d8c85D11caE7aEE141713f54396bC2a08F7',
//   Della_Stable_Token_addr: '0x90CDc21aa774303D664bC5a33C0E3A8372878631' } (in test1.js:123)
// 03:21:59.58 <log> { tx: '0x4776bffa14ae04b02710fef95c7a3729f77fadaf9bae3de3dcc9a57f1d1809f0',
//   receipt: 
//    { transactionHash: '0x4776bffa14ae04b02710fef95c7a3729f77fadaf9bae3de3dcc9a57f1d1809f0',
//      transactionIndex: 0,
//      blockHash: '0x265dfee75f8faefbcdb5ad587a0df4b07c7dc7fc493c26f1a3cc0e96712a8818',
//      blockNumber: 593,
//      from: '0x39d251f17c852a95973b2e3b68f53a6854181f32',
//      to: '0x90cdc21aa774303d664bc5a33c0e3a8372878631',
//      gasUsed: 67406,
//      cumulativeGasUsed: 67406,
//      contractAddress: null,
//      logs: [ [Object], [Object] ],
//      status: true,
//      logsBloom: '0x00000000000000000000000000000000000000000000000000000800000000000080000000000000000000000000000000000000000000000000040000000102000000000044000000000008000000000000000000000000000000000000000000000080000000000000000000000000000000000000000001000010000010000000000000000000000000200000000000200000000000000001000200000000000000000000000000000000001000000000000000000000000000000000000000010002400000000000000000000000000000100000000000000000400000000000000000000000000000000000000000000000000000000000000000800000',
//      v: '0x1c',
//      r: '0x66e1bea44392250abd5532e1b1c01b0f984aa6cb3fc44a816a958ffc0591f35b',
//      s: '0x0771cd04824751b18dbffd20fb7351d020cdee75711f866500a806549a4a8a07',
//      rawLogs: [ [Object], [Object], [Object] ] },
//   logs: 
//    [ { logIndex: 1,
//        transactionIndex: 0,
//        transactionHash: '0x4776bffa14ae04b02710fef95c7a3729f77fadaf9bae3de3dcc9a57f1d1809f0',
//        blockHash: '0x265dfee75f8faefbcdb5ad587a0df4b07c7dc7fc493c26f1a3cc0e96712a8818',
//        blockNumber: 593,
//        address: '0x90CDc21aa774303D664bC5a33C0E3A8372878631',
//        type: 'mined',
//        id: 'log_7aa7fa64',
//        event: 'Minted',
//        args: [Object] },
//      { logIndex: 2,
//        transactionIndex: 0,
//        transactionHash: '0x4776bffa14ae04b02710fef95c7a3729f77fadaf9bae3de3dcc9a57f1d1809f0',
//        blockHash: '0x265dfee75f8faefbcdb5ad587a0df4b07c7dc7fc493c26f1a3cc0e96712a8818',
//        blockNumber: 593,
//        address: '0x90CDc21aa774303D664bC5a33C0E3A8372878631',
//        type: 'mined',
//        id: 'log_abecab8b',
//        event: 'Transfer',
//        args: [Object] } ] } (in test1.js:133)
// 03:21:59.61 <log> Balance of campaing starting tokens (in test_scenarios.js:269)
// 03:21:59.61 <log> <BN: 332ca1b67940c0000> (in test_scenarios.js:270)
// 03:21:59.61 <log> 59000000000000000000 (in test_scenarios.js:271)
// 03:21:59.61 <log> 59 (in test_scenarios.js:273)
// 03:21:59.63 <log> Balance of CHANGECOINS (in test_scenarios.js:269)
// 03:21:59.63 <log> <BN: 2b5e3af16b1880000> (in test_scenarios.js:270)
// 03:21:59.63 <log> 50000000000000000000 (in test_scenarios.js:271)
// 03:21:59.63 <log> 50 (in test_scenarios.js:273)
// 03:22:00.05 <log> Result {
//   '0': '59000000000000000000',
//   '1': '0x496e6974696174696e672043726f776473616c65207769746820746f6b656e20737570706c79',
//   '2': '0x0000000000000000000000000000000000000000',
//   '3': '0x16De1Ab8dcd929D5EedF04b92f4C59a3e570383A',
//   '4': '0xc8274d8c85D11caE7aEE141713f54396bC2a08F7',
//   amount: '59000000000000000000',
//   operatorData: '0x496e6974696174696e672043726f776473616c65207769746820746f6b656e20737570706c79',
//   _from: '0x0000000000000000000000000000000000000000',
//   _operator: '0x16De1Ab8dcd929D5EedF04b92f4C59a3e570383A',
//   msg_sender: '0xc8274d8c85D11caE7aEE141713f54396bC2a08F7' } (in test1.js:179)
// 03:22:00.05 <log> Result {
//   '0': '50000000000000000000',
//   '1': '0x736f6d6520737461626c6520746f6b656e7320666f72206368616e6765',
//   '2': '0x0000000000000000000000000000000000000000',
//   '3': '0x39D251f17C852a95973b2e3B68f53A6854181f32',
//   '4': '0x90CDc21aa774303D664bC5a33C0E3A8372878631',
//   amount: '50000000000000000000',
//   operatorData: '0x736f6d6520737461626c6520746f6b656e7320666f72206368616e6765',
//   _from: '0x0000000000000000000000000000000000000000',
//   _operator: '0x39D251f17C852a95973b2e3B68f53A6854181f32',
//   msg_sender: '0x90CDc21aa774303D664bC5a33C0E3A8372878631' } (in test1.js:179)
// 03:22:00.05 <log> Result {
//   '0': '51000000000000000000',
//   '1': null,
//   '2': '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
//   '3': '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
//   '4': '0x90CDc21aa774303D664bC5a33C0E3A8372878631',
//   amount: '51000000000000000000',
//   operatorData: null,
//   _from: '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
//   _operator: '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
//   msg_sender: '0x90CDc21aa774303D664bC5a33C0E3A8372878631' } (in test1.js:179)
// 03:22:00.09 <log> Balance of Della_Stable_Token balance one (in test_scenarios.js:269)
// 03:22:00.09 <log> <BN: 33720547fb85b40000> (in test_scenarios.js:270)
// 03:22:00.09 <log> 949000000000000000000 (in test_scenarios.js:271)
// 03:22:00.09 <log> 949 (in test_scenarios.js:273)
// 03:22:00.10 <log> Balance of campaign_tokens balance DST_PURCAHCER (in test_scenarios.js:269)
// 03:22:00.10 <log> <BN: 0> (in test_scenarios.js:270)
// 03:22:00.10 <log> 0 (in test_scenarios.js:271)
// 03:22:00.10 <log> 0 (in test_scenarios.js:273)

