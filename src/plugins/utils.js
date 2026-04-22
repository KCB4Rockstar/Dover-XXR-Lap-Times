export default {
  colors: ["#d3d3d3", "#2f4f4f", "#2e8b57", "#800000", "#191970", "#808000", "#ff0000", "#ffa500", "#ffff00", "#0000cd", "#00ff00", "#00fa9a", "#00ffff", "#00bfff", "#ff00ff", "#f0e68c", "#fa8072", "#dda0dd", "#ff1493", "#7b68ee"],
  excludedServerSounds: ["SERVER-STARTGAME", "SERVER-RESTARTGAME"],
  isMobile() {
    return (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));
  },
  generateRandomHexColor() {
    const randomColor =
      "#" + Math.floor(Math.random() * 16777215).toString(16);
    if (randomColor.length !== 7) {
      return this.generateRandomHexColor();
    } else {
      return randomColor;
    }
  },
  getColor(i) {
    if(i>this.colors.length-1 || i<0) return this.generateRandomHexColor()
    return this.colors[i];
  },
  getElementDimensions(el){
    let positionInfo = el.getBoundingClientRect();
    return {
      height: positionInfo.height,
      width: positionInfo.width
    }
  },
}
