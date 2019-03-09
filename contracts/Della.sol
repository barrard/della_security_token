pragma solidity ^0.5.0;

import './OZ_basics/ownership/Ownable.sol';
import './ERC820/ERC820Client.sol';


contract Campaign_Deployer_interface{
  function create_campaign(
    uint goal, address payable wallet, uint time_limit
  ) public returns (address, address){}
}

interface Data_Storage_Contract{
  function add_token_and_campaign(address token_address, address campaign_address) external;
  function get_terms_and_agreement_signed(address investor_address) external view returns(bool);
  function set_terms_and_agreement_signed(address investor_address, string calldata name, string calldata IP) external;
  function is_authorized(address investor_address) view external returns(bool);
  function can_start_campaign(address fundraiser_address, uint goal) view external returns(bool);
  function get_authorized_investor(address investor_address) external view returns(bool);
  function set_authorized_investor(address investor_address, bool flag) external;
  function get_campaign_for_token(address token_address) external view returns(address);
  function set_can_start_campaign(address investor_address, uint goal) external;
  function get_can_start_campaign(address investor_address) view external returns (uint);
}

contract Della_campaign {
  function finalized() public view returns (bool);
  function goalReached() public view returns (bool);



}

contract della1400_token_iface{
  function controllerTransfer(address _from, address _to, uint256 _value, bytes calldata _data, bytes calldata _operatorData) external;
  function setDocument(
        bytes32 _name, 
        string calldata _uri, 
        bytes32 _documentHash) 
        external;
}

contract Della is ERC820Client, Ownable {

  address private _campaign_deployer_address;
  address private _data_storage_address;


  //  EVENTS
  /* Event emited when user is allowed to make a cmapaign */
  event Investor_Can_Start_Campaign(
    address indexed fundraiser_address,
    uint indexed goal
  );

/* Emit an event when the Campaigns is deployed */
  event Campaign_Deployed(
    address indexed campaign_address,
    address indexed token_address,
    address indexed wallet_address
  );

  // event Approved_fundraiser(
  //     uint256 event_time,
  //     address indexed fundraiser_address); 
      
  event Terms_and_agreement_signed(
    uint256 event_time,
    address indexed fundraiser_address,
    string name
  );
  event Investor_Authorized(address indexed investor);
  event Receive_It(
    address indexed operator,
    address indexed from,
    address  to,
    uint indexed amount,
    bytes userData,
    bytes operatorData);

  constructor(address ERC820Registry_Address)
    ERC820Client(ERC820Registry_Address)
  public {
    setInterfaceImplementation('ERC777TokensRecipient', address(this));
    setInterfaceImplementation('ERC777TokensSender', address(this));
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
      require(_from == address(0), "Only receive tokens from minting process, i.e. _From address 0x0");

      emit Receive_It(
        _operator,
        _from,
        _to,
        _amount,
        _userData,
        _operatorData);
  }



  //keep track of campaign count/ID //TODO

/* Function to make Campaigns */
/* Goal in USD */
/* Wallet address who receives completed fundraise */
/* Time limit in seconds */
  function make_tokenized_campaign(

      uint goal, //USD i.e. 500000
      uint time_limit//TODO this should be pre set and not an arg
    ) public {
      /*  Verify user can start a campaign by cheching the sata store */
      Data_Storage_Contract data_storage = Data_Storage_Contract(_data_storage_address);
      require(data_storage.can_start_campaign(msg.sender, goal), "Your not yet authorized");
      data_storage.set_can_start_campaign(msg.sender, 0);
      address token_address;
      address campaign_address;
      /* Create instance of deployer */
      Campaign_Deployer_interface deployer = Campaign_Deployer_interface(_campaign_deployer_address);
      /* Execute create campaign function with the goal, payable wallet address and time limit*/
      (campaign_address, token_address) = deployer.create_campaign(goal, msg.sender, time_limit);
      /* Write to data storage the token and campaign addess */
      data_storage.add_token_and_campaign(token_address, campaign_address);
      /* Emit the event Campaign Deployed with the new addresses */
      emit Campaign_Deployed(
        address(campaign_address), address(token_address), address(msg.sender)
      );
      
    }

/* Set address for the data store */
  function set_data_storage_address(address data_storage_address) public onlyOwner{
    _data_storage_address = data_storage_address;
  }

  /* Sets addres of the campaign Deployer */
  function set_crowdsale_deployer_address(address campaign_deployer_address) public onlyOwner{
    _campaign_deployer_address = campaign_deployer_address;
  }

/* Lets users sign terms and agreement, saved on the data store */
  function sign_terms_and_agreement(string memory name, string memory IP) public {
    Data_Storage_Contract data_storage = Data_Storage_Contract(_data_storage_address);
    bool flag = data_storage.get_terms_and_agreement_signed(msg.sender);
    require(!flag, "You already Signed Terms and agreement" );
    data_storage.set_terms_and_agreement_signed(msg.sender, name, IP);
    emit Terms_and_agreement_signed(
      block.timestamp,
      msg.sender,
      name);
  }

  /* Check data store if user has signed terms and agreement */
  function has_signed_terms_and_agreement(address user_address) public view returns (bool){
    Data_Storage_Contract data_storage = Data_Storage_Contract(_data_storage_address);
    bool flag = data_storage.get_terms_and_agreement_signed(user_address);
    return flag;

  }

    /* Set can start campaign for goal amount on data store */
  function get_can_start_campaign(address investor_address) public view returns (uint) {
    Data_Storage_Contract data_storage = Data_Storage_Contract(_data_storage_address);
    return data_storage.get_can_start_campaign(investor_address);
  }


  /* Set can start campaign for goal amount on data store */
  function set_can_start_campaign(address investor_address, uint goal) public onlyOwner {
    Data_Storage_Contract data_storage = Data_Storage_Contract(_data_storage_address);
    data_storage.set_can_start_campaign(investor_address, goal);
    if(goal == 0) return;
    emit Investor_Can_Start_Campaign(investor_address, goal);
  }

  /* Set authenticated users, recorded on data store */
  function set_authorized_investor(address investor_address, bool flag) public onlyOwner {
    Data_Storage_Contract data_storage = Data_Storage_Contract(_data_storage_address);
    data_storage.set_authorized_investor(investor_address, flag);
    emit Investor_Authorized(investor_address);
  }

  function is_authorized_investor(address investor_address)
    public view returns(bool){
      /* check the data storage */
      Data_Storage_Contract data_storage = Data_Storage_Contract(_data_storage_address);
      bool flag = data_storage.get_authorized_investor(investor_address);
      return flag;
  }

  function campaign_is_tradeable(address token_address, address _from) public view returns (bool){
    Data_Storage_Contract data_storage = Data_Storage_Contract(_data_storage_address);
    /* Check is this token is being sent FROM the campaign, allow transfer from campaign */
    address campaign_address = data_storage.get_campaign_for_token(token_address);
    if(_from == campaign_address)return true;
    /* Check is the campaign is complete */
    Della_campaign campaign = Della_campaign(campaign_address);
    if(campaign.finalized() && campaign.goalReached()) return true;
    return false;

  }

  function controlled_transfer(
    address token_address, 
    address from, 
    address to, 
    uint value, 
    bytes memory _operatorData) 
    public onlyOwner {
      require(value !=0, "Why bother sending 0 tokens");
    della1400_token_iface token = della1400_token_iface(token_address);
    token.controllerTransfer(from,  to,  value,  "", _operatorData);

  }

  function setDocument(
    address token_address,
    bytes32 _name, 
    string memory _uri, 
    bytes32 _documentHash
    )onlyOwner public {
      della1400_token_iface token = della1400_token_iface(token_address);
      token.setDocument(_name,_uri,_documentHash);

    }


}