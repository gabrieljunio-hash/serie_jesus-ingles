# sons do ep02: (nome, tempo no vídeo, volume, *args). T() converte tempo do áudio.
def cues(T,DUR):
    c=[('vento',0,.05,T(5.8)),('fogo',0,.07,T(3.2)),('madeira',T(2.55),.2),('sopro',T(3.5),.08,1.6),
       ('vento',T(8.2),.035,T(12.1)-T(8.2)),('sinos',T(8.5),.04),
       ('pano',T(13.0),.05),('casco',T(15.6),.05),('casco',T(16.2),.04),('casco',T(16.8),.05),('pano',T(17.5),.05),
       ('pano',T(19.6),.06),('pano',T(21.95),.14),('sopro',T(27.2),.06,1.0),
       ('vento',T(34.0),.05,T(36.7)-T(34.0)),('fogo',T(34.0),.06,T(37.5)-T(34.0)),('pano',T(37.1),.12),('brilho',T(37.9),.06),
       ('madeira',T(44.3),.05),('sinos',T(46.0),.03),
       ('pano',T(56.1),.1),
       ('vento',T(74.4),.06,DUR-T(74.4)),('sopro',T(76.0),.05,1.2)]
    for i in range(7):c.append(('passo',T(15.2)+i*.7,.04))
    for i in range(6):c.append(('passo',T(5.9)+i*.45,.07*(1-i/7)))
    for i in range(7):c.append(('passo',T(40.9)+i*.5,.07))
    for i in range(5):c.append(('passo',T(50.5)+i*.32,.06))
    for i in range(5):c.append(('passo',T(56.15)+i*.24,.09))
    for i in range(5):c.append(('passo',T(74.8)+i*.7,.04))
    # silêncio total antes das revelações
    sil=[(T(7.35),T(8.1)),(T(39.99),T(40.85)),(T(51.38),T(52.15)),(T(63.45),T(64.3))]
    mus=[(T(51.9),T(53.2),1.4),(T(64.0),T(66.0),1.4)]
    return c,sil,mus
def depois(T):
    return [('brilho',T(40.95),.05),('brilho',T(52.2),.08),('sinos',T(52.4),.04),('grave',T(64.25),.3),('brilho',T(64.3),.07),('brilho',T(79.9),.04)]
