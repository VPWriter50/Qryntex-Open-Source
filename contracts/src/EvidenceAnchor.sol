// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title EvidenceAnchor
/// @notice Publishes tamper-evident commitments to off-chain research evidence.
/// @dev Anchoring proves that a hash was submitted at a time by an address. It
///      does not prove that the underlying evidence is true, safe, or authentic.
contract EvidenceAnchor {
    struct Anchor {
        address submitter;
        uint64 anchoredAt;
        bytes32 sourceHash;
    }

    mapping(bytes32 evidenceHash => Anchor anchorRecord) private anchors;

    event EvidenceAnchored(
        bytes32 indexed evidenceHash,
        bytes32 indexed sourceHash,
        address indexed submitter,
        uint64 anchoredAt
    );

    error ZeroEvidenceHash();
    error ZeroSourceHash();
    error EvidenceAlreadyAnchored(bytes32 evidenceHash);

    /// @notice Anchor a commitment to an evidence payload and its source.
    /// @param evidenceHash Hash of a canonical evidence payload. Do not submit
    ///        personal, confidential, or commercially sensitive raw content.
    /// @param sourceHash Hash of the canonical source reference/metadata.
    function anchorEvidence(bytes32 evidenceHash, bytes32 sourceHash) external {
        if (evidenceHash == bytes32(0)) revert ZeroEvidenceHash();
        if (sourceHash == bytes32(0)) revert ZeroSourceHash();
        if (anchors[evidenceHash].anchoredAt != 0) {
            revert EvidenceAlreadyAnchored(evidenceHash);
        }

        uint64 timestamp = uint64(block.timestamp);
        anchors[evidenceHash] = Anchor({
            submitter: msg.sender,
            anchoredAt: timestamp,
            sourceHash: sourceHash
        });

        emit EvidenceAnchored(evidenceHash, sourceHash, msg.sender, timestamp);
    }

    /// @notice Read the recorded commitment details.
    function getAnchor(bytes32 evidenceHash) external view returns (Anchor memory) {
        return anchors[evidenceHash];
    }

    /// @notice Check whether a commitment has been anchored.
    function isAnchored(bytes32 evidenceHash) external view returns (bool) {
        return anchors[evidenceHash].anchoredAt != 0;
    }
}
