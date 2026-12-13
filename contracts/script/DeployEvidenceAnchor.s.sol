// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "../src/EvidenceAnchor.sol";

interface Vm {
    function startBroadcast() external;
    function stopBroadcast() external;
}

contract DeployEvidenceAnchor {
    Vm private constant vm = Vm(address(uint160(uint256(keccak256("hevm cheat code")))));

    error WrongNetwork(uint256 actualChainId);

    function run() external returns (EvidenceAnchor deployed) {
        if (block.chainid != 84532) revert WrongNetwork(block.chainid);
        vm.startBroadcast();
        deployed = new EvidenceAnchor();
        vm.stopBroadcast();
    }
}
