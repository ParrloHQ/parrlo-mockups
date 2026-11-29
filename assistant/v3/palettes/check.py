"""Контраст палитры v3: python3 check.py teal  →  таблица и contrast-<имя>.json. Без аргумента — основная (tokens.css), с 29.11 третичный text3 тоже ≥ 4,5:1."""
import json,re,sys,os
D=os.path.dirname(os.path.abspath(__file__))
base=open(os.path.join(D,'..','tokens.css')).read()
def grab(s):
    d=dict(re.findall(r'--p-([A-Za-z0-9]+):(#[0-9A-Fa-f]{6})',s))
    d.update({k:float(v) for k,v in re.findall(r'--p-(glow-[ab]-op):([0-9.]+)',s)})
    d.update({k.replace('-',''):v for k,v in re.findall(r'--p-(glow-[ab]):(#[0-9A-Fa-f]{6})',s)})
    return d
light=grab(base.split('@media')[0]);dark=grab(base.split(':root[data-theme=dark]{')[1].split('}')[0])
name=sys.argv[1] if len(sys.argv)>1 else 'base'
p=open(os.path.join(D,name+'.css')).read() if name!='base' else ''
if ':root{' in p:
    light.update(grab(p.split(':root{')[1].split('}')[0]))
if ':root[data-theme=dark]{' in p:
    dark.update(grab(p.split(':root[data-theme=dark]{')[1].split('}')[0]))
def L(h):
    h=h.lstrip('#');r,g,b=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    f=lambda c:c/12.92 if c<=0.03928 else ((c+0.055)/1.055)**2.4
    return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b)
def cr(a,b):x,y=sorted([L(a),L(b)],reverse=True);return round((x+0.05)/(y+0.05),2)
P=[('Основной текст','text','bg',4.5),('Текст на карточке','text','card',4.5),('Текст в пузыре','text','card2',4.5),('Вторичный','text2','bg',4.5),('Вторичный на карточке','text2','card',4.5),('Вторичный в пузыре','text2','card2',4.5),('Акцент (ссылки, счётчики)','leaf','bg',4.5),('Акцент на карточке','leaf','card',4.5),('Акцент на мягком фоне','leaf','leafSoft',4.5),('Главная кнопка','onSun','sun',4.5),('Кнопка-акцент','onLeaf','leaf',4.5),('Свой пузырь','onBubbleOwn','bubbleOwn',4.5),('Чужой пузырь','onBubbleOther','bubbleOther',4.5),('Срок','warn','warnSoft',4.5),('Ошибка','error','bg',4.5),('Ошибка на плашке','error','errorSoft',4.5),('Кнопка «Удалить»','onError','error',4.5),('Подсказка','info','infoSoft',4.5),('Текст на выделении','text','sunSoft',4.5),('Третичный (подписи, иконки)','text3','bg',4.5),('Третичный на карточке','text3','card',4.5),('Третичный в пузыре','text3','card2',4.5)]
rows=[]
for n,f,b,need in P:
    for th,T in (('светлая',light),('тёмная',dark)):
        v=cr(T[f],T[b]);rows.append(dict(name=n,theme=th,fg=T[f],bg=T[b],ratio=v,need=need,ok=v>=need))
def mix(bg,c,a):
    b=[int(bg[i:i+2],16) for i in (1,3,5)];g=[int(c[i:i+2],16) for i in (1,3,5)]
    return '#'+''.join(f'{round(x*(1-a)+y*a):02X}' for x,y in zip(b,g))
for th,T in (('светлая',light),('тёмная',dark)):
    for k in ('a','b'):
        if 'glow'+k not in T: continue
        g=mix(T['bg'],T['glow'+k],T['glow-'+k+'-op'])
        for n,f,need in (('Текст на свечении','text',4.5),('Вторичный на свечении','text2',4.5),('Акцент на свечении','leaf',4.5),('Третичный на свечении','text3',4.5)):
            v=cr(T[f],g);rows.append(dict(name=f'{n} ({k.upper()}, пик)',theme=th,fg=T[f],bg=g,ratio=v,need=need,ok=v>=need))
json.dump(rows,open(os.path.join(D,f'contrast-{name}.json'),'w'),ensure_ascii=False,indent=1)
bad=[r for r in rows if not r['ok']]
print(f'{name}: {len(rows)} пар, не проходят: {len(bad)}; минимум текста {min(r["ratio"] for r in rows if r["need"]==4.5)}:1')
for r in bad:print('  НЕТ',r['name'],r['theme'],r['fg'],r['bg'],r['ratio'])
