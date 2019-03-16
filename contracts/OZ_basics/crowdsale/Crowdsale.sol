pragma solidity ^0.5.0;

// import "../token/ERC20/IERC20.sol";
import "../math/SafeMath.sol";
// import "../token/ERC20/SafeERC20.sol";
import "../utils/ReentrancyGuard.sol";

contract CS_ERC777Token{
    // function send(address to, uint256 amount) public;
    function send(address to, uint256 amount, bytes memory userData) public;
    function mint(address _tokenHolder, uint256 _amount, bytes memory _operatorData) public;
    function set_campaign_address(address campaign_address) public;
    function balanceOf(address owner) external view returns (uint256);
    //function allowance(address owner, address spender) external view returns (uint256);
}

contract CS_Della_Stable_Token{
    function exchange_eth_for( address buyer) public payable returns(uint, uint );
}

/**
 * @title Crowdsale
 * @dev Crowdsale is a base contract for managing a token crowdsale,
 * allowing investors to purchase tokens with ether. This contract implements
 * such functionality in its most fundamental form and can be extended to provide additional
 * functionality and/or custom behavior.
 * The external interface represents the basic interface for purchasing tokens, and conform
 * the base architecture for crowdsales. They are *not* intended to be modified / overridden.
 * The internal interface conforms the extensible and modifiable surface of crowdsales. Override
 * the methods to add functionality. Consider using 'super' where appropriate to concatenate
 * behavior.
 */
contract Crowdsale is ReentrancyGuard {
    using SafeMath for uint256;
    // using SafeERC20 for IERC20;

    //address of token
    address private _security_token_address;

    // The token being sold
    CS_ERC777Token private _security_token;

    // The token being sold
    CS_ERC777Token private _della_stable_token;

    // Address where funds are collected
    address payable private _wallet;

    //stable token used to fund campaigns
    address public _della_stable_token_address;

    // How many token units a buyer gets per wei.

    uint256 private _rate;//how many della stable tokens = 1 Security token i.e. 51, or 510


    //stable tokens raised
    uint public _stable_tokens_raised;

    /**
     * Event for token purchase logging
     * @param purchaser who paid for the tokens
     * @param beneficiary who got the tokens
     * @param value weis paid for purchase
     * @param amount amount of tokens purchased
     */
    event TokensPurchased(
        address indexed purchaser, 
        address indexed beneficiary, 
        uint256 value, 
        uint256 amount,
        uint256 refund_amount
);

    /**
     * @param rate Number of token units a buyer gets per wei
     * @dev The rate is the conversion between wei and the smallest and indivisible
     * token unit. So, if you are using a rate of 1 with a ERC20Detailed token
     * with 3 decimals called TOK, 1 wei will give you 1 unit, or 0.001 TOK.
     * @param wallet Address where collected funds will be forwarded to
     * @param security_token_address Address of the token being sold
     */
    constructor (
        uint256 rate, //della stable token rate
      address payable wallet, 
      address security_token_address, 
      address della_stable_token_address) internal {
        require(rate > 0, "rate cannot be 0");
        require(wallet != address(0), 'wallet address canot be 0');
        require(security_token_address != address(0), 'security token address cannot be 0');
        _della_stable_token_address = della_stable_token_address;
        _rate = rate;
        _wallet = wallet;
        _security_token_address = security_token_address;
        _security_token = CS_ERC777Token(security_token_address);
        _della_stable_token = CS_ERC777Token(_della_stable_token_address);
    }






    /**
     * @dev fallback function ***DO NOT OVERRIDE***
     * Note that other contracts will transfer fund with a base gas stipend
     * of 2300, which is not enough to call buyTokens. Consider calling
     * buyTokens directly when purchasing tokens from a contract.
     */
    function () external payable {
        require(false, "Not accepting ETH at this time, please buy some Della Stable Tokens");
        // buyTokens(msg.sender);
    }

    /**
     * @return the token being sold.
     */
    function token() public view returns (CS_ERC777Token) {
        return _security_token;
    }

    /**
     * @return the address where funds are collected.
     */
    function wallet() public view returns (address payable) {
        return _wallet;
    }

    /**
     * @return the number of token units a buyer gets per wei.
     */
    function rate() public view returns (uint256) {
        return _rate;
    }

    /**
     * @return the amount of wei raised.
     */
    function stable_tokens_raised() public view returns (uint256) {
        return _stable_tokens_raised;
    }

    function _inc_stable_tokens_raised(uint _amount) internal {
        _stable_tokens_raised += _amount;
    }


    // function buyTokens(address payable beneficiary) public nonReentrant payable {
    //     /* Send the ether to Della_Stable_Token */
    //     CS_Della_Stable_Token DST = CS_Della_Stable_Token(_della_stable_token_address);
    //     DST.exchange_eth_for.value(msg.value)(beneficiary);


        /* Then use the tokens to buy campaign tokens */

        // uint256 weiAmount = msg.value;
        // _preValidatePurchase(beneficiary, weiAmount);
        // uint256 token_bits;
        // uint256 tokens;

        // // calculate token amount to be created
        // (token_bits, tokens) = _getTokenAmount(weiAmount);

        // //calculate if refunded is needed
        // uint256 refund_amount = weiAmount.sub(tokens.mul(_rate));

        // weiAmount = weiAmount.sub(refund_amount);

        // // update state
        // _stable_tokens_raised = _stable_tokens_raised.add(weiAmount);

        // _processPurchase(beneficiary, token_bits, refund_amount);
        // emit TokensPurchased(
        //     msg.sender,
        //     beneficiary, 
        //     weiAmount, 
        //     token_bits, 
        //     refund_amount);

        // _updatePurchasingState(beneficiary, weiAmount);

        // _forwardFunds(weiAmount);
        // _postValidatePurchase(beneficiary, weiAmount);
    // }

    /**
     * @dev Validation of an incoming purchase. Use require statements to revert state when conditions are not met.
     * Use `super` in contracts that inherit from Crowdsale to extend their validations.
     * Example from CappedCrowdsale.sol's _preValidatePurchase method:
     *     super._preValidatePurchase(beneficiary, weiAmount);
     *     require(weiRaised().add(weiAmount) <= cap);
     * @param beneficiary Address performing the token purchase
     * @param weiAmount Value in wei involved in the purchase
     */
    function _preValidatePurchase(
        address beneficiary, 
        uint256 weiAmount) 
        internal view {
        require(beneficiary != address(0), "beneficiary cant be 0x");
        require(weiAmount != 0, "weiAMount must not be 0");
    }

    /**
     * @dev Validation of an executed purchase. Observe state and use revert statements to undo rollback when valid
     * conditions are not met.
     * @param beneficiary Address performing the token purchase
     * @param weiAmount Value in wei involved in the purchase
     */
    function _postValidatePurchase(
        address beneficiary, 
        uint256 weiAmount) 
        internal 
         {
        // solhint-disable-previous-line no-empty-blocks
    }

    /**
     * @dev Source of tokens. Override this method to modify the way in which the crowdsale ultimately gets and sends
     * its tokens.
     * @param beneficiary Address performing the token purchase
     * @param tokenAmount Number of tokens to be emitted
     */
    function _deliverTokens(
        address beneficiary, 
        uint256 tokenAmount) 
        internal {
        _security_token.send(beneficiary, tokenAmount, "Thank you for purchasing tokens");
    }

    /**
     * @dev Executed when a purchase has been validated and is ready to be executed. Doesn't necessarily emit/send
     * tokens.
     * @param beneficiary Address receiving the tokens
     * @param tokenAmount Number of tokens to be purchased
     */
    function _processPurchase(
        address payable beneficiary, 
        uint256 tokenAmount,
        uint256 refund_amount
        ) 
        internal {
        // if(refund_amount > 0 ){
        beneficiary.transfer(refund_amount);
        // }
        _deliverTokens(beneficiary, tokenAmount);
    }

    /**
     * @dev Override for extensions that require an internal state to check for validity (current user contributions,
     * etc.)
     * @param beneficiary Address receiving the tokens
     * @param weiAmount Value in wei involved in the purchase
     */
    function _updatePurchasingState(
        address beneficiary, 
        uint256 weiAmount) 
        internal {
        // solhint-disable-previous-line no-empty-blocks
    }

    /**
     * @dev Override to extend the way in which ether is converted to tokens.
     * @param weiAmount Value in wei to be converted into tokens
     * @return Number of tokens that can be purchased with the specified _weiAmount
     */
  function _getTokenAmount(uint256 weiAmount)
    internal view returns (uint256, uint256)
  {
      
    uint tokens = weiAmount.div(_rate);
    uint token_bits = tokens.mul(1 ether);
    return (token_bits, tokens);
  }

    /**
     * @dev Determines how ETH is stored/forwarded on purchases.
     */
    function _forwardFunds(uint256 _weiAmount) internal {
        _wallet.transfer(_weiAmount);
    }
}
