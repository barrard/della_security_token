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

  address private _token_address;
  uint256 private _total_token_bits;//18 decimals, 1 token = 1*10^18 token bits
  uint256 private _wei_token_rate;
  uint private _goal_in_wei;
  address private _campaign_deployer;
  address public _Della_Stable_Token_Address;
  
  campaign_crowdsale_della_security_token_proto private _token;
  event Tokens_received_For_Change(
    uint amount,
    bytes operatorData,
    address _from,
    address _operator,
    address msg_sender
  );
  event Tokens_received_For_Tokens(
    address  token_address, address  from,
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

  event Receive_It(
    address token_address,
        address indexed operator,
        address indexed from,
        address  to,
        uint indexed amount,
        bytes userData,
        bytes operatorData);

  constructor(
    uint goal_in_wei,
    uint wei_token_rate, 
    address payable wallet, 
    uint total_token_bits,
    address token_address,
    uint time_limit,
    address campaign_deployer,
    address Della_Stable_Token_Address,
    address ERC820Registry_Address
  )
    Crowdsale(wei_token_rate, wallet, token_address)
    TimedCrowdsale(time_limit)
    RefundableCrowdsale(goal_in_wei, wallet)
    ERC820Client(ERC820Registry_Address)
    public
  {
    _Della_Stable_Token_Address = Della_Stable_Token_Address;
    _token_address = token_address;
    _total_token_bits = total_token_bits;
    _wei_token_rate = wei_token_rate;
    _goal_in_wei = goal_in_wei;
    _campaign_deployer = campaign_deployer;
    setInterfaceImplementation('ERC777TokensRecipient', address(this));
    setInterfaceImplementation('ERC777TokensSender', address(this));
    _token = campaign_crowdsale_della_security_token_proto(_token_address);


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
        (msg.sender == address(_token_address)) &&
        _operator == address(_campaign_deployer) &&
          (_from == address(0)) 
      ){
        emit Tokens_received_For_Change(
          _amount, 
          _operatorData,
           _from, 
           _operator, 
           msg.sender);
        return;
      }
      else if(/* Change minted to be returned later? */
        (msg.sender == address(_Della_Stable_Token_Address)) &&
          (_from == address(0)) 
      ){
           
      emit Tokens_received_For_Change(
          _amount, 
          _operatorData,
           _from, 
           _operator, 
           msg.sender);
        return;
      }else if(/* user wants to buy tokens for tokens */
             (msg.sender == address(_Della_Stable_Token_Address)) &&
          (_from == _operator) 
      ){
         /* divide amount buy the rate */
        require(_amount > 0, "Send more than 0 Stable tokens");
        uint campaign_token_amount = _amount.div(51).div(1 ether);
        uint refund = _amount.sub((campaign_token_amount.mul(51).mul(1 ether)));
        if(refund > 0){
          Della_stable_token_iface_for_campaign_refund token = 
          Della_stable_token_iface_for_campaign_refund(
            _Della_Stable_Token_Address);
          token.send(_from, refund, "Refunding extra tokens");
        }
        _token.send(_from, campaign_token_amount.mul(1 ether), "Campaing Token Purchased with Della Stable Tokens");
        emit Tokens_received_For_Tokens(
          msg.sender,
          _from,
          _amount,
          campaign_token_amount,
          0//refund
        );
              emit Tokens_received_For_Change(
          _amount, 
          _operatorData,
           _from, 
           _operator, 
           msg.sender);
        return;
      }else{

                 emit Tokens_received_For_Change(
          _amount, 
          _operatorData,
           _from, 
           _operator, 
           msg.sender);
        require(false, 'Cant receive tokens under these circumstances');
      }


      emit Receive_It(
        msg.sender,
        _operator,
        _from,
        _to,
        _amount,
        _userData,
        _operatorData);
  }

  function token_address() public view returns(address){
    return _token_address;
  }

  function cal_goal() public view returns (uint, uint){
    uint _cal_goal = (_total_token_bits.div(1 ether)).mul(_wei_token_rate); 
    return (_cal_goal, _goal_in_wei);
  }

  function time_limt() public view returns (uint256 start_time, uint256 end_time, uint256 time_limit){
    return (this.openingTime(), this.closingTime(), this.time_limit());

  }

}