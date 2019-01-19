pragma solidity ^0.5.0;

import './ERC777/examples/ReferenceToken.sol';

contract Della_Security_Token is ERC777ReferenceToken {

  constructor(
    string memory _name,
    string memory _symbol,
    uint256 _granularity
  )public{
    ERC777ReferenceToken(_name, _sybol, _granularity);

  }

}