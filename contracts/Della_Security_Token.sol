pragma solidity ^0.5.0;

import './ERC777/examples/ReferenceToken.sol';
import './OZ_basics/ownership/Ownable.sol';
contract Della_Security_Token is Ownable, ERC777ReferenceToken {

  address private _campaign_address;

  constructor(
    string memory _name,
    string memory _symbol,
    uint256 _granularity
    /* For testing only */
    ,address ERC820Registry_Address
  )
  ERC777ReferenceToken(_name, _symbol, _granularity, ERC820Registry_Address)
  public {
    

  }

    /* DELLA FUNCTIONS */
  function set_campaign_address(address campaign_address) public onlyOwner {
      _campaign_address = campaign_address;
      // emit Campaign_address_set(_campaign_address);
  }


}