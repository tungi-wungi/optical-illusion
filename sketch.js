function setup() {
  createCanvas(500, 500);
  frameRate(30) 
}
move=0
pulse=1.8
mult=1.02
frame = 0;
mode = 0;
function draw() {
  if(mode == 1){
  stroke(3*frame,240-3*frame,120+2*frame)
  }
  if(mode == 0){
    stroke(240-3*frame,frame*3,184-2*frame)
  }
noFill()
strokeWeight(8)
  for (x=0;x<22;x++){


  circle(250,250,frame+15+x*32)
  

  
  

  }
  
    if(mode == 1){
  stroke(6*frame)
  }
  if(mode == 0){
    stroke(240-6*frame)
  }
noFill()
strokeWeight(4)
  for (x=0;x<22;x++){


  circle(250,250,frame+15+x*33)
  

  
  

  }
  
  
  
  
  
  frame++
  frame = frame%32
  if(frame == 0){
    mode = 1- mode
  }
  
  pulse = pulse*mult
  if(pulse>=1.8){
    mult=0.98
  }
  if(pulse <= 1){
    mult=1.02
  }
  
   
}





function displaceCanvas(ns,strength,z){
  
  const noiseX = makenoise(width, height,ns,z)
  const noiseY = makenoise(width,height,ns,z+1503)
  
  loadPixels()
  const src = pixels.slice()
  
   for ( y = 0; y < height; y++) {
    for ( x = 0; x < width; x++) {
      vx = noiseX[y][x]-0.5
      vy = noiseY[y][x]-0.5
      
      sx = Math.round(Math.max(0, Math.min(width - 1, x - strength * vx)))
      sy = Math.round(Math.max(0, Math.min(height - 1, y - strength * vy)))
      
      source = idx(sx,sy)
      displaced = idx(x,y)
      
      pixels[displaced+0] = src[source+0]
      pixels[displaced+1] = src[source+1]
      pixels[displaced+2] = src[source+2]
      pixels[displaced+3] = src[source+3]
      
    }
   }
  
  
  updatePixels()
}


function idx(x, y) {
  return 4 * (x + y * width);
}


function makenoise(nx,ny,ns,z){
  
 grid = []
  
 for(y=0;y<ny;y++){
   grid[y] = [];
   for(x=0;x<nx;x++){
     n = noise((x*ns)+z,(y*ns)+z)
     grid[y][x]=n
     
   }
  
 }
  return grid;
}