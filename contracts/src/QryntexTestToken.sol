// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
/// @title QryntexTestToken
/// @notice Minimal capped ERC-20 for Base Sepolia experiments only; not independently audited.
contract QryntexTestToken {
    string public name;
    string public symbol;
    uint8 public constant decimals = 18;
    uint256 public totalSupply;
    uint256 public immutable maxSupply;
    address public owner;
    mapping(address account => uint256) public balanceOf;
    mapping(address account => mapping(address spender => uint256)) public allowance;
    mapping(address account => uint256) public lastDailyClaimDay;
    uint256 public constant DAILY_CLAIM_AMOUNT = 100 ether;
    error ZeroAddress(); error NotOwner(); error InvalidSupply(); error CapExceeded(); error InsufficientBalance(); error InsufficientAllowance();
    event Transfer(address indexed from,address indexed to,uint256 value);
    event Approval(address indexed owner,address indexed spender,uint256 value);
    event OwnershipTransferred(address indexed previousOwner,address indexed newOwner);
    event DailyClaim(address indexed account,uint256 utcDay,uint256 amount);
    constructor(string memory tokenName,string memory tokenSymbol,uint256 initialSupply,uint256 cap) {
        if(bytes(tokenName).length==0||bytes(tokenSymbol).length==0||cap==0||initialSupply>cap) revert InvalidSupply();
        name=tokenName; symbol=tokenSymbol; maxSupply=cap; owner=msg.sender;
        emit OwnershipTransferred(address(0),msg.sender);
        if(initialSupply>0) _mint(msg.sender,initialSupply);
    }
    modifier onlyOwner(){if(msg.sender!=owner) revert NotOwner();_;}
    function transferOwnership(address nextOwner) external onlyOwner {if(nextOwner==address(0)) revert ZeroAddress();emit OwnershipTransferred(owner,nextOwner);owner=nextOwner;}
    function transfer(address to,uint256 value) external returns(bool){_transfer(msg.sender,to,value);return true;}
    function approve(address spender,uint256 value) external returns(bool){if(spender==address(0)) revert ZeroAddress();allowance[msg.sender][spender]=value;emit Approval(msg.sender,spender,value);return true;}
    function transferFrom(address from,address to,uint256 value) external returns(bool){
        uint256 permitted=allowance[from][msg.sender];if(permitted<value) revert InsufficientAllowance();
        if(permitted!=type(uint256).max){unchecked{allowance[from][msg.sender]=permitted-value;}emit Approval(from,msg.sender,allowance[from][msg.sender]);}
        _transfer(from,to,value);return true;
    }
    function mint(address to,uint256 value) external onlyOwner {_mint(to,value);}
    function claimDaily() external {
        uint256 claimDay = (block.timestamp / 1 days) + 1;
        require(lastDailyClaimDay[msg.sender] != claimDay, "Daily QRYN claim already used for this wallet.");
        lastDailyClaimDay[msg.sender] = claimDay;
        _mint(msg.sender, DAILY_CLAIM_AMOUNT);
        emit DailyClaim(msg.sender, claimDay - 1, DAILY_CLAIM_AMOUNT);
    }
    function burn(uint256 value) external {uint256 balance=balanceOf[msg.sender];if(balance<value) revert InsufficientBalance();unchecked{balanceOf[msg.sender]=balance-value;totalSupply-=value;}emit Transfer(msg.sender,address(0),value);}
    function _mint(address to,uint256 value) internal {if(to==address(0)) revert ZeroAddress();if(totalSupply+value>maxSupply) revert CapExceeded();totalSupply+=value;balanceOf[to]+=value;emit Transfer(address(0),to,value);}
    function _transfer(address from,address to,uint256 value) internal {if(to==address(0)) revert ZeroAddress();uint256 balance=balanceOf[from];if(balance<value) revert InsufficientBalance();unchecked{balanceOf[from]=balance-value;balanceOf[to]+=value;}emit Transfer(from,to,value);}
}