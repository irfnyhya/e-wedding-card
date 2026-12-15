# Draws the Christmas card's picture: wrapped gifts under gold New Year fireworks, in the card palette.
# Output: sanding-app/public/assets/xmas/gifts-2027.svg (1200 x 854, same frame as the old print).
import math, random, sys

W, H = 1200, 854
SUN, SUN2, TOM, BUR = '#fade85', '#e9c15a', '#752329', '#64313e'
CREAM, CREAM2 = '#f8efd6', '#e8d9b4'
rnd = random.Random(2027)
o = []
a = o.append
a(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">')
a('''<defs>
<radialGradient id="sky" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="#7a3e4e"/><stop offset=".55" stop-color="#4a2330"/><stop offset="1" stop-color="#2a1018"/></radialGradient>
<radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fade85" stop-opacity=".55"/><stop offset="1" stop-color="#fade85" stop-opacity="0"/></radialGradient>
<linearGradient id="box" x1="0" x2="1"><stop offset="0" stop-color="#fbf4e0"/><stop offset=".62" stop-color="#f1e4c2"/><stop offset="1" stop-color="#d9c596"/></linearGradient>
<linearGradient id="lid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#eadcb6"/></linearGradient>
<linearGradient id="satin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a3444"/><stop offset=".45" stop-color="#752329"/><stop offset="1" stop-color="#4e1620"/></linearGradient>
<linearGradient id="gold" x1="0" x2="1"><stop offset="0" stop-color="#fbe79b"/><stop offset=".6" stop-color="#f0cf6c"/><stop offset="1" stop-color="#c9a245"/></linearGradient>
<linearGradient id="wine" x1="0" x2="1"><stop offset="0" stop-color="#8a2e3a"/><stop offset=".6" stop-color="#752329"/><stop offset="1" stop-color="#5a1a24"/></linearGradient>
<pattern id="damask" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M17 5c4 6 4 10 0 12c-4-2-4-6 0-12zM17 29c-4-6-4-10 0-12c4 2 4 6 0 12z" fill="#d9c08a" opacity=".45"/><circle cx="0" cy="17" r="1.6" fill="#d9c08a" opacity=".5"/><circle cx="34" cy="17" r="1.6" fill="#d9c08a" opacity=".5"/></pattern>
</defs>''')
a(f'<rect width="{W}" height="{H}" fill="url(#sky)"/>')

# fireworks: radiating strokes with a dot at each tip
def burst(cx, cy, r, n, col, op, w=2.4):
    a(f'<g opacity="{op}">')
    for i in range(n):
        t = 2 * math.pi * i / n + rnd.random() * .08
        r0, r1 = r * .18, r * (.82 + rnd.random() * .22)
        x0, y0 = cx + math.cos(t) * r0, cy + math.sin(t) * r0
        x1, y1 = cx + math.cos(t) * r1, cy + math.sin(t) * r1
        a(f'<path d="M{x0:.1f} {y0:.1f}L{x1:.1f} {y1:.1f}" stroke="{col}" stroke-width="{w}" stroke-linecap="round"/>')
        a(f'<circle cx="{x1 + math.cos(t)*7:.1f}" cy="{y1 + math.sin(t)*7 + 3:.1f}" r="{w*.95:.1f}" fill="{col}"/>')
    a(f'<circle cx="{cx}" cy="{cy}" r="{r*.5:.0f}" fill="url(#glow)"/></g>')
burst(250, 190, 150, 30, SUN, .95)
burst(965, 165, 125, 26, SUN, .9)
burst(610, 95, 70, 18, '#f6e7bf', .75, 1.8)
burst(110, 420, 60, 14, '#d98a97', .6, 1.6)
burst(1110, 400, 70, 16, '#d98a97', .6, 1.6)

# "2027" in gold, letter-spaced, between the bursts
a(f'<text x="600" y="300" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-size="112" letter-spacing="18" fill="url(#gold)" opacity=".96">2027</text>')
a(f'<path d="M455 330H745" stroke="{SUN}" stroke-width="1.6" opacity=".7"/><path d="M600 322l7 8-7 8-7-8z" fill="{SUN}"/>')

# confetti and sparkles
for _ in range(95):
    x, y = rnd.uniform(20, W - 20), rnd.uniform(20, 560)
    if 420 < x < 790 and 210 < y < 350: continue
    c = rnd.choice([SUN, SUN, '#f6e7bf', '#d98a97', SUN2])
    if rnd.random() < .55:
        a(f'<rect x="{x:.0f}" y="{y:.0f}" width="{rnd.uniform(5,10):.1f}" height="{rnd.uniform(2.4,4):.1f}" rx="1" fill="{c}" opacity="{rnd.uniform(.55,.95):.2f}" transform="rotate({rnd.uniform(0,180):.0f} {x:.0f} {y:.0f})"/>')
    else:
        a(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.uniform(1.4,3):.1f}" fill="{c}" opacity="{rnd.uniform(.5,.9):.2f}"/>')
def star(x, y, s, op=.95):
    a(f'<path d="M{x} {y-s}Q{x+s*.16} {y-s*.16} {x+s} {y}Q{x+s*.16} {y+s*.16} {x} {y+s}Q{x-s*.16} {y+s*.16} {x-s} {y}Q{x-s*.16} {y-s*.16} {x} {y-s}Z" fill="#fff6d8" opacity="{op}"/>')
for x, y, s in [(392, 118, 13), (812, 300, 11), (1060, 520, 12), (150, 560, 10), (700, 420, 9), (470, 400, 8)]:
    star(x, y, s)

# floor: a soft table line and shadow
a(f'<path d="M0 760H{W}V{H}H0Z" fill="#2a1018" opacity=".55"/>')
a(f'<ellipse cx="610" cy="764" rx="360" ry="26" fill="#12060a" opacity=".45"/>')
a(f'<ellipse cx="610" cy="560" rx="340" ry="230" fill="url(#glow)" opacity=".5"/>')

def bow(cx, cy, s, fill, edge):
    # two satin loops, a knot and two tails
    a(f'<g transform="translate({cx} {cy}) scale({s})">')
    a(f'<path d="M0 0C-26 34-58 62-74 92L-58 96L-44 120C-30 84-12 44 0 0Z" fill="{fill}"/>')
    a(f'<path d="M0 0C24 36 54 66 78 90L62 96L52 122C34 86 12 44 0 0Z" fill="{fill}"/>')
    a(f'<path d="M0 0C-36-70-118-74-112-26C-108 6-52 12 0 0Z" fill="{fill}" stroke="{edge}" stroke-width="2"/>')
    a(f'<path d="M0 0C36-70 118-74 112-26C108 6 52 12 0 0Z" fill="{fill}" stroke="{edge}" stroke-width="2"/>')
    a(f'<path d="M-12-8C-44-44-88-46-92-24" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="5" stroke-linecap="round"/>')
    a(f'<path d="M12-8C44-44 88-46 92-24" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="5" stroke-linecap="round"/>')
    a(f'<ellipse cx="0" cy="-2" rx="17" ry="14" fill="{edge}"/><ellipse cx="-4" cy="-6" rx="7" ry="5" fill="#fff" opacity=".22"/>')
    a('</g>')

def gift(x, y, w, h, body, band, bowfill, bowedge, lidh=None, damask=False):
    lidh = lidh or h * .2
    bw = w * .13
    a(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="5" fill="{body}"/>')
    if damask: a(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="5" fill="url(#damask)"/>')
    a(f'<rect x="{x+w/2-bw/2}" y="{y}" width="{bw}" height="{h}" fill="{band}"/>')
    a(f'<rect x="{x}" y="{y+h*.5-bw/2}" width="{w}" height="{bw}" fill="{band}" opacity="0"/>')
    a(f'<rect x="{x-w*.04}" y="{y-lidh}" width="{w*1.08}" height="{lidh}" rx="5" fill="{body}"/>')
    if damask: a(f'<rect x="{x-w*.04}" y="{y-lidh}" width="{w*1.08}" height="{lidh}" rx="5" fill="url(#lid)" opacity=".55"/>')
    a(f'<rect x="{x+w/2-bw/2}" y="{y-lidh}" width="{bw}" height="{lidh}" fill="{band}"/>')
    a(f'<path d="M{x-w*.04} {y}H{x+w*1.04}" stroke="#000" stroke-opacity=".18" stroke-width="3"/>')
    a(f'<rect x="{x+w*.78}" y="{y}" width="{w*.22}" height="{h}" fill="#000" opacity=".08"/>')

# small gold gift (left), wine gift (right), then the big cream gift in front
gift(300, 610, 170, 150, 'url(#gold)', TOM, None, None)
bow(385, 588, .55, 'url(#satin)', '#5a1a24')
gift(755, 590, 190, 170, 'url(#wine)', 'url(#gold)', None, None)
bow(850, 562, .6, 'url(#gold)', '#b8923c')
gift(470, 520, 270, 240, 'url(#box)', 'url(#satin)', None, None, lidh=56, damask=True)
bow(605, 462, 1.0, 'url(#satin)', '#4e1620')
# a tag on a string from the big gift
a(f'<path d="M640 500C668 520 690 520 708 540" fill="none" stroke="{SUN2}" stroke-width="2"/>')
a(f'<g transform="rotate(14 724 560)"><path d="M704 548h40l12 12-12 12h-40z" fill="{CREAM}" stroke="{SUN2}" stroke-width="2"/><circle cx="712" cy="560" r="3" fill="{SUN2}"/></g>')

a('</svg>')
open(sys.argv[1], 'w', encoding='utf8').write('\n'.join(o))
print('wrote', sys.argv[1], len('\n'.join(o)) // 1024, 'KB')
