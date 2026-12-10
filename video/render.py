import subprocess, sys, os, time
from playwright.sync_api import sync_playwright

FPS = 30
SCENES = [(0, 132), (132, 257), (257, 381), (381, 750), (750, 900)]
only = [int(x) for x in sys.argv[1:]] or range(len(SCENES))
os.makedirs('out', exist_ok=True)

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--allow-file-access-from-files'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.goto('file:///home/claude/video/video.html')
    pg.wait_for_function('window.READY===true', timeout=20000)
    pg.wait_for_timeout(600)
    for k in only:
        a, z = SCENES[k]
        tmp, final = f'out/s{k}.tmp.mp4', f'out/s{k}.mp4'
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', str(FPS), '-i', '-',
                               '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', str(FPS), tmp], stdin=subprocess.PIPE)
        t0 = time.time()
        for f in range(a, z):
            pg.evaluate(f'seek({f / FPS})')
            ff.stdin.write(pg.screenshot(type='jpeg', quality=92))
        ff.stdin.close()
        if ff.wait() == 0:
            os.replace(tmp, final)
            print(f'scene {k}: {z - a} frames in {time.time() - t0:.0f}s', flush=True)
        else:
            print(f'scene {k} failed', flush=True)
    b.close()
