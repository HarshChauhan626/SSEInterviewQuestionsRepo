"""Run every file in <project>/samples and report the result.
Usage: python3 scripts/run_samples.py <project> [--timeout 20]
A sample that is meant to fail carries the text "expect-fail" outside its show/end block."""
import sys, subprocess, pathlib
root = pathlib.Path(sys.argv[1]) / 'samples'
limit = int(sys.argv[sys.argv.index('--timeout') + 1]) if '--timeout' in sys.argv else 20
CMD = {'.py': ['python3'], '.go': ['go', 'run'], '.js': ['node'], '.mjs': ['node'], '.sh': ['bash'], '.java': ['java'], '.rb': ['ruby']}
bad = 0
for f in sorted(root.glob('*')):
    cmd = CMD.get(f.suffix)
    if not cmd: print(f'SKIP  {f.name} (no runner, check it by eye)'); continue
    try: r = subprocess.run(cmd + [str(f.resolve())], capture_output=True, text=True, timeout=limit)
    except subprocess.TimeoutExpired: print(f'FAIL  {f.name}: timed out'); bad += 1; continue
    except FileNotFoundError: print(f'SKIP  {f.name} ({cmd[0]} not installed)'); continue
    want_fail = 'expect-fail' in f.read_text(); ok = (r.returncode != 0) == want_fail; bad += not ok
    tail = (r.stdout + r.stderr).strip().splitlines()[-1:] or ['(no output)']
    print(('ok    ' if ok else 'FAIL  ') + f.name + ' -> ' + tail[0][:110])
sys.exit(bad > 0)
