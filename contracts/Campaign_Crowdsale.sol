pragma solidity ^0.5.0;

import './OZ_basics/crowdsale/distribution/RefundableCrowdsale.sol';
import './ERC820/ERC820Client.sol';

contract Della_stable_token_iface_for_campaign_refund{
      function send(address to, uint256 amount, bytes calldata userData) external;
}

contract campaign_crowdsale_della_security_token_proto{
    // function send(address to, uint256 amount) public;
    function send(address to, uint256 amount, bytes memory userData) public;
    // function mint(address _tokenHolder, uint256 _amount, bytes memory _operatorData) public;
    // function set_campaign_address(address campaign_address) public;
/*     function balanceOf(address owner) external view returns (uint256);
    function allowance(address owner, address spender) external view returns (uint256);
 */

}


contract Campaign_Crowdsale is ERC820Client, RefundableCrowdsale{
  using SafeMath for uint256;

  address private _security_token_address;
  uint256 private _total_token_bits;//18 decimals, 1 token = 1*10^18 token bits
  address private _campaign_deployer;
  address public _Della_Stable_Token_Address;
  uint public TOKEN_RATE;
  uint public TOKEN_FEE;
  uint public TOTAL_RATE;
  campaign_crowdsale_della_security_token_proto private _security_token;


  event Tokens_received_For_Tokens(
    address  token_address, 
    address  from,
          uint indexed _amount,
          uint indexed campaign_token_amount,
          uint indexed refund
        );
  event  Send_It(
        address operator,
        address indexed from,
        address indexed to,
        uint indexed amount,
        bytes userData,
        bytes operatorData); 

  event Tokens_Received(
    address msg_sender,
        address indexed operator,
        address indexed from,
        address  to,
        uint indexed amount,
        bytes userData,
        bytes operatorData);

  constructor(
    uint token_rate,
    uint token_fee,
    uint goal,//Number of della stable tokens
    address payable wallet, 
    address security_token_address,
    uint time_limit,
    address campaign_deployer,
    address Della_Stable_Token_Address,
    address ERC820Registry_Address
  )
    Crowdsale( 
      token_rate,
      wallet,
      security_token_address, 
      Della_Stable_Token_Address)
    TimedCrowdsale(time_limit)
    RefundableCrowdsale(goal, wallet)
    ERC820Client(ERC820Registry_Address)
    public
  {
    TOKEN_RATE = token_rate;
    TOKEN_FEE = token_fee;
    TOTAL_RATE = TOKEN_FEE.add(TOKEN_RATE);
    _Della_Stable_Token_Address = Della_Stable_Token_Address;
    _security_token_address = security_token_address;
    _campaign_deployer = campaign_deployer;
    setInterfaceImplementation('ERC777TokensRecipient', address(this));
    setInterfaceImplementation('ERC777TokensSender', address(this));
    _security_token = campaign_crowdsale_della_security_token_proto(security_token_address);


  }

  function tokensToSend(
    address _operator, 
    address _from, 
    address _to, 
    uint _amount,
    bytes memory _userData,
    bytes memory _operatorData) public{
      emit Send_It(
        _operator,
        _from,
        _to,
        _amount,
        _userData,
        _operatorData);
        /* Here we could go to the restricted token contract and
         use its logic to determine if this token is good to go */
  }

/* Only receive tokens from 0x0 address */
  function tokensReceived(
    address _operator, 
    address _from, 
    address _to, 
    uint _amount,
    bytes memory _userData,
    bytes memory _operatorData) public{
      /* Tokens Received should only be from the inital minting */
      // require(msg.sender == address(_Della_Stable_Token_Address), 'FUCK THIS');
      // require( ), 
      // "Only receive tokens from minting process, or Della Stable Tokens");

      if( /* Initial security tokens */
        (msg.sender == address(_security_token_address)) &&
        _operator == address(_campaign_deployer) &&
          (_from == address(0)) 
      ){
        _total_token_bits = _amount;

      // }
      // else if(/* Change minted to be returned later? */
      //   (msg.sender == address(_Della_Stable_Token_Address)) &&
      //     (_from == address(0)) 
      // ){
           



        /* user wants to buy tokens for tokens */
      }else if(        
        (msg.sender == address(_Della_Stable_Token_Address)) &&
        (_from == _operator) 
      ){
  
         _handle_tokens_for_tokens_purchase(msg.sender, _amount, _from );


        
      // }else if(
      //   /* user wants to buy tokens for eth sent to campaign */
      //     (msg.sender == address(_Della_Stable_Token_Address)) &&
      //     (_Della_Stable_Token_Address == _operator) 
      // ){
      //   /* userData holdes the address of the recipient user */
      //   address user_address = bytesToAddress(0, _userData);
      //   require(user_address !=address(0), "_userData _from_address cant be 0x");
      //   // require(false, 'bytesToAddress is working?');
      //   // require(false, 'where i want ot be....');
      //                 emit Tokens_Received(
      //   msg.sender,
      //   _operator,
      //   _from,
      //   _to,
      //   _amount,
      //   _userData,
      //   _operatorData);                   //dst         //dst amt    //user who sent eth to campaign
      //    _handle_tokens_for_tokens_purchase(msg.sender, _amount, user_address );
      
        
      }else{

    // emit Failed_TokensReceived(
    //       _amount, 
    //       _operatorData,
    //        _from, 
    //        _operator, 
    //        msg.sender);
        require(false, 'Cant receive tokens under these circumstances');
      }


      emit Tokens_Received(
        msg.sender,
        _operator,
        _from,
        _to,
        _amount,
        _userData,
        _operatorData);
  }

  function token_address() public view returns(address){
    return _security_token_address;
  }

  // function cal_goal() public view returns (uint, uint){
  //   uint _cal_goal = (_total_token_bits.div(1 ether)).mul(_wei_token_rate); 
  //   return (_cal_goal, _goal_in_wei);
  // }

  function time_limt() public view returns (uint256 start_time, uint256 end_time, uint256 time_limit){
    return (this.openingTime(), this.closingTime(), this.time_limit());

  }

  function numDigits(uint number) internal pure returns (uint) {
    uint digits = 0;
    //if (number < 0) digits = 1; // enable this line if '-' counts as a digit
    while (number != 0) {
        number /= 10;
        digits++;
    }
    //depending on the rate 51021, is it 510.21 or 51.201
    // sig_fig = 3;//510.21
    uint sig_fig = 2;//51.021
    return 10**(digits-sig_fig);
}

  function _handle_tokens_for_tokens_purchase(
    address msg_sender, 
    uint _amount, 
    address _from ) internal {
      /* divide amount buy the rate */
      require(_from != address(0), "_from cannot be 0x..");
    require(_amount > 0, "Send more than 0 Stable tokens");
    
    uint campaign_token_amount = (_amount.div(1 ether)).div(TOTAL_RATE);
    uint refund = _amount.sub((campaign_token_amount.mul(1 ether).mul(TOTAL_RATE)));
    if(refund > 0){
      Della_stable_token_iface_for_campaign_refund token = 
      Della_stable_token_iface_for_campaign_refund(
        _Della_Stable_Token_Address);
      token.send(_from, refund, "Refunding extra tokens");
    }
    uint token_fee = campaign_token_amount.mul(TOKEN_FEE).mul(1 ether);
    _security_token.send(_from, campaign_token_amount.mul(1 ether), "Campaing Token Purchased with Della Stable Tokens");
    _inc_stable_tokens_raised((_amount.sub(refund)).sub(token_fee).div(1 ether)); 
    super._postValidatePurchase(_from, (_amount.sub(refund)).sub(token_fee));
    emit Tokens_received_For_Tokens(
      msg_sender,
      _from,
      (_amount.sub(refund)).sub(token_fee),
      token_fee,
      refund//refund
    );
  }



    // function bytesToAddress(uint _offst, bytes memory _input) internal pure returns (address _output) {
        
    //     assembly {
    //         _output := mload(add(_input, _offst))
    //     }
    // } 

}