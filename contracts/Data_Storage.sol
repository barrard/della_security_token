pragma solidity ^0.5.0;

import './OZ_basics/ownership/Ownable.sol';

 /**
 * @title Contract that will store data.
 */
 
contract Data_Storage is Ownable{ 

  /* Document Management ERC1643 */
  struct Doc {
    string docURI;
    bytes32 docName;
    bytes32 docHash;
    uint modified;
    uint id;
    
  }

  mapping(address=>mapping(bytes32 =>Doc)) private _token_document;
  mapping(address =>Doc[]) private _all_token_documents;
    //Sender_address, Token_address bool
  mapping(address=>mapping(address=>bool)) private _can_edit_documents_for;

  mapping(address => bool) private _can_write_data;

  /* List / count total campaigns/tokens addresses */
  uint private _tokenized_campaign_count;

  address[] private _campaign_address_list;
  address[] private _token_address_list;

  struct User_Signature{
    string name;
    string IP;
    uint time;
  }

  /* Makaging tokens mapping to campaigns */
  mapping(address=>address) private _campaign_for_token;
  mapping(address=>address) private _token_for_campaign;


/* Restricted token managment */
  mapping(address=>bool) private _terms_and_agreement_signed;
  mapping(address=>User_Signature) private _user_signature;
  mapping(address=>bool) private _enabled_campaigns;
  mapping(address=>bool) private _authorized_investors;
  mapping(address=>uint) private _can_start_campaign;
  mapping(address => mapping(address=>bool)) private _is_controller_for;
  mapping(address => address[]) private _controllers_for;




  constructor() public {
    _tokenized_campaign_count = 0;
    _can_write_data[address(this)] = true;
    _can_write_data[msg.sender] = true;

  }
/* Determine if address can edit focuments for given tokem address */
  modifier only_document_setter (address document_setter,address token_address){
    require(_can_edit_documents_for[document_setter][token_address], "Not authorized Document Manager");
    _;
  }

/* Modifier to determin if address has write access */
  modifier write_access(){
    require(_can_write_data[msg.sender], "You dont have write access");
    _;
  }


  /* Set address to have given write access to the data store */
  function set_write_access(
    address writer_address, 
    bool flag) public onlyOwner {
    _can_write_data[writer_address] = flag;
  }


  function get_tokenized_campaign_count() view public returns(uint){
    return _tokenized_campaign_count;
  }

/* Changed form can start campaign to just authorized investor */
  function is_authorized(address investor_address) view external returns(bool){
    /* ensure they signed the terms and agreement */
    require(_terms_and_agreement_signed[investor_address], "Terms and Agreement are not signed");
    require(_authorized_investors[investor_address], "Investor Not Authorized");
    return true;
  }
/* Can start campaign of specific value */
  function can_start_campaign(address investor_address, uint goal) view external returns(bool){
    /* ensure they signed the terms and agreement */
    require(_terms_and_agreement_signed[investor_address], "Terms and Agreement are not signed");
    require((_can_start_campaign[investor_address] == goal)
    &&(_can_start_campaign[investor_address] != 0), "Your not currently allowed to start a campaign");
    return true;
  }

/* Add the token and campaign addresses in storage and arrays */
  function add_token_and_campaign(address token_address, address campaign_address) public write_access{
    _campaign_address_list.push(campaign_address);
    _token_address_list.push(token_address);
    _campaign_for_token[token_address] = campaign_address;
    _token_for_campaign[campaign_address] = token_address ;
    _tokenized_campaign_count++;
    // _add_controller_for(token_address, this.owner());

  }

  function get_can_start_campaign(address investor_address) public view returns (uint){
    return _can_start_campaign[investor_address];
  }

  /* Get campaign from the array by index */
  function get_campaign(uint _index) public view returns(address){
    return _campaign_address_list[_index];
  }

  /* Get token from the array by index */
  function get_token(uint _index) public view returns(address){
    return _token_address_list[_index];
  }

  /* Get the campaign for given token */
  function get_campaign_for_token(address token_address) public view returns(address){
    return _campaign_for_token[token_address];
  }
  /* Get the token for given campaign */
  function get_token_for_campaign(address campaign_address) public view returns(address){
    return _token_for_campaign[campaign_address];
  }

  /* Set token for campaign */
  function set_token_for_campaign(address token_address, address campaign_address) public write_access{
    _token_for_campaign[campaign_address] = token_address;
  }

  /* Set token for campaign */
  function set_campaign_for_token(address campaign_address, address token_address) public write_access{
    _campaign_for_token[token_address] = campaign_address;

  }

  /* Set terms agreement signed to true, required to start a Campaign or invest*/
  function set_terms_and_agreement_signed(address investor_address, string memory name, string memory IP) public write_access{
    _terms_and_agreement_signed[investor_address] = true;
    _user_signature[investor_address] = User_Signature(name, IP, block.timestamp);
  }

  /* Get the trems agree status */
  function get_terms_and_agreement_signed(address investor_address) public view returns(bool){
    return _terms_and_agreement_signed[investor_address];
  }

  /* Set allowed to start gampaign and the goal amount */
    function set_can_start_campaign(address investor_address, uint goal) public write_access{
    _can_start_campaign[investor_address] = goal;
  }

  /* Mark investor as authorized to receive/send tokens */
  function set_authorized_investor(address investor_address, bool flag) public write_access{
    _authorized_investors[investor_address] = flag;
  }

  /* Get status of authorized investor */
  function get_authorized_investor(address investor_address) public view returns(bool){
    return _authorized_investors[investor_address];
  }

  /* Set campaign to enable token trading */
  function set_enabled_campaign(address capaign_address, bool flag) public write_access{
    _enabled_campaigns[capaign_address] = flag;
  }

  function get_enabled_campaign(address capaign_address) public view returns(bool){
    return _enabled_campaigns[capaign_address];
  }
  
}