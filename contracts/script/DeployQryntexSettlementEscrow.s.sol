// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import "../src/QryntexSettlementEscrow.sol";
interface VmSettlementDeploy { function envAddress(string calldata name) external view returns(address); function startBroadcast() external; function stopBroadcast() external; }
/// @notice Deploy the experimental settlement escrow on Base Sepolia only.
contract DeployQryntexSettlementEscrow {
    VmSettlementDeploy private constant vm=VmSettlementDeploy(address(uint160(uint256(keccak256("hevm cheat code")))));
    function run() external returns(QryntexSettlementEscrow deployed) {
        require(block.chainid==84532,"Base Sepolia only; refusing deployment");
        address token=vm.envAddress("SETTLEMENT_TOKEN_ADDRESS");
        require(token!=address(0)&&token.code.length>0,"Settlement token must be deployed");
        vm.startBroadcast();deployed=new QryntexSettlementEscrow(token);vm.stopBroadcast();
    }
}
