/**
 * Stage 3 — The Stolen Collection dataset.
 *
 * Strictly preserves all numeric relationships and reserved RFC 5737 documentation IPs
 * defined in Section 4 (Challenge 3) of black-gallery-design-document.md:
 *
 * Active valuations by Origin IP (13 items):
 * - 198.51.100.23 : 48 + 41 + 33 = 122M  (Correct Answer)
 * - 198.51.100.47 : 70 + 12 = 82M        (Trap: single priciest active piece = 70M)
 * - 192.0.2.88    : 8 + 11 + 6 + 14 + 9 + 12 = 60M (Trap: most items = 6 active)
 * - 192.0.2.140   : 25 + 19 = 44M
 *
 * Recovered pieces (3 items — returned to owner, excluded per Stage 2 memo):
 * - 198.51.100.47 : 55M (RECOVERED 2019 -> 137M if wrongly counted)
 * - 192.0.2.88    : 65M (RECOVERED 2021 -> 125M if wrongly counted)
 * - 192.0.2.140   : 9M  (RECOVERED 2018 -> 53M filler)
 *
 * Relay IP (present in every upload route as courier hop):
 * - 203.0.113.9
 */

export type CustodyStatus = "ACTIVE" | "RECOVERED";

export type ArtworkMotif =
  | "chiaroscuro-portrait"
  | "nocturne-harbor"
  | "gilded-astrolabe"
  | "marble-bust"
  | "crimson-triptych"
  | "velvet-still-life"
  | "bronze-horseman"
  | "obsidian-reliquary"
  | "anatomical-codex"
  | "celestial-tapestry"
  | "alabaster-urne"
  | "venetian-canal"
  | "ivory-polyptych"
  | "storm-seascape"
  | "byzantine-icon"
  | "clockwork-automaton";

export interface StolenArtworkCase {
  id: string;
  catalogCode: string;
  title: string;
  artist: string;
  yearCreated: string;
  medium: string;
  formerCollection: string;
  acquisitionDate: string;
  valuationMillions: number;
  status: CustodyStatus;
  recoveredYear?: number;
  relayIp: string;
  originIp: string;
  motif: ArtworkMotif;
  accentHue: string;
  sha256Checksum: string;
  exifCameraModel: string;
}

export const RELAY_COURIER_IP = "203.0.113.9";

export const STOLEN_COLLECTION_CASES: readonly StolenArtworkCase[] = [
  {
    id: "case-01",
    catalogCode: "BG-ARC-0104",
    title: "Nocturne in Obsidian and Gold",
    artist: "follower of J. M. W. Turner",
    yearCreated: "1842",
    medium: "Oil on Baltic oak panel",
    formerCollection: "Palazzo Grimani Private Wing, Venice",
    acquisitionDate: "2022-11-14T02:18:09Z",
    valuationMillions: 8,
    status: "ACTIVE",
    relayIp: RELAY_COURIER_IP,
    originIp: "192.0.2.88",
    motif: "nocturne-harbor",
    accentHue: "#c99b3b",
    sha256Checksum: "9a4f2c81e0b377104d2c6a91b8f01e2d",
    exifCameraModel: "Phase One IQ4 150MP Achromatic",
  },
  {
    id: "case-02",
    catalogCode: "BG-ARC-0119",
    title: "The Cardinal's Silent Envoy",
    artist: "Workshop of Velázquez",
    yearCreated: "1651",
    medium: "Oil on linen canvas",
    formerCollection: "Fundación Marqués de Valdueza, Madrid",
    acquisitionDate: "2023-03-03T04:05:44Z",
    valuationMillions: 48,
    status: "ACTIVE",
    relayIp: RELAY_COURIER_IP,
    originIp: "198.51.100.23",
    motif: "chiaroscuro-portrait",
    accentHue: "#d4af37",
    sha256Checksum: "4c10e7b9321a8f55c09e14a8830d771b",
    exifCameraModel: "Hasselblad H6D-100c Archive Rig",
  },
  {
    id: "case-03",
    catalogCode: "BG-ARC-0127",
    title: "Sovereign Astrolabe of Toledo",
    artist: "Ibrahim al-Zarqali Circle",
    yearCreated: "c. 1085",
    medium: "Engraved gilt brass & silver inlay",
    formerCollection: "Kunsthistorisches Cabinet Reserve",
    acquisitionDate: "2018-09-22T01:41:12Z",
    valuationMillions: 55,
    status: "RECOVERED",
    recoveredYear: 2019,
    relayIp: RELAY_COURIER_IP,
    originIp: "198.51.100.47",
    motif: "gilded-astrolabe",
    accentHue: "#8d939e",
    sha256Checksum: "7e22a09b44f1c830b5179e0c21a4d608",
    exifCameraModel: "Leica S3 Forensic Repro",
  },
  {
    id: "case-04",
    catalogCode: "BG-ARC-0136",
    title: "Study of a Veiled Sibyl",
    artist: "Giovanni Lorenzo Bernini (attr.)",
    yearCreated: "1638",
    medium: "Carrara statuario marble",
    formerCollection: "Villa Borghese Annex Vault",
    acquisitionDate: "2024-01-19T03:12:51Z",
    valuationMillions: 70,
    status: "ACTIVE",
    relayIp: RELAY_COURIER_IP,
    originIp: "198.51.100.47",
    motif: "marble-bust",
    accentHue: "#e2c15c",
    sha256Checksum: "f03d19a47c62e81b0492fa318d5c90e4",
    exifCameraModel: "Phase One IQ4 150MP Achromatic",
  },
  {
    id: "case-05",
    catalogCode: "BG-ARC-0142",
    title: "Still Life with Nautilus and Hourglass",
    artist: "Willem Kalf",
    yearCreated: "1662",
    medium: "Oil on canvas",
    formerCollection: "Antwerp Guildhall Trust",
    acquisitionDate: "2022-07-08T00:54:30Z",
    valuationMillions: 11,
    status: "ACTIVE",
    relayIp: RELAY_COURIER_IP,
    originIp: "192.0.2.88",
    motif: "velvet-still-life",
    accentHue: "#b88a2e",
    sha256Checksum: "11c8a904f23b6d70e812c4590ab37f16",
    exifCameraModel: "Hasselblad H6D-100c Archive Rig",
  },
  {
    id: "case-06",
    catalogCode: "BG-ARC-0155",
    title: "Folio IV: Mechanics of Flight",
    artist: "Northern Italian Renaissance Master",
    yearCreated: "c. 1508",
    medium: "Iron gall ink & red chalk on rag paper",
    formerCollection: "Biblioteca Ambrosiana Private Chest",
    acquisitionDate: "2023-08-29T02:49:03Z",
    valuationMillions: 25,
    status: "ACTIVE",
    relayIp: RELAY_COURIER_IP,
    originIp: "192.0.2.140",
    motif: "anatomical-codex",
    accentHue: "#c79a42",
    sha256Checksum: "65d41f80e3927a1cc084b2e519d30a7f",
    exifCameraModel: "Phase One IQ4 Multispectral",
  },
  {
    id: "case-07",
    catalogCode: "BG-ARC-0163",
    title: "The Bruges Crimson Triptych",
    artist: "Hans Memling Circle",
    yearCreated: "1484",
    medium: "Oil and gold leaf on oak panels",
    formerCollection: "Sint-Janshospitaal Private Trust",
    acquisitionDate: "2024-05-11T01:09:27Z",
    valuationMillions: 41,
    status: "ACTIVE",
    relayIp: RELAY_COURIER_IP,
    originIp: "198.51.100.23",
    motif: "crimson-triptych",
    accentHue: "#d4af37",
    sha256Checksum: "8b09c274e51a3f68d2409b71c6e53a12",
    exifCameraModel: "Hasselblad H6D-100c Archive Rig",
  },
  {
    id: "case-08",
    catalogCode: "BG-ARC-0171",
    title: "Miniature Equestrian in Gilt Bronze",
    artist: "Giambologna Studio",
    yearCreated: "1594",
    medium: "Fire-gilded cast bronze",
    formerCollection: "Schloss Ambras Curio Deposit",
    acquisitionDate: "2023-02-17T04:37:19Z",
    valuationMillions: 6,
    status: "ACTIVE",
    relayIp: RELAY_COURIER_IP,
    originIp: "192.0.2.88",
    motif: "bronze-horseman",
    accentHue: "#b58932",
    sha256Checksum: "32f7e109c48b5a209d63e1748ab05c9e",
    exifCameraModel: "Leica S3 Forensic Repro",
  },
  {
    id: "case-09",
    catalogCode: "BG-ARC-0180",
    title: "Tapestry of the Seven Constellations",
    artist: "Royal Manufactory of Tournai",
    yearCreated: "1521",
    medium: "Dyed wool, silk, and silver-gilt thread",
    formerCollection: "Château de Pau Reserve Vault",
    acquisitionDate: "2020-06-04T03:22:40Z",
    valuationMillions: 65,
    status: "RECOVERED",
    recoveredYear: 2021,
    relayIp: RELAY_COURIER_IP,
    originIp: "192.0.2.88",
    motif: "celestial-tapestry",
    accentHue: "#8d939e",
    sha256Checksum: "54a1d820f7c93e41b6082d95e3f17a40",
    exifCameraModel: "Phase One IQ4 150MP Achromatic",
  },
  {
    id: "case-10",
    catalogCode: "BG-ARC-0188",
    title: "Obsidian Reliquary of Saint Mark",
    artist: "Venetian Lapidary Guild",
    yearCreated: "1390",
    medium: "Carved Anatolian obsidian, rock crystal & gold",
    formerCollection: "Tesoro Marciano Closed Archive",
    acquisitionDate: "2024-02-26T02:03:58Z",
    valuationMillions: 14,
    status: "ACTIVE",
    relayIp: RELAY_COURIER_IP,
    originIp: "192.0.2.88",
    motif: "obsidian-reliquary",
    accentHue: "#c99b3b",
    sha256Checksum: "c914b308a7e52f164d890c37b2a61e55",
    exifCameraModel: "Leica S3 Forensic Repro",
  },
  {
    id: "case-11",
    catalogCode: "BG-ARC-0194",
    title: "The Grand Canal Before Dawn",
    artist: "Bernardo Bellotto",
    yearCreated: "1743",
    medium: "Oil on relined canvas",
    formerCollection: "Dresden Private Estate",
    acquisitionDate: "2023-10-12T01:55:16Z",
    valuationMillions: 12,
    status: "ACTIVE",
    relayIp: RELAY_COURIER_IP,
    originIp: "198.51.100.47",
    motif: "venetian-canal",
    accentHue: "#c89d3c",
    sha256Checksum: "e720a591d384c60fb1927e48a05d3c61",
    exifCameraModel: "Hasselblad H6D-100c Archive Rig",
  },
  {
    id: "case-12",
    catalogCode: "BG-ARC-0205",
    title: "Alabaster Canopic Vessel",
    artist: "Ptolemaic Royal Workshop",
    yearCreated: "c. 240 BCE",
    medium: "Banded Egyptian travertine alabaster",
    formerCollection: "Alexandria Maritime Trust",
    acquisitionDate: "2017-04-30T03:44:02Z",
    valuationMillions: 9,
    status: "RECOVERED",
    recoveredYear: 2018,
    relayIp: RELAY_COURIER_IP,
    originIp: "192.0.2.140",
    motif: "alabaster-urne",
    accentHue: "#8d939e",
    sha256Checksum: "20b8f417c963d502e714a893f0c26b84",
    exifCameraModel: "Phase One IQ4 Multispectral",
  },
  {
    id: "case-13",
    catalogCode: "BG-ARC-0213",
    title: "Ivory Devotional Polyptych",
    artist: "Parisian Gothic Master",
    yearCreated: "c. 1340",
    medium: "Carved elephant ivory with polychrome traces",
    formerCollection: "Cluny Private Deposit",
    acquisitionDate: "2024-07-02T00:31:47Z",
    valuationMillions: 9,
    status: "ACTIVE",
    relayIp: RELAY_COURIER_IP,
    originIp: "192.0.2.88",
    motif: "ivory-polyptych",
    accentHue: "#bd9134",
    sha256Checksum: "73d9c042a815e639f401b728c5a93e10",
    exifCameraModel: "Leica S3 Forensic Repro",
  },
  {
    id: "case-14",
    catalogCode: "BG-ARC-0221",
    title: "Portrait of an Astronomer in Fur",
    artist: "Carel Fabritius (circle)",
    yearCreated: "1653",
    medium: "Oil on Baltic oak panel",
    formerCollection: "Mauritshuis Off-Site Vault",
    acquisitionDate: "2024-09-09T03:17:22Z",
    valuationMillions: 33,
    status: "ACTIVE",
    relayIp: RELAY_COURIER_IP,
    originIp: "198.51.100.23",
    motif: "byzantine-icon",
    accentHue: "#d4af37",
    sha256Checksum: "a582e170b493c61fd0284a95e7b13c09",
    exifCameraModel: "Phase One IQ4 150MP Achromatic",
  },
  {
    id: "case-15",
    catalogCode: "BG-ARC-0238",
    title: "Clockwork Celestial Orrery",
    artist: "Pierre Jaquet-Droz",
    yearCreated: "1776",
    medium: "Blued steel, gilded brass & enamel",
    formerCollection: "Neuchâtel Horological Foundation",
    acquisitionDate: "2023-12-01T02:28:11Z",
    valuationMillions: 19,
    status: "ACTIVE",
    relayIp: RELAY_COURIER_IP,
    originIp: "192.0.2.140",
    motif: "clockwork-automaton",
    accentHue: "#c79a42",
    sha256Checksum: "d149b703e826a51cf9302d84b6e17a23",
    exifCameraModel: "Hasselblad H6D-100c Archive Rig",
  },
  {
    id: "case-16",
    catalogCode: "BG-ARC-0249",
    title: "Gale off the Scheldt Estuary",
    artist: "Ludolf Bakhuizen",
    yearCreated: "1689",
    medium: "Oil on canvas",
    formerCollection: "Rotterdam Maritime Syndicate",
    acquisitionDate: "2024-04-15T04:11:36Z",
    valuationMillions: 12,
    status: "ACTIVE",
    relayIp: RELAY_COURIER_IP,
    originIp: "192.0.2.88",
    motif: "storm-seascape",
    accentHue: "#b88a2e",
    sha256Checksum: "49c0e628f173b54ad8201c96e3a74f52",
    exifCameraModel: "Leica S3 Forensic Repro",
  },
];
