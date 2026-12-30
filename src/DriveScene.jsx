import React, { useState } from 'react';
import referenceDrive from './reference-drive.svg?raw';

const driveMarkup = referenceDrive.replaceAll('href="/drive/', `href="${import.meta.env.BASE_URL}drive/`);

export default function DriveScene() {
  const [night, setNight] = useState(false);
  const classes = ['hero-art', 'drive-player', night && 'night-drive'].filter(Boolean).join(' ');
  return <div className="drive-scene">
    <div className={classes} aria-hidden="true" dangerouslySetInnerHTML={{ __html: driveMarkup }} />
    <div className="drive-controls">
      <button className="motion-toggle" type="button" onClick={() => setNight(value => !value)} aria-pressed={night}>
        <span aria-hidden="true">☾</span> Night drive
      </button>
    </div>
  </div>;
}
