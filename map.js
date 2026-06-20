// ── Image dimensions (6226 × 4788) ───────────────────────
const IMG_W = 6226;
const IMG_H = 4788;

// ── Initialize map ────────────────────────────────────────
const map = L.map('map', {
  crs: L.CRS.Simple,
  minZoom: -2,
  maxZoom: 3,
  zoomSnap: 0.25,
  zoomDelta: 0.5,
  zoomControl: true,
});

const bounds = [[0, 0], [IMG_H, IMG_W]];
L.imageOverlay('ridgeway.png', bounds).addTo(map);
map.fitBounds(bounds);
map.setMaxBounds([[- IMG_H * 0.2, -IMG_W * 0.2], [IMG_H * 1.2, IMG_W * 1.2]]);

// ── Layer groups ──────────────────────────────────────────
const layers = {
  gov:         L.layerGroup().addTo(map),
  transport:   L.layerGroup().addTo(map),
  poi:         L.layerGroup().addTo(map),
  residential: L.layerGroup().addTo(map),
  streets:     L.layerGroup().addTo(map),
  zones:       L.layerGroup().addTo(map),
};

// ── Pin factory ───────────────────────────────────────────
function makeIcon(type, emoji) {
  return L.divIcon({
    className: '',
    html: `<div class="map-pin ${type}"><span>${emoji}</span></div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -36],
  });
}

// ── Open sidebar ──────────────────────────────────────────
function openSidebar(pin) {
  const sidebar  = document.getElementById('sidebar');
  const sbTag    = document.getElementById('sb-tag');
  const sbName   = document.getElementById('sb-name');
  const sbDesc   = document.getElementById('sb-desc');
  const sbDetails = document.getElementById('sb-details');

  sbTag.className  = `sb-tag ${pin.type}`;
  sbTag.textContent = pin.tag;
  sbName.textContent = pin.name;
  sbDesc.textContent = pin.desc;

  sbDetails.innerHTML = pin.details
    .map(d => `
      <div class="detail-row">
        <span class="detail-label">${d.label}</span>
        <span class="detail-value">${d.value}</span>
      </div>`)
    .join('');

  sidebar.classList.remove('collapsed');
}

function closeSidebar() {
  document.getElementById('sidebar').classList.add('collapsed');
}

// ── Pin data ──────────────────────────────────────────────
// Coordinates are [y, x] in image pixels (origin = bottom-left in Leaflet Simple CRS)
// To find coordinates: open the map, check the coords display in the bottom-left corner
// while hovering, then update these values.
//
// IMPORTANT: In Leaflet Simple CRS the Y axis is INVERTED compared to image pixels.
// Formula: leafletY = IMG_H - imagePixelY
// So if a location is 1200px from the TOP of your image: leafletY = 4788 - 1200 = 3588
//
// The rough coordinates below are estimated from the map layout.
// Use the coord display in the bottom-left to fine-tune after you deploy.

const PINS = [

  // ── GOVERNMENT ─────────────────────────────────────────
  {
    coords: [1400, 4350],
    type: 'gov',
    tag: 'Government',
    emoji: '🏛',
    name: 'State Capitol',
    desc: 'Seat of Ridgeway\'s state legislature. Home to both chambers of the General Assembly and the Governor\'s ceremonial office.',
    details: [
      { label: 'Zone',     value: 'Capitol District' },
      { label: 'Status',   value: 'Operational' },
      { label: 'Access',   value: 'Public' },
    ]
  },
  {
    coords: [1250, 4500],
    type: 'gov',
    tag: 'Government',
    emoji: '📋',
    name: 'Department of State',
    desc: 'OneAccess Portal administration. Issues press credentials, business registrations, and official state documents under the Code of Statutes.',
    details: [
      { label: 'Secretary', value: 'robloxrules756' },
      { label: 'Portal',    value: 'OneAccess System' },
      { label: 'Status',    value: 'Operational' },
    ]
  },
  {
    coords: [1100, 4200],
    type: 'gov',
    tag: 'Government',
    emoji: '⚖️',
    name: 'Ridgeway Supreme Court',
    desc: 'Highest judicial authority in Ridgeway County. Handles constitutional review and appeals from lower courts.',
    details: [
      { label: 'Zone',   value: 'Capitol District' },
      { label: 'Status', value: 'Active' },
    ]
  },
  {
    coords: [1550, 4600],
    type: 'gov',
    tag: 'Government',
    emoji: '🚔',
    name: 'Ridgeway Police Department HQ',
    desc: 'Central law enforcement headquarters. Coordinates patrol operations and interagency communications across the county.',
    details: [
      { label: 'Jurisdiction', value: 'County-wide' },
      { label: 'Status',       value: 'Operational' },
    ]
  },

  // ── TRANSIT ────────────────────────────────────────────
  {
    coords: [1050, 2380],
    type: 'transport',
    tag: 'Transit',
    emoji: '✈️',
    name: 'Ridgeway International Airport',
    desc: 'Primary commercial airport serving Ridgeway County. Features two active runways and a passenger terminal with international connections.',
    details: [
      { label: 'Runways',   value: '2 active' },
      { label: 'Type',      value: 'Commercial / International' },
      { label: 'Status',    value: 'Operational' },
    ]
  },
  {
    coords: [3050, 500],
    type: 'transport',
    tag: 'Transit',
    emoji: '🚢',
    name: 'West Harbor',
    desc: 'Commercial seaport and ferry terminal on the western coast. Handles freight shipping and passenger ferry connections.',
    details: [
      { label: 'Type',   value: 'Commercial Port' },
      { label: 'Access', value: 'Public / Freight' },
      { label: 'Status', value: 'Operational' },
    ]
  },
  {
    coords: [2800, 2200],
    type: 'transport',
    tag: 'Transit',
    emoji: '🚉',
    name: 'Central Rail Station',
    desc: 'Main railway hub connecting Ridgeway\'s northern and southern regions. Commuter and freight services.',
    details: [
      { label: 'Lines',  value: 'North–South Main Line' },
      { label: 'Status', value: 'Operational' },
    ]
  },

  // ── POINTS OF INTEREST ─────────────────────────────────
  {
    coords: [3500, 2400],
    type: 'poi',
    tag: 'Point of interest',
    emoji: '🏙',
    name: 'Downtown District',
    desc: 'Ridgeway\'s primary commercial corridor. Home to major businesses operating under the Big Beautiful Business Act. High foot traffic and mixed-use development.',
    details: [
      { label: 'Statute',  value: 'Big Beautiful Business Act' },
      { label: 'Zone',     value: 'Mixed Commercial' },
      { label: 'Census',   value: 'High density' },
    ]
  },
  {
    coords: [3600, 2400],
    type: 'poi',
    tag: 'Point of interest',
    emoji: '🏨',
    name: 'Ridgeway Business Center',
    desc: 'Corporate office complex and registered business registry location. Businesses register under the Department of State portal.',
    details: [
      { label: 'Registry', value: 'Dept. of State' },
      { label: 'Zone',     value: 'Commercial' },
    ]
  },
  {
    coords: [3600, 1300],
    type: 'poi',
    tag: 'Point of interest',
    emoji: '⛰️',
    name: 'Summit Overlook',
    desc: 'Natural park area and the highest elevation point in Ridgeway County. Popular hiking and recreation destination.',
    details: [
      { label: 'Type',     value: 'Natural Park' },
      { label: 'Access',   value: 'Public' },
    ]
  },
  {
    coords: [4300, 3750],
    type: 'poi',
    tag: 'Point of interest',
    emoji: '🌾',
    name: 'Agricultural District',
    desc: 'Protected farming and rural land in eastern Ridgeway County. Seasonal crops and established rural homesteads.',
    details: [
      { label: 'Land use', value: 'Agricultural (protected)' },
      { label: 'Zone',     value: 'Rural East' },
    ]
  },
  {
    coords: [2400, 3700],
    type: 'poi',
    tag: 'Point of interest',
    emoji: '🏥',
    name: 'Ridgeway General Hospital',
    desc: 'Primary medical facility serving the county. Emergency services and specialist care.',
    details: [
      { label: 'Type',   value: 'Public Hospital' },
      { label: 'Status', value: 'Operational' },
    ]
  },
  {
    coords: [2000, 3900],
    type: 'poi',
    tag: 'Point of interest',
    emoji: '📰',
    name: 'Ridgeway Press Building',
    desc: 'Home of Ridgeway\'s licensed media organizations. Press pass issuance governed under the Ridgeway Press Rights Statute and Media Fairness Act.',
    details: [
      { label: 'Statute',  value: 'Press Rights Act' },
      { label: 'Registry', value: 'Dept. of State' },
    ]
  },

  // ── RESIDENTIAL ────────────────────────────────────────
  {
    coords: [2200, 2800],
    type: 'residential',
    tag: 'Residential',
    emoji: '🏘',
    name: 'Lakewood Estates',
    desc: 'Primary suburban residential neighborhood. Mostly single-family homes with established community infrastructure.',
    details: [
      { label: 'Zone',         value: 'Residential Suburban' },
      { label: 'Census (est.)',  value: '14 households' },
    ]
  },
  {
    coords: [2000, 1400],
    type: 'residential',
    tag: 'Residential',
    emoji: '🏘',
    name: 'Westview Neighborhood',
    desc: 'Mixed residential and small commercial zone on the western side of the county. High census response rate in the 2026 State Census.',
    details: [
      { label: 'Zone',   value: 'Residential / Mixed' },
      { label: 'Census', value: 'High response rate' },
    ]
  },
  {
    coords: [1600, 850],
    type: 'residential',
    tag: 'Residential',
    emoji: '🏘',
    name: 'Harbor Heights',
    desc: 'Coastal residential district near West Harbor. Waterfront properties and fishing community.',
    details: [
      { label: 'Zone',   value: 'Residential Coastal' },
      { label: 'Access', value: 'Harbor adjacent' },
    ]
  },
];

// ── Add pins to map ───────────────────────────────────────
PINS.forEach(pin => {
  const marker = L.marker(pin.coords, {
    icon: makeIcon(pin.type, pin.emoji),
    title: pin.name,
  }).addTo(layers[pin.type]);

  marker.on('click', () => openSidebar(pin));
});

// ── Street / road labels ──────────────────────────────────
// These use invisible markers with text-only divIcons.
// Adjust coords after deployment using the coord display.
const STREETS = [
  { coords: [2200, 3100], label: 'Capitol Blvd' },
  { coords: [2900, 3000], label: 'Main Ave' },
  { coords: [3200, 1800], label: 'Harbor Dr' },
  { coords: [4000, 2000], label: 'North Ridge Rd' },
  { coords: [1800, 3600], label: 'Eastern Hwy' },
  { coords: [2600, 4000], label: 'County Rd 1' },
  { coords: [1200, 3000], label: 'Airport Connector' },
  { coords: [3700, 3200], label: 'Commerce St' },
  { coords: [2500, 1200], label: 'Westside Blvd' },
];

STREETS.forEach(s => {
  L.marker(s.coords, {
    icon: L.divIcon({
      className: 'street-label',
      html: s.label,
      iconAnchor: [0, 0],
    }),
    interactive: false,
    keyboard: false,
  }).addTo(layers.streets);
});

// ── District zone overlays ────────────────────────────────
// Each zone is a polygon. Coordinates are [y, x] pairs.
// These are rough outlines — fine-tune after deployment.
const ZONES = [
  {
    name: 'Capitol District',
    coords: [
      [800,  3900], [800,  5000],
      [2000, 5000], [2000, 3900],
    ],
    color: '#4a6fa5',
    desc: 'Seat of Ridgeway state government. Restricted development zone.',
  },
  {
    name: 'Downtown Commercial',
    coords: [
      [2800, 2000], [2800, 3200],
      [3800, 3200], [3800, 2000],
    ],
    color: '#c0563a',
    desc: 'Primary commercial district under the Big Beautiful Business Act.',
  },
  {
    name: 'West Harbor Zone',
    coords: [
      [2600, 200], [2600, 1000],
      [3800, 1000], [3800, 200],
    ],
    color: '#3a8a5a',
    desc: 'Commercial port and maritime district.',
  },
  {
    name: 'Agricultural Reserve',
    coords: [
      [3800, 3400], [3800, 5800],
      [4700, 5800], [4700, 3400],
    ],
    color: '#4aaa6d',
    desc: 'Protected agricultural land in eastern Ridgeway.',
  },
];

ZONES.forEach(zone => {
  L.polygon(zone.coords, {
    color: zone.color,
    fillColor: zone.color,
    fillOpacity: 0.08,
    weight: 1.5,
    opacity: 0.4,
    dashArray: '6 4',
  })
  .bindTooltip(zone.name, {
    permanent: false,
    className: 'zone-tooltip',
    direction: 'center',
  })
  .on('click', () => {
    openSidebar({
      type: 'poi',
      tag: 'District Zone',
      name: zone.name,
      desc: zone.desc,
      details: [{ label: 'Type', value: 'District Overlay' }],
    });
  })
  .addTo(layers.zones);
});

// ── Layer toggle function (called from HTML) ──────────────
function toggleLayer(name, visible) {
  if (visible) {
    layers[name].addTo(map);
  } else {
    map.removeLayer(layers[name]);
  }
}

// ── Coordinate display (helps you fine-tune pin positions) ─
const coordsEl = document.getElementById('coords-display');
map.on('mousemove', e => {
  const y = Math.round(e.latlng.lat);
  const x = Math.round(e.latlng.lng);
  coordsEl.textContent = `y: ${y}  x: ${x}`;
});

// ── Close sidebar when clicking the map ───────────────────
map.on('click', () => closeSidebar());
