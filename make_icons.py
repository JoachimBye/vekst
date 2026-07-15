"""Generate Vekst PWA icons (flat sprout on deep green) as PNGs — no dependencies."""
import struct, zlib, math, os

BG = (61, 90, 69)        # #3d5a45
FG = (247, 245, 240)     # #f7f5f0

def png_chunk(tag, data):
    return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

def write_png(path, size, pixels):
    raw = b"".join(b"\x00" + bytes(v for px in row for v in px) for row in pixels)
    with open(path, "wb") as f:
        f.write(b"\x89PNG\r\n\x1a\n")
        f.write(png_chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 2, 0, 0, 0)))
        f.write(png_chunk(b"IDAT", zlib.compress(raw, 9)))
        f.write(png_chunk(b"IEND", b""))

def seg_dist(px, py, ax, ay, bx, by):
    vx, vy = bx - ax, by - ay
    t = max(0.0, min(1.0, ((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy)))
    dx, dy = px - (ax + t * vx), py - (ay + t * vy)
    return math.hypot(dx, dy)

def in_leaf(u, v, cx, cy, rot_deg, a, b):
    r = math.radians(rot_deg)
    du, dv = u - cx, v - cy
    x = du * math.cos(r) + dv * math.sin(r)
    y = -du * math.sin(r) + dv * math.cos(r)
    return (x / a) ** 2 + (y / b) ** 2 <= 1.0

def inside(u, v):
    if seg_dist(u, v, 0.5, 0.47, 0.5, 0.80) < 0.026:          # stem
        return True
    if in_leaf(u, v, 0.355, 0.395, 38, 0.155, 0.082):          # left leaf
        return True
    if in_leaf(u, v, 0.645, 0.395, -38, 0.155, 0.082):         # right leaf
        return True
    return False

def render(size):
    SS = 3  # supersampling
    rows = []
    for y in range(size):
        row = []
        for x in range(size):
            hits = 0
            for sy in range(SS):
                for sx in range(SS):
                    u = (x + (sx + 0.5) / SS) / size
                    v = (y + (sy + 0.5) / SS) / size
                    if inside(u, v):
                        hits += 1
            t = hits / (SS * SS)
            row.append(tuple(round(BG[i] + (FG[i] - BG[i]) * t) for i in range(3)))
        rows.append(row)
    return rows

here = os.path.dirname(os.path.abspath(__file__))
for size in (180, 192, 512):
    write_png(os.path.join(here, f"icon-{size}.png"), size, render(size))
    print(f"icon-{size}.png written")
