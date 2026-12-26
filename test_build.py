import subprocess
import sys
import unittest
from pathlib import Path
from unittest.mock import patch
import build


class BoothBuild(unittest.TestCase):
    def test_release(self):
        here = Path(__file__).parent
        subprocess.run([sys.executable, 'build.py'], cwd=here, check=True)
        subprocess.run(['node', 'geometry.test.cjs'], cwd=here, check=True)

    def test_invalid_sizes(self):
        for sizes in [[4], [0], [2] * 10, [3] * 4]:
            with patch.object(build, 'layouts', [('Invalid', 5, sizes)]):
                with self.assertRaises(ValueError):
                    build.compile_levels()

    def test_grid(self):
        for level in build.compile_levels():
            for tile in level['tiles']:
                for axis in ['x', 'y']:
                    self.assertEqual(tile[axis] * 4 % 1, 0)
