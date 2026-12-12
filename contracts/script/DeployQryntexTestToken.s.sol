// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "../src/QryntexTestToken.sol";

interface VmTokenDeploy {
    function envUint(string calldata name) external returns (uint256);
    function envOr(string calldata name, uint256 defaultValue) external view returns (uint256);
    function envOr(string calldata name, string calldata defaultValue) external view returns (string memory);
    function startBroadcast(uint256 privateKey) external;
    function stopBroadcast() external;
}

/// @notice Deploys the Qryntex test token on Base Sepolia only.
/// @dev Defaults are a public test profile; the deployer key is always required locally.
contract DeployQryntexTestToken {
    VmTokenDeploy private constant vm =
        VmTokenDeploy(address(uint160(uint256(keccak256("hevm cheat code")))));

    uint256 private constant TOKEN_SCALE = 1e18;

    function run() external returns (QryntexTestToken deployed) {
        require(block.chainid == 84532, "Base Sepolia only; refusing deployment");

        uint256 key = vm.envUint("DEPLOYER_PRIVATE_KEY");
        require(key != 0, "Missing test-only deployer key");

        string memory tokenName = vm.envOr("TOKEN_NAME", "Qryntex Test Token");
        string memory tokenSymbol = vm.envOr("TOKEN_SYMBOL", "QRYN");
        uint256 initialSupply = vm.envOr("TOKEN_INITIAL_SUPPLY", uint256(1_000_000));
        uint256 maxSupply = vm.envOr("TOKEN_MAX_SUPPLY", uint256(10_000_000));

        require(maxSupply > 0, "Maximum supply must be positive");
        require(initialSupply <= maxSupply, "Initial supply exceeds maximum");
        require(maxSupply <= type(uint256).max / TOKEN_SCALE, "Supply scaling overflow");

        vm.startBroadcast(key);
        deployed = new QryntexTestToken(
            tokenName,
            tokenSymbol,
            initialSupply * TOKEN_SCALE,
            maxSupply * TOKEN_SCALE
        );
        vm.stopBroadcast();
    }
}
