import React from 'react';
import { motion } from 'framer-motion';

const PageHeader = ({ title, subtitle, actions }) => {
  return (
    <motion.div
      className=" text-black mb-8 bg-gradient-to-r from-brand-primary to-brand-primary-light rounded-2xl p-6 shadow-lg overflow-hidden relative"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -m-12 z-0"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -m-8 z-0"></div>

      <div className="flex justify-between items-center relative z-10">
        <div>
          <motion.h1
            className="text-2xl font-bold text-black"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.3 }}
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              className="text-black/80 mt-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.3 }}
            >
              {subtitle}
            </motion.p>
          )}
        </div>

        {actions && (
          <motion.div
            className="flex space-x-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.3 }}
          >
            {actions}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default PageHeader;