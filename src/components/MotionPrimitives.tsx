import React from 'react';
import { motion } from 'motion/react';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface AnimatedHeadlineProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  immediate?: boolean;
  delay?: number;
}

export const AnimatedHeadline: React.FC<AnimatedHeadlineProps> = ({
  text,
  as = 'h2',
  className = '',
  immediate = false,
  delay = 0,
}) => {
  const words = text.split(' ');
  const MotionTag = as === 'h1' ? motion.h1 : as === 'h3' ? motion.h3 : motion.h2;

  return (
    <MotionTag
      className={className}
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: { once: true, amount: 0.15 } })}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: immediate ? 0.045 : 0.035,
            delayChildren: delay,
          },
        },
      }}
    >
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: '105%', opacity: 0 },
                visible: {
                  y: '0%',
                  opacity: 1,
                  transition: { duration: 0.48, ease: EASE_OUT_EXPO },
                },
              }}
            >
              {word}
            </motion.span>
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </MotionTag>
  );
};

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
}

export const RevealBlock: React.FC<RevealBlockProps> = ({
  children,
  className = '',
  delay = 0,
  y = 16,
  immediate = false,
}) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.1 },
          })}
      transition={{ duration: 0.48, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedIconFrameProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const AnimatedIconFrame: React.FC<AnimatedIconFrameProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  return (
    <motion.span
      className={className}
      initial={{ opacity: 0, scale: 0.78, rotate: -6 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      whileHover={{ scale: 1.1, rotate: 3 }}
      transition={{ duration: 0.35, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.span>
  );
};
