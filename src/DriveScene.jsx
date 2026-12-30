import React, { useState } from 'react';
import referenceDrive from './reference-drive.svg?raw';

export default function DriveScene() {
  const [night, setNight] = useState(false);
  const classes = ['hero-art', 'drive-player', night && 'night-drive'].filter(Boolean).join(' ');
  return <>
    <div className={classes} aria-hidden="true" dangerouslySetInnerHTML={{ __html: referenceDrive }} />
    <div className="drive-controls">
      <button className="motion-toggle" type="button" onClick={() => setNight(value => !value)} aria-pressed={night}>
        <span aria-hidden="true">☾</span> Night drive
      </button>
    </div>
  </>;
}
