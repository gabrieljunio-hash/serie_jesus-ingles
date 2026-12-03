# sons do episódio: (nome, tempo no vídeo, volume, *args). T() converte tempo do áudio.
def cues(T,DUR):
    c=[('fogo',0,.07,7),('vento',0,.05,T(16.4)),('vento',T(23.5),.05,T(49)-T(23.5)),('vento',T(51),.045,DUR-T(51)),
       ('pano',T(2.9),.08),('fogo',T(7),.05,3),('madeira',T(8.2),.06),
       ('sinos',T(10.0),.05),('sinos',T(13.2),.05),('sinos',T(15.2),.04),('fogo',T(16.5),.09,T(23.4)-T(16.5)),
       ('metal',T(22.2),.04),('porta',T(26.1),.16),('porta',T(46.0),.18,1.3),('pano',T(33.4),.08),('sopro',T(34.45),.07),('sopro',T(36.65),.05),
       ('pano',T(40.65),.17),('pano',T(41.5),.1),('brilho',T(42.9),.07),('madeira',T(45.5),.24),('madeira',T(46.1),.14),
       ('pano',T(49.3),.1),('fogo',T(53.5),.07,T(63.7)-T(53.5)),('sopro',T(54.9),.13,1.0),('sopro',T(56.6),.11,.7)]
    for i in range(6):c.append(('passo',.4+i*.42,.09))
    for i in range(7):c.append(('passo',T(9.9)+i*.85,.05))
    for i in range(9):c.append(('casco',T(27.8)+i*.55,.11 if i%2 else .08))
    for i in range(9):c.append(('casco',T(46.7)+i*.42,.13*(1-i/10)))
    # silêncio total (música + efeitos) antes das revelações
    sil=[(T(40.15)-.95,T(40.62)),(T(49.05)-.95,T(51.0)),(T(63.9)-.9,DUR-3.9)]
    mus=[(T(6.9)-.8,T(6.9)+.5,1.5)]
    return c,sil,mus
def depois(T):
    return [('metal',T(51.0),.33),('grave',T(51.0),.62),('sopro',T(63.9)-.75,.09,.7),('metal',T(65.3)-.5,.035)]
