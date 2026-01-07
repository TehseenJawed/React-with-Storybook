import PropTypes from 'prop-types';
import React from 'react'

export const Text = ({color, size, label, label2, fontSize, direction}) => {
  return (
    <div className={['storybook-button', `storybook-button--${size}`].join(' ')}    
    style={{fontSize: `${fontSize}px`, color: color || 'black', display: 'flex', flexDirection: direction, gap: '10px'}}>
      <div>{label}</div>
      <div>{label2}</div>
    </div>
  )
}

Text.propTypes = {
    size: PropTypes.oneOf(['small', 'medium', 'large']),
    color: PropTypes.string,
    label: PropTypes.string.isRequired,
    label2: PropTypes.string.isRequired,
    fontSize: PropTypes.string,
    direction: PropTypes.oneOf(['row', 'column']),
}
