import React from 'react';
import PremiumButton from '../Buttons/PremiumButton.jsx';
import useConfiguratorStore from '../Store/useConfiguratorStore.jsx';

function DoorControls() {
  const hoodOpen = useConfiguratorStore((state) => state.hoodOpen);
  const trunkOpen = useConfiguratorStore((state) => state.trunkOpen);
  const doors = useConfiguratorStore((state) => state.doors);
  const openDriverDoor = useConfiguratorStore((state) => state.openDriverDoor);
  const openPassengerDoor = useConfiguratorStore((state) => state.openPassengerDoor);
  const openBothDoors = useConfiguratorStore((state) => state.openBothDoors);
  const closeDoors = useConfiguratorStore((state) => state.closeDoors);
  const setHoodOpen = useConfiguratorStore((state) => state.setHoodOpen);
  const setTrunkOpen = useConfiguratorStore((state) => state.setTrunkOpen);

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <PremiumButton variant="secondary" onClick={openDriverDoor} fullWidth>
        {doors.driver ? 'Driver door open' : 'Open driver door'}
      </PremiumButton>
      <PremiumButton variant="secondary" onClick={openPassengerDoor} fullWidth>
        {doors.passenger ? 'Passenger door open' : 'Open passenger door'}
      </PremiumButton>
      <PremiumButton variant="secondary" onClick={openBothDoors} fullWidth>
        Open both doors
      </PremiumButton>
      <PremiumButton variant="ghost" onClick={closeDoors} fullWidth>
        Close doors
      </PremiumButton>
      <PremiumButton variant={hoodOpen ? 'primary' : 'secondary'} onClick={() => setHoodOpen(!hoodOpen)} fullWidth>
        {hoodOpen ? 'Close hood' : 'Open hood'}
      </PremiumButton>
      <PremiumButton variant={trunkOpen ? 'primary' : 'secondary'} onClick={() => setTrunkOpen(!trunkOpen)} fullWidth>
        {trunkOpen ? 'Close trunk' : 'Open trunk'}
      </PremiumButton>
    </div>
  );
}

export default DoorControls;
