import { create } from 'zustand';

const cameraPresets = {
  free: { position: [7.4, 2.7, 7.8], target: [0, 0.9, 0] },
  front: { position: [0, 1.5, 6.5], target: [0, 1.1, 0] },
  rear: { position: [0, 1.5, -6.5], target: [0, 1, 0] },
  top: { position: [0, 6.4, 0.1], target: [0, 0.4, 0] },
  side: { position: [6.8, 1.7, 0], target: [0, 1.05, 0] },
  interior: { position: [0.18, 1.35, 0.65], target: [0, 1.15, -1.8] },
  engine: { position: [0, 1.65, -2.25], target: [0, 0.9, -1.1] },
  wheel: { position: [2.7, 0.75, 2.2], target: [2.05, 0.45, 1.7] },
  door: { position: [3.6, 1.3, 2], target: [2.2, 1.1, 1.25] },
  dashboard: { position: [0.12, 1.25, 0.75], target: [0, 1.12, -0.85] }
};

const defaultSpecs = {
  horsepower: 1480,
  torque: 1680,
  topSpeed: 442,
  zeroToHundred: 2.02,
  quarterMile: 8.86,
  weight: 1420,
  powerToWeight: 1.04,
  driveType: 'AWD Vectoring',
  transmission: '7-Speed Electro-Hydraulic',
  fuelType: 'Hybrid E-Fuel Ready',
  battery: '28 kWh Solid-State Assist',
  aerodynamics: 'Active Aero with Vector Spoiler',
  dragCoefficient: 0.28
};

const hotspotDetails = {
  engine: true,
  seats: true,
  dashboard: true,
  brakes: true,
  spoiler: true,
  diffuser: true,
  turbo: true,
  battery: true,
  suspension: true
};

const useConfiguratorStore = create((set, get) => ({
  brand: 'AURORA',
  modelName: 'Hyper GT',
  heroLoaded: false,
  finish: 'Metallic',
  paintColor: '#b00024',
  accentColor: '#11131a',
  secondaryColor: '#9c9da3',
  twoTone: true,
  wheelStyle: 'Turbine Forged',
  wheelSize: 21,
  wheelColor: '#111111',
  caliperColor: '#f8c440',
  brakeDisc: 'Carbon Ceramic',
  tireBranding: 'P Zero Trofeo R',
  steerAngle: 0,
  autoRotate: true,
  engineRunning: false,
  rpm: 920,
  headlights: true,
  drl: true,
  brakeLights: false,
  hazards: false,
  ambientLights: true,
  hoodOpen: false,
  trunkOpen: false,
  doors: {
    driver: false,
    passenger: false
  },
  spoilerDeployed: false,
  dashboardMode: 'Strada',
  interiorMaterial: 'Black Alcantara',
  seatColor: '#1f2027',
  stitchColor: '#d7b06a',
  activePanel: 'paint',
  activeHotspot: null,
  activeModal: null,
  mute: false,
  volume: 0.55,
  cameraView: 'free',
  cameraPresets,
  specs: defaultSpecs,
  hotspotDetails,
  setHeroLoaded: (heroLoaded) => set({ heroLoaded }),
  setPaintColor: (paintColor) => set({ paintColor }),
  setAccentColor: (accentColor) => set({ accentColor }),
  setSecondaryColor: (secondaryColor) => set({ secondaryColor }),
  setTwoTone: (twoTone) => set({ twoTone }),
  setFinish: (finish) => set({ finish }),
  setWheelStyle: (wheelStyle) => set({ wheelStyle }),
  setWheelSize: (wheelSize) => set({ wheelSize }),
  setWheelColor: (wheelColor) => set({ wheelColor }),
  setCaliperColor: (caliperColor) => set({ caliperColor }),
  setBrakeDisc: (brakeDisc) => set({ brakeDisc }),
  setTireBranding: (tireBranding) => set({ tireBranding }),
  setSteerAngle: (steerAngle) => set({ steerAngle }),
  setAutoRotate: (autoRotate) => set({ autoRotate }),
  setEngineRunning: (engineRunning) =>
    set((state) => ({
      engineRunning,
      rpm: engineRunning ? Math.max(state.rpm, 1280) : 920,
      spoilerDeployed: engineRunning || state.spoilerDeployed
    })),
  setRpm: (rpm) =>
    set({
      rpm,
      brakeLights: rpm < 1100 ? false : get().brakeLights,
      spoilerDeployed: rpm > 3400 || get().spoilerDeployed
    }),
  setHeadlights: (headlights) => set({ headlights }),
  setDRL: (drl) => set({ drl }),
  setBrakeLights: (brakeLights) => set({ brakeLights }),
  setHazards: (hazards) => set({ hazards }),
  setAmbientLights: (ambientLights) => set({ ambientLights }),
  setHoodOpen: (hoodOpen) => set({ hoodOpen, cameraView: hoodOpen ? 'engine' : get().cameraView }),
  setTrunkOpen: (trunkOpen) => set({ trunkOpen }),
  setDoors: (doors) => set((state) => ({ doors: { ...state.doors, ...doors } })),
  openDriverDoor: () => set((state) => ({ doors: { ...state.doors, driver: true }, cameraView: 'door' })),
  openPassengerDoor: () => set((state) => ({ doors: { ...state.doors, passenger: true }, cameraView: 'door' })),
  openBothDoors: () => set({ doors: { driver: true, passenger: true }, cameraView: 'door' }),
  closeDoors: () => set({ doors: { driver: false, passenger: false } }),
  setSpoilerDeployed: (spoilerDeployed) => set({ spoilerDeployed }),
  setDashboardMode: (dashboardMode) => set({ dashboardMode }),
  setInteriorMaterial: (interiorMaterial) => set({ interiorMaterial }),
  setSeatColor: (seatColor) => set({ seatColor }),
  setStitchColor: (stitchColor) => set({ stitchColor }),
  setActivePanel: (activePanel) => set({ activePanel }),
  setActiveHotspot: (activeHotspot) => set({ activeHotspot, activeModal: activeHotspot ? 'hotspot' : get().activeModal }),
  setActiveModal: (activeModal) => set({ activeModal }),
  setMute: (mute) => set({ mute }),
  setVolume: (volume) => set({ volume }),
  setCameraView: (cameraView) => set({ cameraView }),
  cycleDriveMode: () => {
    const order = ['Strada', 'Sport', 'Corsa', 'Qualify'];
    const current = get().dashboardMode;
    const index = order.indexOf(current);
    set({ dashboardMode: order[(index + 1) % order.length] });
  }
}));

export default useConfiguratorStore;
