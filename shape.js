function areaOfCircle(radius){
  return Math.PI*radius**2
}

function areaOfRectangle(length,width){
  return length*width
}

function areaOfTriangle(height,width){
  return 1/2*height*width
}

module.exports = {
  areaOfCircle,
  areaOfRectangle,
  areaOfTriangle,
}

