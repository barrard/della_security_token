46:29.58 <log> 820 addr is 0x07C116Bddb76B79B194F0E8B9A625EfFff0de0DA (in 2_ERC820_deploy.js:14)
17:46:31.75 <log> Della_Stable_Token_inst addr is 0x21136a2eb8148b4B3A00de77Fc85a6d9e0007B5d (in 4_Della_contracts.js:37)
17:46:32.27 <log> { Eth_price_Oracle_addr: '0xf299f1b6816276bBD606A51f32df93741970ea2f' } (in 4_Della_contracts.js:67)
17:46:32.27 <log> { Della_addr: '0x21ed67B252368E89C1b3D2abC0D2a0baE7213333' } (in 4_Della_contracts.js:68)
17:46:32.27 <log> { Campaign_Deployer_addr: '0x1682f5E22104cf8Bf7b51ee343Adc13207Eaab62' } (in 4_Della_contracts.js:69)
17:46:32.27 <log> { Token_Creator_addr: '0x2689Ad56c429ff2291b781834BA111F08EaF3cDA' } (in 4_Della_contracts.js:70)
17:46:32.27 <log> { Data_Storage_addr: '0x41754AE8cdEab1D298D4F5c385D1dA8ad6556e35' } (in 4_Della_contracts.js:72)
17:46:32.47 <log> { Della_Owner: '0xF4346f47B8f2E2c2F1B3ef9455Dc10256A6d843B' } (in 4_Della_contracts.js:83)
17:46:34.82 <log> { accounts: 
   [ '0xF4346f47B8f2E2c2F1B3ef9455Dc10256A6d843B',
     '0x39D251f17C852a95973b2e3B68f53A6854181f32',
     '0xA485C9a2D5eC3bA8C5cB1a7D82ab3d63C118EbeB',
     '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
     '0x3Efa83D06ED3D21Fe8a2C20C9A42D256f1163973',
     '0x5CB27645a4D42919382adEBBC20B16E7d1A008b1',
     '0xa512917B7FFF9aC7f4FB1FcCADB90C01cF2A4671',
     '0xf302c2a27bEAAc2794Ff1A669Cc4BF8742C83567',
     '0x4b35c7d11D53a95671554Fa0F92C26368A84e126',
     '0x36d3B08414c930601de5dD1bd423cdd42E8F2bd6' ] } (in test1.js:27)


  0 passing (0ms)

truffle(develop)> 17:46:36.13 <log> { della_owner: '0xF4346f47B8f2E2c2F1B3ef9455Dc10256A6d843B' } (in test1.js:51)
17:46:36.13 <log> ~~~~~~~~~   TEST    ~~~~~~~~~~~~~ (in test1.js:52)
17:46:36.13 <log> 0xF4346f47B8f2E2c2F1B3ef9455Dc10256A6d843B (in test1.js:66)
17:46:36.13 <log> 0xF4346f47B8f2E2c2F1B3ef9455Dc10256A6d843B (in test1.js:67)
17:46:36.48 <log> Terms_and_agreement_signed (in event_parser.js:27)
17:46:36.49 <log> Result {
  '0': <BN: 5c83371c>,
  '1': '0xF4346f47B8f2E2c2F1B3ef9455Dc10256A6d843B',
  '2': 'Dave',
  __length__: 3,
  event_time: <BN: 5c83371c>,
  fundraiser_address: '0xF4346f47B8f2E2c2F1B3ef9455Dc10256A6d843B',
  name: 'Dave' } (in test_scenarios.js:428)
17:46:36.87 <log> { buy_DST_receipt: 
   { tx: '0x1fc13201d7c48bf7d2f4b4447b1c51811cafe29b81cb15c2eeb8264418a42343',
     receipt: 
      { transactionHash: '0x1fc13201d7c48bf7d2f4b4447b1c51811cafe29b81cb15c2eeb8264418a42343',
        transactionIndex: 0,
        blockHash: '0x26011b4c125e49f817006a7392539867775a7f7ccd34cc666fd1620f0e8e9c95',
        blockNumber: 150,
        from: '0xdde00ba1a507a39c7a449602cd948fe78ea68bb5',
        to: '0x21136a2eb8148b4b3a00de77fc85a6d9e0007b5d',
        gasUsed: 105648,
        cumulativeGasUsed: 105648,
        contractAddress: null,
        logs: [Array],
        status: true,
        logsBloom: '0x00000000008000000000000000000000400000000000000000000000000000008080000000000400000000000000000000000000000000000000002000000002000000000004200000000008000000000000000000000000000000000000000000000000000000000000000000004000000000000000000401000010000010000000000000000000080000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000010002000000800000000000000000000000000000000000000000000000000000000000040000000000000000000000000000001000000000000000000000',
        v: '0x1c',
        r: '0xfc2e4b055e4a6d3a2e68073af93a6208ecec56dce53208e68dd7ab2ca05618f0',
        s: '0x2ca506b3d1e5388d9bf62aa044851be9199549cc7d9530d3f2d08984eaa1f111',
        rawLogs: [Array] },
     logs: [ [Object], [Object], [Object] ] } } (in test1.js:92)
[ { logIndex: 0,
    transactionIndex: 0,
    transactionHash: '0x1fc13201d7c48bf7d2f4b4447b1c51811cafe29b81cb15c2eeb8264418a42343',
    blockHash: '0x26011b4c125e49f817006a7392539867775a7f7ccd34cc666fd1620f0e8e9c95',
    blockNumber: 150,
    address: '0x21136a2eb8148b4B3A00de77Fc85a6d9e0007B5d',
    type: 'mined',
    id: 'log_369caa92',
    event: 'Minted',
    args: 
     Result {
       '0': '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
       '1': '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
       '2': <BN: 3635c9adc5dea00000>,
       '3': null,
       __length__: 4,
       operator: '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
       to: '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
       amount: <BN: 3635c9adc5dea00000>,
       operatorData: null } },
  { logIndex: 1,
    transactionIndex: 0,
    transactionHash: '0x1fc13201d7c48bf7d2f4b4447b1c51811cafe29b81cb15c2eeb8264418a42343',
    blockHash: '0x26011b4c125e49f817006a7392539867775a7f7ccd34cc666fd1620f0e8e9c95',
    blockNumber: 150,
    address: '0x21136a2eb8148b4B3A00de77Fc85a6d9e0007B5d',
    type: 'mined',
    id: 'log_e337aeac',
    event: 'Transfer',
    args: 
     Result {
       '0': '0x0000000000000000000000000000000000000000',
       '1': '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
       '2': <BN: 3635c9adc5dea00000>,
       __length__: 3,
       from: '0x0000000000000000000000000000000000000000',
       to: '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
       amount: <BN: 3635c9adc5dea00000> } },
  { logIndex: 2,
    transactionIndex: 0,
    transactionHash: '0x1fc13201d7c48bf7d2f4b4447b1c51811cafe29b81cb15c2eeb8264418a42343',
    blockHash: '0x26011b4c125e49f817006a7392539867775a7f7ccd34cc666fd1620f0e8e9c95',
    blockNumber: 150,
    address: '0x21136a2eb8148b4B3A00de77Fc85a6d9e0007B5d',
    type: 'mined',
    id: 'log_ff32657d',
    event: 'Della_Stable_Coins_Purchased',
    args: 
     Result {
       '0': '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
       '1': <BN: 2710>,
       '2': <BN: 5af3107a4000>,
       '3': <BN: 8ac7230489e80000>,
       '4': <BN: 3e8>,
       '5': <BN: 3635c9adc5dea00000>,
       __length__: 6,
       purchaser: '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
       eth_price: <BN: 2710>,
       wei_per_penny: <BN: 5af3107a4000>,
       weiAmount: <BN: 8ac7230489e80000>,
       tokens: <BN: 3e8>,
       token_bits: <BN: 3635c9adc5dea00000> } } ]
17:46:36.87 <log> Della_Stable_Coins_Purchased (in event_parser.js:27)
17:46:36.87 <log> Result {
  '0': '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
  '1': <BN: 2710>,
  '2': <BN: 5af3107a4000>,
  '3': <BN: 8ac7230489e80000>,
  '4': <BN: 3e8>,
  '5': <BN: 3635c9adc5dea00000>,
  __length__: 6,
  purchaser: '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
  eth_price: <BN: 2710>,
  wei_per_penny: <BN: 5af3107a4000>,
  weiAmount: <BN: 8ac7230489e80000>,
  tokens: <BN: 3e8>,
  token_bits: <BN: 3635c9adc5dea00000> } (in test1.js:98)
eth_price is 10000
wei_per_penny is 100000000000000
weiAmount is 10000000000000000000
tokens is 1000
token_bits is 1000000000000000000000
17:46:37.23 <log> logs length is 6 (in event_parser.js:48)
17:46:37.23 <log> Balance of Della_Stable_Token balance one (in test_scenarios.js:267)
17:46:37.23 <log> <BN: 3635c9adc5dea00000> (in test_scenarios.js:268)
17:46:37.23 <log> 1000000000000000000000 (in test_scenarios.js:269)
17:46:37.23 <log> 1000 (in test_scenarios.js:271)
17:46:37.28 <log> { escrow_address: '0x3759d381395d01aa3ff51B0699133aB7dB2504EE' } (in test_scenarios.js:412)
17:46:37.31 <log> { bene: '0xA485C9a2D5eC3bA8C5cB1a7D82ab3d63C118EbeB' } (in test_scenarios.js:415)
17:46:37.52 <log> { Tokens_received_For_Tokens: 
   [ { logIndex: 0,
       transactionIndex: 0,
       transactionHash: '0x8eba3b10d6f1a51a7625c4b8774ddad7523fda68acc58cffcdf1f9262da913f8',
       blockHash: '0x0beaa59486a29a0fe3c7eb0c469083003b0a02ad8a0d0c6e453fd08d54b99cda',
       blockNumber: 152,
       address: '0x005D4DBF44507aAe487d1F49f4C969de40185f84',
       type: 'mined',
       id: 'log_6bead569',
       returnValues: [Object],
       event: 'Tokens_received_For_Tokens',
       signature: '0x06a8d1b0203b09ab15ec4f0983834c7d1782d800ecebd1b430b9a83e038ea207',
       raw: [Object],
       args: [Object] } ] } (in test1.js:155)
17:46:37.52 <log> Result {
  '0': '0x21136a2eb8148b4B3A00de77Fc85a6d9e0007B5d',
  '1': '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
  '2': '521000000000000000000',
  '3': '1',
  '4': '10000000000000000000',
  token_address: '0x21136a2eb8148b4B3A00de77Fc85a6d9e0007B5d',
  from: '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
  _amount: '521000000000000000000',
  campaign_token_amount: '1',
  refund: '10000000000000000000' } (in test1.js:156)
17:46:37.64 <log> { Receive_It_event: 
   [ { logIndex: 12,
       transactionIndex: 0,
       transactionHash: '0x05bac22474501c4bbbf1e69ae2c11e574867d4f4966de86000e507a9b4724f39',
       blockHash: '0x034d6421e930971a4626b03092a1a721c10564b357482cdc92ec3dba61ac7165',
       blockNumber: 151,
       address: '0x005D4DBF44507aAe487d1F49f4C969de40185f84',
       type: 'mined',
       id: 'log_3f158582',
       returnValues: [Object],
       event: 'Receive_It',
       signature: '0x8a41b1ab7ccb0e562818824db463becc17406b7ba9bc95bdfb9f70bc747f806b',
       raw: [Object],
       args: [Object] },
     { logIndex: 1,
       transactionIndex: 0,
       transactionHash: '0x8eba3b10d6f1a51a7625c4b8774ddad7523fda68acc58cffcdf1f9262da913f8',
       blockHash: '0x0beaa59486a29a0fe3c7eb0c469083003b0a02ad8a0d0c6e453fd08d54b99cda',
       blockNumber: 152,
       address: '0x005D4DBF44507aAe487d1F49f4C969de40185f84',
       type: 'mined',
       id: 'log_d3af9465',
       returnValues: [Object],
       event: 'Receive_It',
       signature: '0x8a41b1ab7ccb0e562818824db463becc17406b7ba9bc95bdfb9f70bc747f806b',
       raw: [Object],
       args: [Object] } ] } (in test1.js:165)
17:46:37.64 <log> Result {
  '0': '0xB223F0CBa47955aAD290F57eB74cb44D63b18C8E',
  '1': '0x1682f5E22104cf8Bf7b51ee343Adc13207Eaab62',
  '2': '0x0000000000000000000000000000000000000000',
  '3': '0x005D4DBF44507aAe487d1F49f4C969de40185f84',
  '4': '98000000000000000000',
  '5': null,
  '6': '0x496e6974696174696e672043726f776473616c65207769746820746f6b656e20737570706c79',
  token_address: '0xB223F0CBa47955aAD290F57eB74cb44D63b18C8E',
  operator: '0x1682f5E22104cf8Bf7b51ee343Adc13207Eaab62',
  from: '0x0000000000000000000000000000000000000000',
  to: '0x005D4DBF44507aAe487d1F49f4C969de40185f84',
  amount: '98000000000000000000',
  userData: null,
  operatorData: '0x496e6974696174696e672043726f776473616c65207769746820746f6b656e20737570706c79' } (in test1.js:166)
17:46:37.64 <log> Result {
  '0': '0x21136a2eb8148b4B3A00de77Fc85a6d9e0007B5d',
  '1': '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
  '2': '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
  '3': '0x005D4DBF44507aAe487d1F49f4C969de40185f84',
  '4': '521000000000000000000',
  '5': '0x49204c494b452042555920544f4b454e53',
  '6': null,
  token_address: '0x21136a2eb8148b4B3A00de77Fc85a6d9e0007B5d',
  operator: '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
  from: '0xDde00bA1a507a39c7A449602CD948fe78ea68Bb5',
  to: '0x005D4DBF44507aAe487d1F49f4C969de40185f84',
  amount: '521000000000000000000',
  userData: '0x49204c494b452042555920544f4b454e53',
  operatorData: null } (in test1.js:167)
17:46:37.67 <log> Balance of Della_Stable_Token balance one (in test_scenarios.js:267)
17:46:37.67 <log> <BN: 19f775da26341c0000> (in test_scenarios.js:268)
17:46:37.67 <log> 479000000000000000000 (in test_scenarios.js:269)
17:46:37.67 <log> 479 (in test_scenarios.js:271)
17:46:37.68 <log> Balance of campaign_tokens balance DST_PURCAHCER (in test_scenarios.js:267)
17:46:37.68 <log> <BN: 0> (in test_scenarios.js:268)
17:46:37.68 <log> 0 (in test_scenarios.js:269)
17:46:37.68 <log> 0 (in test_scenarios.js:271)

