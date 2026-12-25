// Real sight lines to landmarks: [x, z where you stand, x, z of the front, half width there, half width at the building]. Mapped trees inside are left out, so the view down the street ends where it does in Raleigh.
export const VISTAS = [
  [-20, 1064, 62, 1065, 9, 17], [81, 1160, 81, 1094, 9, 17], [178, 1065, 102, 1065, 8, 16], [81, 972, 81, 1038, 7, 13], // State Capitol, down its four streets
  [402, 842, 402, 782, 8, 15], [342, 764, 384, 764, 7, 11], // Executive Mansion, from the south walk and from Blount Street
  [207, 250, 208, 126, 9, 18], // William Peace University, up the lawn from Peace Street
  [-2086, 412, -2118, 428, 7, 9], [-2124, 398, -2124, 420, 9, 9], // the Belltower
  [95, 822, 95, 790, 14, 22], [95, 690, 95, 720, 10, 18], // Legislative Building
  [606, -258, 606, -290, 7, 11], // Mordecai House
  [8, 806, -39, 845, 9, 13], [-86, 822, -46, 842, 6, 10], // the Daily Planet globe, from both corners of Jones Street
  [-2986, -146, -2969, -103, 9, 14], [-2950, -140, -2958, -108, 7, 12], // Holy Trinity, from the fork
  [-303, 1056, -320, 1068, 7, 12], // 301 Hillsborough's lobby corner
  [138, 1155, 184, 1177, 7, 10], // First Baptist's spire, down Morgan Street
  [-1856, 492, -1884, 527, 9, 11], // Pullen Memorial's round apse, from Hillsborough and Cox
  [-2727, 1300, -2727, 1356, 12, 18], // Holy Name of Jesus Cathedral
];
// mapped footprints that are not buildings on the ground: the glass museum bridge over Salisbury Street (drawn by the museum in buildings.js)
export const GONE = [[-20, 852], [-5992, 1224] /* torn down for the wider Beltline */, [244, 643] /* Bath Building: a lawn now */, [632, 2990], [-1460, 1017], [-1533, 1025] /* bare slabs */, [-5259, -153], [-5214, -152] /* growing benches */];
