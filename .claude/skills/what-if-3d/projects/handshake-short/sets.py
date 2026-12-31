"""Places of the handshake Short: all from the long film, plus the football pitch and the bakery."""
import os, importlib.util
_p = os.path.join(os.path.dirname(os.path.realpath(__file__)), '..', 'handshake', 'sets.py'); _q = importlib.util.spec_from_file_location('handshake_sets', _p); HS = importlib.util.module_from_spec(_q); _q.loader.exec_module(HS)
SETS = {**HS.SETS, 'pitch': HS.HB.SETS['pitch'], 'bakery': HS.GP.bakery}
INDOOR = HS.INDOOR | {'bakery'}
