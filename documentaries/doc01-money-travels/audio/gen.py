import sys, subprocess, json, os
sys.path.insert(0, '../script'); from lines import LINES
rate = sys.argv[1] if len(sys.argv) > 1 else "-4%"
for lid, text, _ in LINES:
    subprocess.run(["python3", "edge_tts_ca.py", text, f"lines/{lid}.mp3", "en-US-ChristopherNeural", rate, "-2Hz"], check=True)
