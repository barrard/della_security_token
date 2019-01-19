pragma solidity ^0.5.0;

import "./ERC820/ERC820Client.sol";

contract MyC is ERC820Client {
  uint num = 0;

  constructor(address erc820_addr) 
    public
    ERC820Client(erc820_addr)
  {

  }
}