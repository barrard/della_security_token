
pragma solidity ^0.5.0;

/// @title Della stable coin w/ERC777 and 820
/// @author Jordi Baylina, Jacques Dafflon
/// @dev This token contract's goal is to give an example implementation
///  of ERC777 with ERC20 compatible.
///  This contract does not define any standard, but can be taken as a reference
///  implementation in case of any ambiguity into the standard

import "./ERC820/ERC820Client.sol";
import "./OZ_basics/ownership/Ownable.sol";
import "./OZ_basics/math/SafeMath.sol";
import "./OZ_basics/utils/ReentrancyGuard.sol";

// import "../IERC20Token.sol";
// import "../IERC777Token.sol";
import "./ERC777/ERC777TokensSender.sol";
import "./ERC777/ERC777TokensRecipient.sol";

contract Eth_Price_Oracle_iface {
    function get_eth_price() public view returns (uint, uint, string memory);
}



contract Della_Stable_Token is Ownable, ReentrancyGuard,  ERC820Client {
    using SafeMath for uint256;

    string private mName;
    string private mSymbol;
    uint256 private mGranularity;
    uint256 private mTotalSupply;
    uint public _weiRaised;

    Eth_Price_Oracle_iface eth_price_oracle;


    bool private mErc20compatible;

    mapping(address => uint) private mBalances;
    mapping(address => mapping(address => bool)) private mAuthorized;
    mapping(address => mapping(address => uint256)) private mAllowed;

    event Della_Stable_Coins_Purchased(
        address indexed purchaser, 
        uint eth_price,
        uint wei_per_penny,
        uint256 weiAmount, 
        uint256 tokens,
        uint256 token_bits,
        uint refund,
        uint total_spent_on_tokens
);
 
    event Transfer(address indexed from, address indexed to, uint256 indexed amount);
    event Approval(address indexed owner, address indexed spender, uint256 indexed amount);

    event Sent(
        address indexed operator,
        address indexed from,
        address indexed to,
        uint256 amount,
        bytes userData,
        bytes operatorData
    ); // solhint-disable-next-line separate-by-one-line-in-contract
    event Minted(address indexed operator, address indexed to, uint256 indexed amount, bytes operatorData);
    event Burned(address indexed operator, address indexed from, uint256 indexed amount, bytes userData, bytes operatorData);
    event AuthorizedOperator(address indexed operator, address indexed tokenHolder);
    event RevokedOperator(address indexed operator, address indexed tokenHolder);


    /* -- Constructor -- */
    //
    /// @notice Constructor to create a ReferenceToken
    /// @param Eth_Price_Oracle_address Address to get Eth Price
    /// @param ERC820Registry_Address ERC820 adddress used for testing only.
    constructor(
        // string memory _name,
        // string memory _symbol,
        // uint256 _granularity,
        address Eth_Price_Oracle_address,

        /* for testing only */
        address ERC820Registry_Address
    )
        ERC820Client(ERC820Registry_Address)
        public
    {
        mName = "Della Stable Token";
        mSymbol = "DST";
        mTotalSupply = 0;
        mErc20compatible = true;
        // require(_granularity >= 1, "Granularity must be > 1");
        mGranularity = 10**2;
        _weiRaised = 0;

        eth_price_oracle = Eth_Price_Oracle_iface(Eth_Price_Oracle_address);
        
        setInterfaceImplementation("ERC20Token", address(this));
        setInterfaceImplementation("ERC777Token", address(this));
        // setInterfaceImplementation("ERC777TokensRecipient", address(this));
    
    }

    /**
     * @dev fallback function ***DO NOT OVERRIDE***
     * Note that other contracts will transfer fund with a base gas stipend
     * of 2300, which is not enough to call buyTokens. Consider calling
     * buyTokens directly when purchasing tokens from a contract.
     */
    function () external payable {
        buy_DST(msg.sender, msg.sender);
    }

/* This is for another campaign contract to exchange ETH for DST */
    function exchange_eth_for(address payable buyer) public payable {
        require(!isRegularAddress(msg.sender), "This function is only for Campaigns");
        require(isRegularAddress(buyer), "Buyer should be a regular address");
        // uint value = msg.value;
        // address crowdsale_address = msg.sender;

        this.buy_DST.value(msg.value)(msg.sender, buyer);//campaign sent the eth which user sent it
/* This will mint DST tokens, and send them to Campaign */
/* This will also callReciver, and  */
        
    }

    function addressToBytes(uint _offst, address _input, bytes memory _output) internal pure {

        assembly {
            mstore(add(_output, _offst), _input)
        }
    }



    /* This is for users to buy DST */
    function buy_DST(address payable beneficiary, address payable buyer) public nonReentrant payable {
            bytes memory operator_data;
     if(isRegularAddress(address(beneficiary))) {
            operator_data = bytes('');
        }else{
            addressToBytes(0, buyer, operator_data);
        }
        uint256 weiAmount = msg.value;
        _preValidatePurchase(beneficiary, weiAmount);
        uint256 token_bits;
        uint256 tokens;
        uint _eth_price;
        uint wei_per_penny;
        uint refund;
        uint total_spent_on_tokens;

        // calculate token amount to be created
        (token_bits, tokens, _eth_price, wei_per_penny, refund, total_spent_on_tokens) = _getTokenAmount(weiAmount);
      


        // update state
        _weiRaised = _weiRaised.add(weiAmount);

        _processPurchase(beneficiary, token_bits, operator_data);
        emit Della_Stable_Coins_Purchased(
            msg.sender,
            _eth_price,
            wei_per_penny,
            weiAmount, 
            tokens,
            token_bits,
            refund, total_spent_on_tokens
            );

    }

    function _preValidatePurchase(
        address beneficiary, 
        uint256 weiAmount) 
        internal pure {
        require(beneficiary != address(0), "benefactor cant be address 0");
        require(weiAmount != 0, 'WeiAmount is 0.');
    }


// tokens/ethprice = 0.01  0.01*1



function _getTokenAmount(uint256 weiAmount)
    internal view returns (uint256, uint256, uint, uint, uint, uint)
  {
    (uint eth_price, 
    /* uint eth_price_timestamp */,  
    /* string memory url */) = 
        eth_price_oracle.get_eth_price();

    uint wei_per_penny = uint((1 ether)).div(eth_price);

    uint wei_sent_in_pennies = weiAmount.div(wei_per_penny);
    uint whole_tokens_per_doller = wei_sent_in_pennies.div(100);//remove pennies this is whole tokens, but need to add decimals?
    uint token_bits = (whole_tokens_per_doller.mul(1 ether));
    uint total_spent_on_tokens = whole_tokens_per_doller.mul(100).mul(wei_per_penny);
    uint refund = weiAmount.sub(total_spent_on_tokens);

          return (
              token_bits, 
          whole_tokens_per_doller, 
          eth_price, 
          wei_per_penny, refund, total_spent_on_tokens);
  }

    function _processPurchase(
        address payable beneficiary, 
        uint256 tokenAmount,
        bytes memory operator_data
        ) 
        internal {
  
        _deliverTokens(beneficiary, tokenAmount, operator_data);
    }

    function _deliverTokens(
        address beneficiary, 
        uint256 tokenAmount, bytes memory operator_data) 
        internal {
        _mint(beneficiary, tokenAmount, operator_data);
    }
    function withdraw_funds(uint256 _weiAmount) public onlyOwner {
        address payable owner = address(uint160(this.owner())); 
        owner.transfer(_weiAmount);
    }

    /* -- ERC777 Interface Implementation -- */
    //
    /// @return the name of the token
    function name() public view returns (string memory) { return mName; }

    /// @return the symbol of the token
    function symbol() public view returns (string memory) { return mSymbol; }

    /// @return the granularity of the token
    function granularity() public view returns (uint256) { return mGranularity; }

    /// @return the total supply of the token
    function totalSupply() public view returns (uint256) { return mTotalSupply; }

    /// @notice Return the account balance of some account
    /// @param _tokenHolder Address for which the balance is returned
    /// @return the balance of `_tokenAddress`.
    function balanceOf(address _tokenHolder) public view returns (uint256) { return mBalances[_tokenHolder]; }

    /// @notice Send `_amount` of tokens to address `_to`
    /// @param _to The address of the recipient
    /// @param _amount The number of tokens to be sent
    // function send(address _to, uint256 _amount) public {
    //     doSend(msg.sender, _to, _amount, "", msg.sender, "", true);
    // }

    /// @notice Send `_amount` of tokens to address `_to` passing `_userData` to the recipient
    /// @param _to The address of the recipient
    /// @param _amount The number of tokens to be sent
    /// @param _userData The user data
    function send(address _to, uint256 _amount, bytes memory _userData) public {
        doSend(msg.sender, _to, _amount, _userData, msg.sender, "", true);
    }

    /// @notice Authorize a third party `_operator` to manage (send) `msg.sender`'s tokens.
    /// @param _operator The operator that wants to be Authorized
    function authorizeOperator(address _operator) public {
        require(_operator != msg.sender, "require opperator != msg.sender");
        mAuthorized[_operator][msg.sender] = true;
        emit AuthorizedOperator(_operator, msg.sender);
    }

    /// @notice Revoke a third party `_operator`'s rights to manage (send) `msg.sender`'s tokens.
    /// @param _operator The operator that wants to be Revoked
    function revokeOperator(address _operator) public {
        require(_operator != msg.sender, "require opperator != msg.sender");
        mAuthorized[_operator][msg.sender] = false;
        emit RevokedOperator(_operator, msg.sender);
    }

    /// @notice Check whether the `_operator` address is allowed to manage the tokens held by `_tokenHolder` address.
    /// @param _operator address to check if it has the right to manage the tokens
    /// @param _tokenHolder address which holds the tokens to be managed
    /// @return `true` if `_operator` is authorized for `_tokenHolder`
    function isOperatorFor(address _operator, address _tokenHolder) public view returns (bool) {
        return _operator == _tokenHolder || mAuthorized[_operator][_tokenHolder];
    }

    /// @notice Send `_amount` of tokens on behalf of the address `from` to the address `to`.
    /// @param _from The address holding the tokens being sent
    /// @param _to The address of the recipient
    /// @param _amount The number of tokens to be sent
    /// @param _userData Data generated by the user to be sent to the recipient
    /// @param _operatorData Data generated by the operator to be sent to the recipient
    function operatorSend(
        address _from, 
        address _to, 
        uint256 _amount, 
        bytes memory _userData, 
        bytes memory _operatorData) 
        public {
        require(isOperatorFor(msg.sender, _from), "Not an opperator for this address");
        doSend(_from, _to, _amount, _userData, msg.sender, _operatorData, true);
    }


    /* -- Mint And Burn Functions (not part of the ERC777 standard, only the Events/tokensReceived are) -- */
    //
    /// @notice Generates `_amount` tokens to be assigned to `_tokenHolder`
    ///  Sample mint function to showcase the use of the `Minted` event and the logic to notify the recipient.
    /// @param _tokenHolder The address that will be assigned the new tokens
    /// @param _amount The quantity of tokens generated
    /// @param _operatorData Data that will be passed to the recipient as a first transfer
    function _mint(address _tokenHolder, uint256 _amount, bytes memory _operatorData) internal  {
        requireMultiple(_amount);
        mTotalSupply = mTotalSupply.add(_amount);
        mBalances[_tokenHolder] = mBalances[_tokenHolder].add(_amount);
                    //operator,      from,        to,          value, userdata, operator data
        callRecipient(msg.sender, address(0x0), _tokenHolder, _amount, "", _operatorData, true);

        emit Minted(msg.sender, _tokenHolder, _amount, _operatorData);
        if (mErc20compatible) { emit Transfer(address(0x0), _tokenHolder, _amount); }
    }

    /// @notice Burns `_amount` tokens from `_tokenHolder`
    ///  Sample burn function to showcase the use of the `Burned` event.
    /// @param _tokenHolder The address that will lose the tokens
    /// @param _amount The quantity of tokens to burn
    function burn(address _tokenHolder, uint256 _amount, bytes memory _userData, bytes memory _operatorData) public onlyOwner {
        requireMultiple(_amount);

        callSender(msg.sender, _tokenHolder, address(0x0), _amount, _userData, _operatorData);

        require(balanceOf(_tokenHolder) >= _amount, "Balance of token holder is less than amount being sent");

        mBalances[_tokenHolder] = mBalances[_tokenHolder].sub(_amount);
        mTotalSupply = mTotalSupply.sub(_amount);

        emit Burned(msg.sender, _tokenHolder, _amount, _userData, _operatorData);
        if (mErc20compatible) { emit Transfer(_tokenHolder, address(0x0), _amount); }
    }

    /**
     * @dev Internal function that burns an amount of the token of a given
     * account, deducting from the sender's allowance for said account. Uses the
     * internal burn function.
     * @param account The account whose tokens will be burnt.
     * @param value The amount that will be burnt.
     */
    function _burnFrom(address account, uint256 value, bytes memory _data) internal {
        require(value <= allowance(account, msg.sender), "Burn from allowed must be >= value ");

        // Should https://github.com/OpenZeppelin/zeppelin-solidity/issues/707 be accepted,
        // this function needs to emit an event with the updated approval.
        mAllowed[account][msg.sender] = allowance(account, msg.sender).sub(
        value);
        burn(account, value, '', _data);
    }



    /* -- ERC20 Compatible Methods -- */
    //
    /// @notice This modifier is applied to erc20 obsolete methods that are
    ///  implemented only to maintain backwards compatibility. When the erc20
    ///  compatibility is disabled, this methods will fail.
    modifier erc20 () {
        require(mErc20compatible, "Require erc20 compatability");
        _;
    }

    /// @notice Disables the ERC20 interface. This function can only be called
    ///  by the owner.
    function disableERC20() public onlyOwner {
        mErc20compatible = false;
        setInterfaceImplementation("ERC20Token", address(0x0));
    }

    /// @notice Re enables the ERC20 interface. This function can only be called
    ///  by the owner.
    function enableERC20() public onlyOwner {
        mErc20compatible = true;
        setInterfaceImplementation("ERC20Token", address(this));
    }

    /// @notice For Backwards compatibility
    /// @return The decimls of the token. Forced to 18 in ERC777.
    function decimals() public erc20 view returns (uint8) { return uint8(18); }

    /// @notice ERC20 backwards compatible transfer.
    /// @param _to The address of the recipient
    /// @param _amount The number of tokens to be transferred
    /// @return `true`, if the transfer can't be done, it should fail.
    function transfer(address _to, uint256 _amount) public erc20 returns (bool success) {
        doSend(msg.sender, _to, _amount, "", msg.sender, "", false);
        return true;
    }

    /// @notice ERC20 backwards compatible transferFrom.
    /// @param _from The address holding the tokens being transferred
    /// @param _to The address of the recipient
    /// @param _amount The number of tokens to be transferred
    /// @return `true`, if the transfer can't be done, it should fail.
    function transferFrom(address _from, address _to, uint256 _amount) public erc20 returns (bool success) {
        require(_amount <= mAllowed[_from][msg.sender], "Require allowed lesss than amount");

        // Cannot be after doSend because of tokensReceived re-entry
        mAllowed[_from][msg.sender] = mAllowed[_from][msg.sender].sub(_amount);
        doSend(_from, _to, _amount, "", msg.sender, "", false);
        return true;
    }

    /// @notice ERC20 backwards compatible approve.
    ///  `msg.sender` approves `_spender` to spend `_amount` tokens on its behalf.
    /// @param _spender The address of the account able to transfer the tokens
    /// @param _amount The number of tokens to be approved for transfer
    /// @return `true`, if the approve can't be done, it should fail.
    function approve(address _spender, uint256 _amount) public erc20 returns (bool success) {
        mAllowed[msg.sender][_spender] = _amount;
        emit Approval(msg.sender, _spender, _amount);
        return true;
    }

    /// @notice ERC20 backwards compatible allowance.
    ///  This function makes it easy to read the `allowed[]` map
    /// @param _owner The address of the account that owns the token
    /// @param _spender The address of the account able to transfer the tokens
    /// @return Amount of remaining tokens of _owner that _spender is allowed
    ///  to spend
    function allowance(address _owner, address _spender) public erc20 view returns (uint256 remaining) {
        return mAllowed[_owner][_spender];
    }

    /* -- Helper Functions -- */
    //
    /// @notice Internal function that ensures `_amount` is multiple of the granularity
    /// @param _amount The quantity that want's to be checked
    function requireMultiple(uint256 _amount) internal view {
        require(_amount.div(mGranularity).mul(mGranularity) == _amount, "this isnt a multiple of the granularity");
    }

    /// @notice Check whether an address is a regular address or not.
    /// @param _addr Address of the contract that has to be checked
    /// @return `true` if `_addr` is a regular address (not a contract)
    function isRegularAddress(address _addr) internal view returns(bool) {
        if (_addr == address(0)) { return false; }
        uint size;
        assembly { size := extcodesize(_addr) } // solhint-disable-line no-inline-assembly
        return size == 0;
    }

    /// @notice Helper function actually performing the sending of tokens.
    /// @param _from The address holding the tokens being sent
    /// @param _to The address of the recipient
    /// @param _amount The number of tokens to be sent
    /// @param _userData Data generated by the user to be passed to the recipient
    /// @param _operatorData Data generated by the operator to be passed to the recipient
    /// @param _preventLocking `true` if you want this function to throw when tokens are sent to a contract not
    ///  implementing `erc777_tokenHolder`.
    ///  ERC777 native Send functions MUST set this parameter to `true`, and backwards compatible ERC20 transfer
    ///  functions SHOULD set this parameter to `false`.
    function doSend(
        address _from,
        address _to,
        uint256 _amount,
        bytes memory _userData,
        address _operator,
        bytes memory _operatorData,
        bool _preventLocking
    )
        internal
    {
        requireMultiple(_amount);
        /* Ensure the _to address is approved to recive security token */


        callSender(_operator, _from, _to, _amount, _userData, _operatorData);

        require(_to != address(0), "Require address to != 0");          // forbid sending to 0x0 (=burning)
        require(balanceOf(_from) >= _amount, "Cant Send, Not enough token balance to send amount"); // ensure enough funds

        mBalances[_from] = mBalances[_from].sub(_amount);
        mBalances[_to] = mBalances[_to].add(_amount);

        callRecipient(_operator, _from, _to, _amount, _userData, _operatorData, _preventLocking);

        emit Sent(_operator, _from, _to, _amount, _userData, _operatorData);
        if (mErc20compatible) { emit Transfer(_from, _to, _amount); }
    }

    /// @notice Helper function that checks for ERC777TokensRecipient on the recipient and calls it.
    ///  May throw according to `_preventLocking`
    /// @param _from The address holding the tokens being sent
    /// @param _to The address of the recipient
    /// @param _amount The number of tokens to be sent
    /// @param _userData Data generated by the user to be passed to the recipient
    /// @param _operatorData Data generated by the operator to be passed to the recipient
    /// @param _preventLocking `true` if you want this function to throw when tokens are sent to a contract not
    ///  implementing `ERC777TokensRecipient`.
    ///  ERC777 native Send functions MUST set this parameter to `true`, and backwards compatible ERC20 transfer
    ///  functions SHOULD set this parameter to `false`.
    function callRecipient(
        address _operator,
        address _from,
        address _to,
        uint256 _amount,
        bytes memory _userData,
        bytes memory _operatorData,
        bool _preventLocking
    ) private {
        address recipientImplementation = interfaceAddr(_to, "ERC777TokensRecipient");
        if (recipientImplementation != address(0)) {
            ERC777TokensRecipient_proto(recipientImplementation).tokensReceived(
                _operator, _from, _to, _amount, _userData, _operatorData);
        } else if (_preventLocking) {
            require(isRegularAddress(_to), "This is not a regular address, Prevent locking enabled");
        }
    }

    /// @notice Helper function that checks for ERC777TokensSender on the sender and calls it.
    ///  May throw according to `_preventLocking`
    /// @param _from The address holding the tokens being sent
    /// @param _to The address of the recipient
    /// @param _amount The amount of tokens to be sent
    /// @param _userData Data generated by the user to be passed to the recipient
    /// @param _operatorData Data generated by the operator to be passed to the recipient
    ///  implementing `ERC777TokensSender`.
    ///  ERC777 native Send functions MUST set this parameter to `true`, and backwards compatible ERC20 transfer
    ///  functions SHOULD set this parameter to `false`.
    function callSender(
        address _operator,
        address _from,
        address _to,
        uint256 _amount,
        bytes memory _userData,
        bytes memory _operatorData
    ) private {
        address senderImplementation = interfaceAddr(_from, "ERC777TokensSender");
        if (senderImplementation != address(0)) {
            ERC777TokensSender_proto(senderImplementation).tokensToSend(
                _operator, _from, _to, _amount, _userData, _operatorData);
        }
    }
}
