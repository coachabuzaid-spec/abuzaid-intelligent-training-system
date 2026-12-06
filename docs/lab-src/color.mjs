export function parseHex(s){if(typeof s!=='string'||!/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(s))throw new TypeError('expected opaque hex color');let h=s.slice(1);if(h.length===3)h=[...h].map(c=>c+c).join('');return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16))}
export function luminance(hex){const [r,g,b]=parseHex(hex).map(x=>{x/=255;return x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4});return 0.2126*r+0.7152*g+0.0722*b}
export function contrast(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)}
export function evaluateText(fg,bg,{large=false}={}){if(typeof large!=='boolean')throw new TypeError('large must be boolean');const ratio=contrast(fg,bg);return {ratio,aa:ratio>=(large?3:4.5),aaa:ratio>=(large?4.5:7)}}
export function bestMonochromeText(bg){const black=contrast('#000',bg),white=contrast('#fff',bg);return black>=white?'#000000':'#ffffff'}
