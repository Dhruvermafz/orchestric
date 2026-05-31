'use client';

import { memo } from 'react';
import { getBezierPath } from '@xyflow/react';
import { motion } from 'framer-motion';

const CustomEdge = memo(({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  data,
}) => {
  const [edgePath] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });
  
  const isActive = data?.active;
  
  return (
    <>
      <path
        id={id}
        style={style}
        className="react-flow__edge-path stroke-gray-700"
        d={edgePath}
        markerEnd={markerEnd}
        strokeWidth={2}
      />
      
      {isActive && (
        <>
          <motion.circle
            r="4"
            fill="#3b82f6"
            initial={{ offsetDistance: '0%', opacity: 1 }}
            animate={{ offsetDistance: '100%', opacity: [1, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          >
            <animateMotion dur="1.5s" repeatCount="indefinite">
              <mpath href={`#${id}`} />
            </animateMotion>
          </motion.circle>
          
          <path
            d={edgePath}
            className="stroke-blue-500"
            strokeWidth={2}
            fill="none"
            style={{
              animation: 'pulse 1.5s ease-in-out infinite',
            }}
          />
        </>
      )}
    </>
  );
});

CustomEdge.displayName = 'CustomEdge';

export default CustomEdge;
