pragma solidity ^0.5.0;

import "./Campaign_Crowdsale.sol";
import './Eth_price_Oracle.sol';
import './OZ_basics/ownership/Ownable.sol';
import './OZ_basics/math/SafeMath.sol';
// import './Della_Security_Token.sol';

contract Token_creator_iface {
    function create_token(    
    string memory _name,
    string memory _symbol,
    uint256 _granularity
    /* For testing only */
    ,address ERC820Registry_Address) public returns(address);
}
/* Campaign Deployer token prototype */
contract CD_Della_Token_iface{
  function issue(address _tokenHolder, uint256 _amount, bytes memory _operatorData) public;
  function transferOwnership(address newOwner) public;
  function mint(address _tokenHolder, uint256 _amount, bytes memory _operatorData) public;

}

contract Campaign_Deployer is Ownable {
  using SafeMath for uint256;

  // Crowdsale _new_campaign;
  // ERC20 _token;
  //must divide this by 100 at some point
  // uint TOKEN_RATE= 50;// Price in pennies of tokens in della stable tokens
  uint public TOKEN_RATE = 500;
  uint public TAX_RATE = 10;
  address private _Eth_price_Oracle_address;
  address private _della_address;
  address private _resitricted_token_service_address;
  address private _token_creator;

  address public Della_Stable_Token_Address;
  uint private campaign_count;
  /* FOR TESTING ONLY */
  address public ERC820Registry_Address;

  
  constructor(
    address della_address, 
    address Della_Stable_Token, 
    address registry_address ) public {
      campaign_count = 0; 
      Della_Stable_Token_Address = Della_Stable_Token; 
      ERC820Registry_Address = registry_address;
      _della_address = della_address;
    
  }


  // event token_cal(
  //   uint indexed goal_in_wei,
  //   uint indexed rate,
  //   uint indexed total_token_bits, 
  //   uint della_tokens
  // );

  modifier only_della(){
    require(msg.sender == _della_address, "Only Della may call this function");
    _;
  }

  function set_token_rate(uint rate) public onlyOwner {
    TOKEN_RATE = rate;
  }
  function set_tax_rate(uint tax_rate) public onlyOwner {
    TAX_RATE = tax_rate;
  }

  function get_campaign_count() public view returns(uint){
    return campaign_count;
  }
  function set_restricted_token_address(address resitricted_token_service_address) public onlyOwner {
    _resitricted_token_service_address = resitricted_token_service_address;
  }

  function set_token_creator_address(address token_creator) public onlyOwner {
    _token_creator = token_creator;
  }

  function set_oracle_address(address oracle_address) public onlyOwner{
    _Eth_price_Oracle_address = oracle_address;
  }
  function get_oracle_address() public view returns (address){
    return _Eth_price_Oracle_address;
  }

  function _create_token() internal returns(address){
    Token_creator_iface tc = Token_creator_iface(_token_creator);  /* FOR TESTING ONLY */
    address token_addr = tc.create_token("Della", "DLA", 10**18, ERC820Registry_Address);

    // Della_Security_Token _Della_Security_Token = new Della_Security_Token("Della", "DLA", 18, ERC820Registry_Address);
    return address(token_addr);
  }


  function _calculate_token_supply_and_rate( uint _goal_usd) 
    public view returns(uint) {
      uint total_tokens = (_goal_usd.div(TOKEN_RATE)).mul(1 ether);//total tokens to create

      /* INITIAL TOKEN SUPPLY */
      // uint total_token_bits = total_tokens.mul(1 ether);
      // uint total_token_bits_with_tax = total_token_bits.mul(102).div(100);
      // uint Della_tokens = total_token_bits_with_tax.sub(total_token_bits);

      /* Minus Dellas cut from the total, and calculate new Rate, should be > $500 */
      // uint total_tokens_minus_della_tax = total_token_bits.sub(Della_tokens);
      // require(total_token_bits.sub(Della_tokens) == total_tokens_minus_della_tax, "We got a math error");

      // Della_tokens = ceil(Della_tokens, 1 ether);
      total_tokens = ceil(total_tokens, 1 ether);
                                    //rate precision is 10000
      // uint RATE_WITH_TAX = _goal_usd.mul(1000000).div(total_tokens_minus_della_tax.div(1 ether));
      // RATE_WITH_TAX = ceil(RATE_WITH_TAX, 1000);
      // uint RATE_WITH_TAX = 51021; 
      // total_token_bits = total_tokens_minus_della_tax.add(Della_tokens);

      // uint goal_in_wei = (total_tokens_minus_della_tax.div(1 ether)).mul(rate);

      return ( total_tokens );

  }


  function create_campaign(
    uint goal, //USD i.e. 500000
    address payable wallet, 
    uint time_limit
    //may also need bytes32 data, tell token to register with ERC820
  )
    public only_della returns (address, address){
      // uint goal_in_pennies;
      uint total_tokens;//goal / tokens rate ($500 per token)

//No longer need to calculate rates....  Switching to Della Stable Tolens
      (total_tokens)
       = _calculate_token_supply_and_rate(goal);
      //    emit token_cal(goal_in_wei, wei_token_rate, campaign_tokens, della_tokens);

    /* Create the new token for the new campaign */
    address Della_Security_Token_address = _create_token();
    /* Make local instance of the token */
    CD_Della_Token_iface token = CD_Della_Token_iface(Della_Security_Token_address);

    /* Create new Campaign */
    Campaign_Crowdsale  new_campaign = new Campaign_Crowdsale(
      TOKEN_RATE,//Token rate has a setter
      TAX_RATE,//the rate Della makes
      goal,//number of della stable tokens
      wallet,
       Della_Security_Token_address,
      time_limit,
      address(this),
      Della_Stable_Token_Address,
      /* FOR TESTING ONLY */
      ERC820Registry_Address
    );

    /* Mint the tokems for the new campaign */
    token.issue(address(new_campaign), total_tokens,  "Initiating Crowdsale with token supply");
    /* Transfer ownership of tokens to the new campaign */
    token.transferOwnership(address(new_campaign));


    // Della_Security_Token.set_campaign_address(address(new_campaign));
    // new_campaign.transferOwnership(msg.sender);
    // emit Event_String("Hello World", true, 12312);
    campaign_count++;

    return (address(new_campaign), Della_Security_Token_address);
  }

  function ceil(uint a, uint m) public pure returns (uint ) {
      return ((a + m - 1) / m) * m;
  }

}