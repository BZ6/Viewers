import React from 'react';
import { useSystem } from '@ohif/core';

export default function CurvedMprSidePanelComponent() {
  const { commandsManager } = useSystem();

  const handleClickMPR = () => {
    commandsManager.runCommand('sendMeasurmentsMPR', {});
  };
  const handleClickRG = () => {
    commandsManager.runCommand('sendMeasurmentsRG', {});
  };

  return (
    <div className="text-white">
      <p>Curved MPR</p>
      <button className="btn border-2 border-solid border-white" onClick={handleClickMPR}>
        Send Measurements
      </button>
      <p>RG segmentation</p>
      <button className="btn border-2 border-solid border-white" onClick={handleClickRG}>
        Send Measurements
      </button>
    </div>
  );
}
