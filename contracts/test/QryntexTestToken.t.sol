// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import "../src/QryntexTestToken.sol";
contract QryntexTestTokenTest {
 QryntexTestToken private token;
 function setUp() public {token=new QryntexTestToken("Qryntex Test Token","QRYN",100 ether,1_000 ether);}
 function testInitialSupplyAndMetadata() public view {require(token.totalSupply()==100 ether,"supply");require(token.balanceOf(address(this))==100 ether,"balance");require(token.maxSupply()==1_000 ether,"cap");require(token.decimals()==18,"decimals");require(token.owner()==address(this),"owner");}
 function testTransferAndApproval() public {address recipient=address(0xBEEF);require(token.transfer(recipient,10 ether),"transfer");require(token.balanceOf(recipient)==10 ether,"recipient");require(token.approve(recipient,5 ether),"approve");require(token.allowance(address(this),recipient)==5 ether,"allowance");}
 function testTransferFromConsumesAllowance() public {TokenSpender helper=new TokenSpender();address recipient=address(0xBEEF);token.approve(address(helper),7 ether);helper.spend(token,address(this),recipient,3 ether);require(token.allowance(address(this),address(helper))==4 ether,"allowance decrement");require(token.balanceOf(recipient)==3 ether,"recipient balance");}
 function testDailyClaimMints100QrynAndIsLimitedPerWalletPerUtcDay() public {token.claimDaily();require(token.balanceOf(address(this))==200 ether,"claim amount");(bool ok,)=address(token).call(abi.encodeWithSelector(token.claimDaily.selector));require(!ok,"same-day duplicate claim");}
 function testDailyClaimIsLimitedByMaxSupply() public {QryntexTestToken capped=new QryntexTestToken("Qryntex Test Token","QRYN",950 ether,1_000 ether);(bool ok,)=address(capped).call(abi.encodeWithSelector(capped.claimDaily.selector));require(!ok,"daily claim cannot exceed supply cap");}
 function testBurnReducesSupply() public {token.burn(10 ether);require(token.totalSupply()==90 ether,"supply");require(token.balanceOf(address(this))==90 ether,"balance");}
 function testOwnerCanMintWithinCap() public {token.mint(address(this),50 ether);require(token.totalSupply()==150 ether,"mint");}
 function testRejectMintAboveCap() public {(bool ok,)=address(token).call(abi.encodeWithSelector(token.mint.selector,address(this),901 ether));require(!ok,"cap");}
 function testRejectNonOwnerMint() public {TokenSpender helper=new TokenSpender();(bool ok,)=address(helper).call(abi.encodeWithSelector(helper.tryMint.selector,token,address(helper),1 ether));require(!ok,"non-owner mint");}
 function testRejectZeroRecipient() public {(bool ok,)=address(token).call(abi.encodeWithSelector(token.transfer.selector,address(0),1));require(!ok,"zero recipient");}
 function testRejectInsufficientAllowance() public {TokenSpender helper=new TokenSpender();(bool ok,)=address(helper).call(abi.encodeWithSelector(helper.spend.selector,token,address(this),address(0xBEEF),1 ether));require(!ok,"allowance");}
}
contract TokenSpender {function spend(QryntexTestToken token,address from,address to,uint256 value) external {token.transferFrom(from,to,value);} function tryMint(QryntexTestToken token,address to,uint256 value) external {token.mint(to,value);}}