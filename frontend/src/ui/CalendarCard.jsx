import React from "react";
import PropTypes from "prop-types";
import Calendar from "react-calendar";
import Card from "./Card";
import "react-calendar/dist/Calendar.css";

const CalendarCard = ({ date, onChange, suggestion }) => {
  return (
    <Card value={{ badge: "AI Suggestion" }}>
      <Card.Header>Next Post Idea</Card.Header>
      <Card.Body>
        <Calendar value={date} onChange={onChange} />
        {suggestion && (
          <p className="mt-4 text-lg">
            📅 {date.toDateString()} → <span className="font-light text-gray-500">{suggestion}</span>
          </p>
        )}
        <p className="text-sm text-gray-500 mt-2">
          Click on a date to get an AI-powered suggestion for your next post.
        </p>
      </Card.Body>
      <Card.Footer>Powered by AI</Card.Footer>
    </Card>
  );
};

CalendarCard.propTypes = {
  date: PropTypes.instanceOf(Date).isRequired,
  onChange: PropTypes.func.isRequired,
  suggestion: PropTypes.string,
};

export default CalendarCard;