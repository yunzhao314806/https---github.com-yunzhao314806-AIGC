import subprocess
import os

os.chdir(r'd:\Trae CN\写的系统\AIGC\frontend')

npm_path = r'C:\Program Files\nodejs\npm.cmd'

print("Installing dependencies...")
result = subprocess.run([npm_path, 'install'], capture_output=True, text=True, timeout=180)
print("Install return code:", result.returncode)
if result.stdout:
    print("STDOUT:", result.stdout[-2000:])
if result.stderr:
    print("STDERR:", result.stderr[-2000:])

print("\nStarting dev server...")
subprocess.run([npm_path, 'run', 'dev'], stdin=subprocess.PIPE)