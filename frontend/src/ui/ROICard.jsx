import React from "react";
import PropTypes from "prop-types";
import Card from "./Card";
import { socialNumber } from "../utils/formatNumber";

const ROICard = ({ score, reach, ctr, lead }) => {
    return (
        <Card value={{ badge: "AI Analysis" }}>
            <Card.Header>ROI Analysis</Card.Header>
            <Card.Body>
                <p className="text-4xl text-center mb-4 font-bold text-blue-600">
                    {score ? score : "--"}
                    <span className="font-normal text-gray-500">/100</span>
                </p>
                {reach && (
                    <>
                        <p className="font-bold">
                            Expected Reach:
                            <span className="font-bold text-blue-600">
                                {" "}
                                ~ {socialNumber(reach)}
                            </span>
                        </p>
                        <p className="font-bold">
                            Estimated CTR:
                            <span className="font-bold text-blue-600">
                                {" "}
                                ~ {ctr}
                            </span>{" "}
                        </p>
                        <p className="font-bold">
                            Lead Potential:
                            <span className="font-bold text-gray-500">
                                {" "}
                                ~ {lead}
                            </span>{" "}
                        </p>
                    </>
                )}
            </Card.Body>
            <Card.Footer>AI-based estimation</Card.Footer>
        </Card>
    );
};

ROICard.propTypes = {
    score: PropTypes.number,
    reach: PropTypes.number,
    ctr: PropTypes.string,
    lead: PropTypes.string,
};

export default ROICard;
