// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import "../src/QryntexSettlementEscrow.sol";
interface VmSettlement { function prank(address sender) external; }
contract MockSettlementToken {
    mapping(address=>uint256) public balanceOf;
    mapping(address=>mapping(address=>uint256)) public allowance;
    function mint(address to,uint256 amount) external {balanceOf[to]+=amount;}
    function approve(address spender,uint256 amount) external returns(bool){allowance[msg.sender][spender]=amount;return true;}
    function transfer(address to,uint256 amount) external returns(bool){require(balanceOf[msg.sender]>=amount,"balance");balanceOf[msg.sender]-=amount;balanceOf[to]+=amount;return true;}
    function transferFrom(address from,address to,uint256 amount) external returns(bool){require(allowance[from][msg.sender]>=amount,"allowance");require(balanceOf[from]>=amount,"balance");allowance[from][msg.sender]-=amount;balanceOf[from]-=amount;balanceOf[to]+=amount;return true;}
}
contract QryntexSettlementEscrowTest {
    VmSettlement private constant vm=VmSettlement(address(uint160(uint256(keccak256("hevm cheat code")))));
    address private constant BUYER=address(0xB0B);
    address private constant SELLER=address(0x5E11);
    bytes32 private constant ORDER=keccak256("QRYNTEX-ORDER-001");
    bytes32 private constant TERMS=keccak256("milestone-1-delivery");
    MockSettlementToken private token;
    QryntexSettlementEscrow private escrow;
    function setUp() public {token=new MockSettlementToken();escrow=new QryntexSettlementEscrow(address(token));token.mint(BUYER,1000 ether);vm.prank(BUYER);token.approve(address(escrow),1000 ether);}
    function _create(uint256 amount) private {vm.prank(BUYER);escrow.createEscrow(ORDER,SELLER,amount,TERMS);}
    function testCreateLocksExactMilestoneAmount() public {
        _create(125 ether);
        (address buyer,address seller,uint256 amount,QryntexSettlementEscrow.Status status,bytes32 termsHash,)=escrow.escrows(ORDER);
        require(buyer==BUYER&&seller==SELLER&&amount==125 ether,"record");
        require(status==QryntexSettlementEscrow.Status.Open&&termsHash==TERMS,"status and terms");
        require(token.balanceOf(address(escrow))==125 ether&&token.balanceOf(BUYER)==875 ether,"locked");
    }
    function testBuyerCanReleaseToSeller() public {_create(125 ether);vm.prank(BUYER);escrow.release(ORDER);require(token.balanceOf(SELLER)==125 ether,"seller paid");(,,,QryntexSettlementEscrow.Status status,,)=escrow.escrows(ORDER);require(status==QryntexSettlementEscrow.Status.Released,"released");}
    function testBuyerCanRefundOpenMilestone() public {_create(125 ether);vm.prank(BUYER);escrow.refund(ORDER);require(token.balanceOf(BUYER)==1000 ether,"refunded");(,,,QryntexSettlementEscrow.Status status,,)=escrow.escrows(ORDER);require(status==QryntexSettlementEscrow.Status.Refunded,"status");}
    function testNonBuyerCannotReleaseOrRefund() public {_create(125 ether);vm.prank(SELLER);(bool a,)=address(escrow).call(abi.encodeWithSelector(escrow.release.selector,ORDER));require(!a,"seller release");vm.prank(SELLER);(bool b,)=address(escrow).call(abi.encodeWithSelector(escrow.refund.selector,ORDER));require(!b,"seller refund");}
    function testCannotSettleTwice() public {_create(125 ether);vm.prank(BUYER);escrow.release(ORDER);vm.prank(BUYER);(bool ok,)=address(escrow).call(abi.encodeWithSelector(escrow.refund.selector,ORDER));require(!ok,"double settlement");}
    function testCannotReuseOrderId() public {_create(125 ether);vm.prank(BUYER);(bool ok,)=address(escrow).call(abi.encodeWithSelector(escrow.createEscrow.selector,ORDER,SELLER,1 ether,TERMS));require(!ok,"duplicate");}
    function testRejectZeroAmountAndSelfSeller() public {vm.prank(BUYER);(bool a,)=address(escrow).call(abi.encodeWithSelector(escrow.createEscrow.selector,ORDER,SELLER,0,TERMS));require(!a,"zero amount");vm.prank(BUYER);(bool b,)=address(escrow).call(abi.encodeWithSelector(escrow.createEscrow.selector,ORDER,BUYER,1 ether,TERMS));require(!b,"self seller");}
    function testRejectInsufficientAllowance() public {vm.prank(BUYER);token.approve(address(escrow),0);vm.prank(BUYER);(bool ok,)=address(escrow).call(abi.encodeWithSelector(escrow.createEscrow.selector,ORDER,SELLER,1 ether,TERMS));require(!ok,"allowance");}
}
