"""Places of the drawing Short: all from the long film."""
import os, importlib.util
_p = os.path.join(os.path.dirname(os.path.realpath(__file__)), '..', 'drawing-real', 'sets.py'); _q = importlib.util.spec_from_file_location('drawing_sets', _p); DR = importlib.util.module_from_spec(_q); _q.loader.exec_module(DR)
SETS, INDOOR = DR.SETS, DR.INDOOR
