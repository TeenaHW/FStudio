import React from 'react';
import { motion } from 'framer-motion';

const Card = ({
  children,
  title,
  footer,
  className = '',
  headerClassName = '',
  bodyClassName = '',
  footerClassName = '',
  animate = false
}) => {
  const CardComponent = animate ? motion.div : 'div';
  const animationProps = animate ? {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.3 },
    whileHover: { y: -3 },
  } : {};

  return (
    <CardComponent
      className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 ${className}`}
      {...animationProps}
    >
      {title && (
        <div className={`px-6 py-4 border-b border-gray-100 ${headerClassName || 'bg-brand-primary/10'}`}>
          {typeof title === 'string' ? (
            <h3 className="font-semibold text-gray-800">{title}</h3>
          ) : (
            title
          )}
        </div>
      )}

      <div className={`p-6 ${bodyClassName}`}>
        {children}
      </div>

      {footer && (
        <div className={`px-6 py-4 bg-gray-50 border-t border-gray-100 ${footerClassName}`}>
          {footer}
        </div>
      )}
    </CardComponent>
  );
};

export default Card;