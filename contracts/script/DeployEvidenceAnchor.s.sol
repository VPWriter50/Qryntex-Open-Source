// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "../src/EvidenceAnchor.sol";

interface Vm {
    function envUint(string calldata name) external returns (uint256);
    function startBroadcast(uint256 privateKey) external;
    function stopBroadcast() external;
    function addr(uint256 privateKey) external returns (address);
    function toString(uint256 value) external pure returns (string memory);
}

contract DeployEvidenceAnchor {
    Vm private constant vm = Vm(address(uint160(uint256(keccak256("hevm cheat code")))));

    error WrongNetwork(uint256 actualChainId);
    error EmptyDeployerKey();

    function run() external returns (EvidenceAnchor deployed) {
        if (block.chainid != 84532) revert WrongNetwork(block.chainid);
        uint256 privateKey = vm.envUint("DEPLOYER_PRIVATE_KEY");
        if (privateKey == 0) revert EmptyDeployerKey();

        vm.startBroadcast(privateKey);
        deployed = new EvidenceAnchor();
        vm.stopBroadcast();
    }
}
