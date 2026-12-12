// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "../src/EvidenceAnchor.sol";

contract EvidenceAnchorTest {
    EvidenceAnchor private registry;

    function setUp() public {
        registry = new EvidenceAnchor();
    }

    function testFrontendFunctionSelector() public pure {\n        require(EvidenceAnchor.anchorEvidence.selector == 0x6147c173, "frontend selector mismatch");\n    }\n\n    function testAnchorEvidence() public {
        bytes32 evidenceHash = keccak256("qryntex:evidence:sample-001");
        bytes32 sourceHash = keccak256("https://example.org/research");

        registry.anchorEvidence(evidenceHash, sourceHash);

        EvidenceAnchor.Anchor memory stored = registry.getAnchor(evidenceHash);
        require(stored.submitter == address(this), "wrong submitter");
        require(stored.anchoredAt == uint64(block.timestamp), "wrong timestamp");
        require(stored.sourceHash == sourceHash, "wrong source hash");
        require(registry.isAnchored(evidenceHash), "not marked anchored");
    }

    function testRejectZeroEvidenceHash() public {
        (bool success,) = address(registry).call(
            abi.encodeCall(registry.anchorEvidence, (bytes32(0), keccak256("source")))
        );
        require(!success, "zero evidence hash accepted");
    }

    function testRejectZeroSourceHash() public {
        (bool success,) = address(registry).call(
            abi.encodeCall(registry.anchorEvidence, (keccak256("evidence"), bytes32(0)))
        );
        require(!success, "zero source hash accepted");
    }

    function testRejectDuplicateEvidenceHash() public {
        bytes32 evidenceHash = keccak256("qryntex:evidence:duplicate");
        bytes32 sourceHash = keccak256("source");
        registry.anchorEvidence(evidenceHash, sourceHash);

        (bool success,) = address(registry).call(
            abi.encodeCall(registry.anchorEvidence, (evidenceHash, sourceHash))
        );
        require(!success, "duplicate evidence hash accepted");
    }
}
