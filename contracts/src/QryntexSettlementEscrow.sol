// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
interface ISettlementERC20 {
    function transfer(address to,uint256 amount) external returns(bool);
    function transferFrom(address from,address to,uint256 amount) external returns(bool);
}
/// @title QryntexSettlementEscrow
/// @notice Fixed-token, buyer-controlled milestone escrow for Base Sepolia testing only.
contract QryntexSettlementEscrow {
    enum Status { None, Open, Released, Refunded }
    struct Escrow { address buyer; address seller; uint256 amount; Status status; bytes32 termsHash; uint64 createdAt; }
    ISettlementERC20 public immutable paymentToken;
    mapping(bytes32 orderId => Escrow) public escrows;
    uint256 private entered;
    error ZeroAddress(); error InvalidOrder(); error InvalidAmount(); error DuplicateOrder();
    error EscrowNotFound(); error NotBuyer(); error EscrowNotOpen(); error TokenTransferFailed(); error ReentrantCall();
    event EscrowCreated(bytes32 indexed orderId,address indexed buyer,address indexed seller,uint256 amount,bytes32 termsHash);
    event EscrowReleased(bytes32 indexed orderId,address indexed buyer,address indexed seller,uint256 amount);
    event EscrowRefunded(bytes32 indexed orderId,address indexed buyer,uint256 amount);
    constructor(address tokenAddress) {
        if(tokenAddress==address(0)) revert ZeroAddress();
        if(tokenAddress.code.length==0) revert TokenTransferFailed();
        paymentToken=ISettlementERC20(tokenAddress);
    }
    modifier nonReentrant(){if(entered!=0)revert ReentrantCall();entered=1;_;entered=0;}
    function createEscrow(bytes32 orderId,address seller,uint256 amount,bytes32 termsHash) external nonReentrant {
        if(orderId==bytes32(0))revert InvalidOrder();
        if(seller==address(0)||seller==msg.sender)revert ZeroAddress();
        if(amount==0)revert InvalidAmount();
        if(escrows[orderId].status!=Status.None)revert DuplicateOrder();
        escrows[orderId]=Escrow(msg.sender,seller,amount,Status.Open,termsHash,uint64(block.timestamp));
        _safeTransferFrom(msg.sender,address(this),amount);
        emit EscrowCreated(orderId,msg.sender,seller,amount,termsHash);
    }
    function release(bytes32 orderId) external nonReentrant {
        Escrow storage item=escrows[orderId];
        if(item.status==Status.None)revert EscrowNotFound();
        if(msg.sender!=item.buyer)revert NotBuyer();
        if(item.status!=Status.Open)revert EscrowNotOpen();
        item.status=Status.Released;
        _safeTransfer(item.seller,item.amount);
        emit EscrowReleased(orderId,item.buyer,item.seller,item.amount);
    }
    function refund(bytes32 orderId) external nonReentrant {
        Escrow storage item=escrows[orderId];
        if(item.status==Status.None)revert EscrowNotFound();
        if(msg.sender!=item.buyer)revert NotBuyer();
        if(item.status!=Status.Open)revert EscrowNotOpen();
        item.status=Status.Refunded;
        _safeTransfer(item.buyer,item.amount);
        emit EscrowRefunded(orderId,item.buyer,item.amount);
    }
    function _safeTransfer(address to,uint256 amount) private {
        (bool ok,bytes memory result)=address(paymentToken).call(abi.encodeCall(ISettlementERC20.transfer,(to,amount)));
        if(!ok||(result.length!=0&&!abi.decode(result,(bool))))revert TokenTransferFailed();
    }
    function _safeTransferFrom(address from,address to,uint256 amount) private {
        (bool ok,bytes memory result)=address(paymentToken).call(abi.encodeCall(ISettlementERC20.transferFrom,(from,to,amount)));
        if(!ok||(result.length!=0&&!abi.decode(result,(bool))))revert TokenTransferFailed();
    }
}
