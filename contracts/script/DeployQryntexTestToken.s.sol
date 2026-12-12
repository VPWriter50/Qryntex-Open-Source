// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import "../src/QryntexTestToken.sol";
interface VmTokenDeploy {function envUint(string calldata name) external returns(uint256);function envString(string calldata name) external returns(string memory);function startBroadcast(uint256 privateKey) external;function stopBroadcast() external;}
contract DeployQryntexTestToken {
 VmTokenDeploy private constant vm=VmTokenDeploy(address(uint160(uint256(keccak256("hevm cheat code")))));
 function run() external returns(QryntexTestToken deployed) {
  require(block.chainid==84532,"Base Sepolia only; refusing deployment");
  uint256 key=vm.envUint("DEPLOYER_PRIVATE_KEY");string memory tokenName=vm.envString("TOKEN_NAME");string memory tokenSymbol=vm.envString("TOKEN_SYMBOL");uint256 initialSupply=vm.envUint("TOKEN_INITIAL_SUPPLY");uint256 maxSupply=vm.envUint("TOKEN_MAX_SUPPLY");
  vm.startBroadcast(key);deployed=new QryntexTestToken(tokenName,tokenSymbol,initialSupply*10**18,maxSupply*10**18);vm.stopBroadcast();
 }
}