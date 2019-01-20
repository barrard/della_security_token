pragma solidity ^0.5.0;

import './OZ_basics/crowdsale/distribution/RefundableCrowdsale.sol';

contract Campaign_Crowdsale is RefundableCrowdsale{
  using SafeMath for uint256;

  address private _token_address;
  uint256 private _total_token_bits;//18 decimals, 1 token = 1*10^18 token bits
  uint256 private _wei_token_rate;
  uint private _goal_in_wei;
  address private _campaign_deployer;
  CS_ERC777Token private _token;

  constructor(
    uint goal_in_wei,
    uint wei_token_rate, 
    address payable wallet, 
    uint total_token_bits,
    address token_address,
    uint time_limit,
    address campaign_deployer
  )
    Crowdsale(wei_token_rate, wallet, token_address)
    RefundableCrowdsale(goal_in_wei)
    TimedCrowdsale(time_limit)
    public
  {

    _token_address = token_address;
    _total_token_bits = total_token_bits;
    _wei_token_rate = wei_token_rate;
    _goal_in_wei = goal_in_wei;
    _campaign_deployer = campaign_deployer;

    // _token = CS_ERC777Token(token_address);
    /* Tell token the campaign address */
    // _token.set_campaign_address(address(this));
    /* Mint the totalSupply */
    // _token.mint(address(this), total_token_bits, "Initial Total Supply of Tokens");

  }

  function tokenFallback(address _from, uint256 _to, bytes memory _bytes) public returns(bool){
    //msg.sender should be the token address
    require(msg.sender == address(this.token()), "ERC223 is niiice!");
    require(_from == _campaign_deployer, "I only want tokens from the token contract");
    return true;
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