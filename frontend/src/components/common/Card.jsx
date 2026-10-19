import React from 'react';

export const Card = ({
  children,
  className = '',
  interactive = false,
  padding = false,
  onClick,
}) => {
  const classes = [
    'card',
    interactive ? 'card-interactive' : '',
    padding ? 'card-padding' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} onClick={onClick}>
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '' }) => (
  <div className={`card-header ${className}`}>{children}</div>
);

export const CardBody = ({ children, className = '' }) => (
  <div className={`card-body ${className}`}>{children}</div>
);

export const CardFooter = ({ children, className = '' }) => (
  <div className={`card-footer ${className}`}>{children}</div>
);
