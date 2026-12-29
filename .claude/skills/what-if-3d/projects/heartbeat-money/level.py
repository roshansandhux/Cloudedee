#!/usr/bin/env python3
"""voice.mp3 -> vo.wav"""
import os, subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__))); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'voice.mp3', '-ac', '1', '-ar', '48000', 'vo.wav'], check=True)
