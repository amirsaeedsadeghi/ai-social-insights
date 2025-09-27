import React from "react";
import PropTypes from "prop-types";
import Card from "./Card";

const CaptionsCard = ({ captions, onCopy, onCheckROI }) => {
  return (
    <Card value={{ badge: "AI Generated" }}>
      <Card.Header>Generated Captions</Card.Header>
      <Card.Body>
        {captions.length === 0 && (
          <p className="text-gray-500 text-sm">No captions generated yet.</p>
        )}
        {captions.map((caption, i) => (
          <div key={i} className="flex justify-between items-start border-b py-2">
            <p className="text-gray-800">{caption}</p>
            <Card.Actions>
              <button
                onClick={() => onCopy(caption)}
                className="bg-gray-200 px-2 py-1 rounded text-sm"
              >
                Copy
              </button>
              <button
                onClick={() => onCheckROI(caption)}
                className="bg-green-500 text-white px-2 py-1 rounded text-sm"
              >
                ROI
              </button>
            </Card.Actions>
          </div>
        ))}
      </Card.Body>
      <Card.Footer>Generated with AI</Card.Footer>
    </Card>
  );
};

CaptionsCard.propTypes = {
  captions: PropTypes.arrayOf(PropTypes.string).isRequired,
  onCopy: PropTypes.func.isRequired,
  onCheckROI: PropTypes.func.isRequired,
};

export default CaptionsCard;