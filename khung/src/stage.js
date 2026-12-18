const directors={}
function shot(place,objects,zoom=1,x=640,y=352,warm=.8,pan=0){
  // Keep hands, props and floors in one coordinate system. The distant set
  // moves more slowly than the actors as the camera tracks across it.
  const lens=.79+.08*ease((zoom-1.1)/.54)
  if(autoAnchor)autoScreen=[640+(autoAnchor[0]-x)*lens*zoom,352+(autoAnchor[1]-y)*lens*zoom]
  const bgZoom=.97+(zoom-1)*.53
  const background=g(`translate(640 348) scale(${bgZoom}) translate(${-640-(x-640)*.53} ${-352-(y-352)*.53})`,locationArt(place,warm,pan))
  return background+g(`translate(640 352) scale(${zoom*lens}) translate(${-x} ${-y})`,objects)
}
