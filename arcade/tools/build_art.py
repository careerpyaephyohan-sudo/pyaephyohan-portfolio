"""Rebuild the original Overdrive SVG artwork. Python standard library only."""
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1] / 'art'
ROOT.mkdir(exist_ok=True)
def svg(name, content, accent='#91ddff', metal='#bdcfdb', dark='#253c50', size=240):
    defs=f'''<defs><linearGradient id="metal" x1="0" y1="0" x2="1" y2=".8"><stop stop-color="#f0f7ff"/><stop offset=".24" stop-color="{metal}"/><stop offset=".48" stop-color="{dark}"/><stop offset=".69" stop-color="{metal}"/><stop offset="1" stop-color="#101c2e"/></linearGradient><linearGradient id="armor"><stop stop-color="{metal}"/><stop offset=".5" stop-color="{dark}"/><stop offset="1" stop-color="#101724"/></linearGradient><linearGradient id="glass" x2=".7" y2="1"><stop stop-color="#fff"/><stop offset=".25" stop-color="{accent}"/><stop offset=".62" stop-color="#1c405b"/><stop offset="1" stop-color="#070e1b"/></linearGradient><radialGradient id="core"><stop stop-color="#fff"/><stop offset=".3" stop-color="{accent}"/><stop offset="1" stop-color="{dark}"/></radialGradient><filter id="glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="2.5"/></filter></defs>'''
    (ROOT/f'{name}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}">{defs}{content}</svg>')
ships={
'phantom': ('M120 12 138 65 145 100 211 163 214 187 172 177 147 158 142 214 120 225 98 214 93 158 68 177 26 187 29 163 95 100 102 65Z', 'M99 85 42 165 78 155 106 122Z M141 85 198 165 162 155 134 122Z', 'M120 34 128 82 126 136 120 149 114 136 112 82Z', [-24,24]),
'velocity': ('M120 10 137 64 141 107 164 80 184 55 181 130 217 184 207 202 168 178 146 194 135 221 105 221 94 194 72 178 33 202 23 184 59 130 56 55 76 80 99 107 103 64Z', 'M65 78 76 128 101 162 85 168 42 184 69 139Z M175 78 164 128 139 162 155 168 198 184 171 139Z', 'M120 45 131 106 128 135 120 144 112 135 109 106Z', [-19,19]),
'titan': ('M120 20 145 54 150 95 180 73 205 94 222 173 211 200 169 197 154 179 149 219 91 219 86 179 71 197 29 200 18 173 35 94 60 73 90 95 95 54Z', 'M46 99 76 116 90 164 65 181 38 180 34 156Z M194 99 164 116 150 164 175 181 202 180 206 156Z', 'M120 45 135 68 131 110 120 126 109 110 105 68Z', [-35,0,35])}
palettes={'phantom':('#83deff','#d7e3ec','#40556c'),'velocity':('#ff9b48','#68717f','#181e2a'),'titan':('#c292ff','#8793a9','#303447')}
for name,(hull,wings,glass,engines) in ships.items():
    for skin in ['standard','arctic','eclipse']:
        a,m,d=palettes[name]
        if skin=='arctic': a,m,d='#8cfff0','#e7f2f5','#627e8b'
        if skin=='eclipse': a,m,d='#ff67a8','#72809d','#1b2037'
        content=f'<path d="{hull}" fill="#030814" opacity=".6" transform="translate(0 5)"/><path d="{hull}" fill="url(#metal)" stroke="#080e19" stroke-width="3"/><path d="{wings}" fill="url(#armor)" stroke="{m}" stroke-width="1.2"/>'
        for side in [-1,1]:
            content+=f'<path d="M{120+side*18} 66 {120+side*24} 159 {120+side*38} 184 {120+side*23} 197" fill="none" stroke="#111e31" stroke-width="4"/><path d="M{120+side*51} 135 {120+side*64} 162 {120+side*75} 167" fill="none" stroke="{a}" stroke-width="2"/><path d="M{120+side*49} 130v52" stroke="#101c2a" stroke-width="9"/><path d="M{120+side*49} 124v51" stroke="{m}" stroke-width="4"/><path d="M{120+side*49} 122v15" stroke="{a}" stroke-width="3"/>'
            for j in range(5):content+=f'<path d="M{120+side*25} {152+j*6}h{side*11}" stroke="#0a1322" stroke-width="2.5"/>'
            for x,y in [(36,171),(27,118),(13,63),(23,191)]:content+=f'<circle cx="{120+side*x}" cy="{y}" r="1.4" fill="#eaf3ff" opacity=".75"/>'
        content+=f'<path d="{glass}" fill="url(#glass)" stroke="{a}" stroke-width="1.4"/><path d="M117 57 116 111" stroke="#fff" opacity=".6"/><path d="M120 19v17" stroke="#fff" stroke-width="2"/><path d="M108 182h24l-4 19h-16Z" fill="url(#core)" stroke="{a}"/><path d="M120 157v18" stroke="{a}" stroke-width="2"/>'
        if name=='titan':
            content+=f'<path d="M49 111v65 M191 111v65" stroke="#182535" stroke-width="15"/><path d="M49 108v56 M191 108v56" stroke="#9ba9bc" stroke-width="7"/><path d="M49 107v16 M191 107v16" stroke="{a}" stroke-width="4"/><path d="M107 144 120 133 133 144 133 163 120 173 107 163Z" fill="url(#core)" stroke="{a}" stroke-width="2"/>'
        for ex in engines:
            content+=f'<path d="M{120+ex-8} 191h16v23l-4 7h-8l-4-7Z" fill="url(#armor)" stroke="#0b1323" stroke-width="2"/><path d="M{120+ex-6} 212h12v5h-12Z" fill="{a}"/><path d="M{120+ex-4} 215h8" stroke="#fff" stroke-width="2"/>'
        svg(f'{name}-{skin}',content,a,m,d)
# Enemy silhouettes are authored separately, rather than re-coloured player ships.
enemies={
'hunter':('M120 35 143 80 192 60 181 123 215 168 165 157 142 193 120 204 98 193 75 157 25 168 59 123 48 60 97 80Z','#ff8069'),
'destroyer':('M83 37h74l18 36 35 8 19 73-13 51-48-7-24 23H96l-24-23-48 7-13-51 19-73 35-8Z','#ffc06a'),
'void':('M120 25 152 61 191 44 175 94 226 142 202 190 161 177 143 213 120 192 97 213 79 177 38 190 14 142 65 94 49 44 88 61Z','#cc8eff'),
'swarm':('M120 48 146 91 176 68 186 125 208 174 158 155 143 184 120 193 97 184 82 155 32 174 54 125 64 68 94 91Z','#8fedb4'),
'carrier':('M90 24h60l10 55 43-19 19 126-25 27-38-10-15 14H96l-15-14-38 10-25-27L37 60l43 19Z','#f2adff'),
'omega':('M99 18h42l13 32 30-15 27 28 19 81-14 58-40 18-25-17-15 26h-32l-15-26-25 17-40-18-14-58 19-81 27-28 30 15Z','#ff596f')}
for name,(hull,a) in enemies.items():
    content=f'<g transform="rotate(180 120 120)"><path d="{hull}" fill="#030610" transform="translate(0 4)"/><path d="{hull}" fill="url(#armor)" stroke="#82909f" stroke-width="1.5"/>'
    for side in [-1,1]:
        content+=f'<path d="M{120+side*31} 75 {120+side*60} 96 {120+side*70} 162 {120+side*39} 174Z" fill="url(#metal)" stroke="#17202f" stroke-width="3"/><path d="M{120+side*45} 112v52" stroke="#101522" stroke-width="12"/><path d="M{120+side*45} 109v40" stroke="{a}" stroke-width="3"/><path d="M{120+side*21} 67v106" stroke="#11182b" stroke-width="6"/>'
        for j in range(4):content+=f'<path d="M{120+side*24} {133+j*9}h{side*21}" stroke="#080e1a" stroke-width="3"/>'
        for j in range(3):content+=f'<path d="M{120+side*(56+j*7)} {79+j*16}l{side*9} 12" stroke="{a}" opacity=".7" stroke-width="2"/>'
        content+=f'<path d="M{120+side*30} 185v18" stroke="{a}" stroke-width="9"/>'
    content+=f'<path d="M120 53 139 86 137 123 120 143 103 123 101 86Z" fill="url(#glass)" stroke="{a}" stroke-width="2"/><path d="M105 157 120 148 135 157 135 177 120 186 105 177Z" fill="url(#core)" stroke="{a}" stroke-width="2"/><path d="M112 74 118 91v20" stroke="#fff" opacity=".55"/>'
    if name=='omega':
        for side in [-1,1]:
            content+=f'<path d="M{120+side*75} 72v98" stroke="#151c2e" stroke-width="23"/><path d="M{120+side*75} 81v70" stroke="#8994a6" stroke-width="12"/><path d="M{120+side*75} 73v36" stroke="{a}" stroke-width="4"/>'
        content+='<path d="M120 34 127 52 120 70 113 52Z" fill="#ffddaf"/>'
    svg(name,content+'</g>',a,'#778397','#2b3145')
icons={
'shield':('M32 10 49 17v15c-1 12-10 19-17 22-7-3-16-10-17-22V17Z M23 31l7 7 12-15','#85dbff'),
'boost':('M16 21 30 32 16 43 M31 15 49 32 31 49 M12 17v30','#ffa65d'),
'freeze':('M32 10v44 M13 21l38 22 M13 43l38-22 M25 14l7 7 7-7 M25 50l7-7 7 7 M14 29l10-2-3-10 M50 35l-10 2 3 10','#91c6ff'),
'triple':('M17 47V22l-5 7 M17 22l5 7 M32 44V13l-5 7 M32 13l5 7 M47 47V22l-5 7 M47 22l5 7','#c59bff'),
'emp':('M36 10 20 33h13l-5 21 18-26H33Z M13 15l5 5 M51 15l-5 5 M12 48l7-6 M52 48l-7-6','#8cf0dc'),
'repair':('M25 13h14v12h12v14H39v12H25V39H13V25h12Z','#9de6b2'),
'missile':('M39 10q14 15-5 30l-11-11Q24 15 39 10Z M24 23l-10 5v11l13-5 M36 35l-5 15h12l4-18 M18 43l-7 9 M23 47l-4 7 M33 21l5 5','#ffbc76'),
'magnet':('M14 16h12v22a6 6 0 0 0 12 0V16h12v22a18 18 0 0 1-36 0Z M14 25h12 M38 25h12 M17 11l5-5 M42 6l5 5','#ff96d6'),
'multiplier':('M14 21l17 22 M31 21 14 43 M39 21h11v10L39 43h12','#ffdc8b'),
'plasma':('M32 9 47 23 44 44 32 55 20 44 17 23Z M32 19l8 12-8 13-8-13Z M10 30H5 M59 30h-5','#cc99ff'),
'quantum':('M32 9 51 20v15L32 55 13 35V20Z M32 17l12 8v9L32 47 20 34v-9Z M24 31l6 6 11-13','#a2b6ff'),
'core':('M32 8 48 17 53 35 43 51H21L11 35l5-18Z M32 18l9 7v14l-9 7-9-7V25Z M32 24v16 M25 32h14','#fff0aa')}
for name,(path,a) in icons.items():
    content=f'<path d="M18 3h28l15 15v28L46 61H18L3 46V18Z" fill="#101c30" stroke="{a}" opacity=".95"/><path d="M20 7h24l13 13v24L44 57H20L7 44V20Z" fill="#182c42" stroke="#587085" stroke-width=".5"/><path d="{path}" fill="none" stroke="{a}" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.5"/><path d="M20 5h24" stroke="#fff" opacity=".6"/>'
    svg('item-'+name,content,a,size=64)
print('Built',len(list(ROOT.glob('*.svg'))),'original SVG illustrations')
