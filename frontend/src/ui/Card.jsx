import React, { createContext, useContext } from "react";
import PropTypes from "prop-types";

const CardContext = createContext();

const Card = ({ children, className = "", value = {} }) => {
  return (
    <CardContext.Provider value={value}>
      <div className={`bg-white rounded shadow ${className}`}>
        {children}
      </div>
    </CardContext.Provider>
  );
};


const useCard = () => useContext(CardContext);

const CardHeader = ({ children, className = "" }) => {
  const { badge } = useCard();
  return (
    <div className={`px-4 py-2 border-b font-semibold flex justify-between items-center ${className}`}>
      <span>{children}</span>
      {badge && (
        <span className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded">
          {badge}
        </span>
      )}
    </div>
  );
};

const CardBody = ({ children, className = "" }) => (
  <div className={`px-4 py-3 ${className}`}>{children}</div>
);

const CardFooter = ({ children, className = "" }) => (
  <div className={`px-4 py-2 border-t text-sm text-gray-500 ${className}`}>{children}</div>
);

const CardActions = ({ children, className = "" }) => (
  <div className={`flex gap-2 mt-3 ${className}`}>{children}</div>
);


Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  value: PropTypes.object,
};

CardHeader.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

CardBody.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

CardFooter.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

CardActions.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};


Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;
Card.Actions = CardActions;

export default Card;