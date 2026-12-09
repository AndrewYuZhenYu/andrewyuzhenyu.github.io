#!/usr/bin/env python3
"""Draw the blue-and-gold PDFLine logo as a crisp 128px PNG."""
from pathlib import Path
from PIL import Image, ImageDraw

SCALE = 4
S = lambda value: round(value * SCALE)
image = Image.new('RGBA', (S(128), S(128)), (0, 0, 0, 0))
draw = ImageDraw.Draw(image)
navy = '#0B2B59'
blue = '#174A88'
gold = '#D6A945'
paper = '#F7FAFF'

draw.rounded_rectangle((S(4), S(4), S(124), S(124)), radius=S(27), fill=navy)
draw.rounded_rectangle((S(8), S(8), S(120), S(120)), radius=S(23), outline=gold, width=S(3))
draw.rounded_rectangle((S(28), S(20), S(99), S(110)), radius=S(7), fill=paper)
draw.polygon([(S(75), S(20)), (S(78), S(20)), (S(99), S(41)), (S(99), S(44)), (S(75), S(44))], fill=gold)
draw.line((S(41), S(51), S(85), S(51)), fill=blue, width=S(5), joint='curve')
for y, end in [(66, 87), (78, 87), (90, 71)]:
    draw.line((S(41), S(y), S(end), S(y)), fill=gold, width=S(4), joint='curve')
draw.line((S(79), S(90), S(89), S(90)), fill=blue, width=S(4))

image.resize((128, 128), Image.Resampling.LANCZOS).save(
    Path(__file__).resolve().parents[1] / 'assets/nav-icons/project-pdfline.png', optimize=True
)
