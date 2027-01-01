// An empty scene, used when only the characters of the kit are shown.
import { film } from "../film";
export default film({ title: "Cast", shots: { empty: 1 }, build: () => ({ empty: { camera: () => ({ from: [0, 1, 4], to: [0, 1, 0] }) } }) });
