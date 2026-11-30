export const vertex = `
attribute vec2 a;
varying vec2 v;
void main() {
  v=vec2(a.x*.5+.5,.5-a.y*.5);
  gl_Position=vec4(a,0.,1.);
}`;

export const fragment = `
precision mediump float;
varying vec2 v;
uniform sampler2D photo, mask;
uniform vec2 crop, anchor, camera, spot, screen;
uniform float time, travel, light, mode, amount, progress;

float hash(vec2 p) {
  p=fract(p*vec2(123.34,456.21));
  p+=dot(p,p+45.32);
  return fract(p.x*p.y);
}
float noise(vec2 p) {
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float field(vec2 p) {
  return .58*noise(p)+.27*noise(p*2.09+7.3)+.15*noise(p*4.16-3.7);
}
vec2 cover(vec2 p) { return anchor+(p-anchor)*crop; }

void main() {
  if (mode>.5 && mode<1.5) {
    vec2 p=cover(v);
    float depth=texture2D(mask,p).r;
    vec2 vanishing=vec2(.777,.505);
    // Ray offsets are proportional to relative inverse depth.
    vec2 ray=(p-vanishing)*travel*.31+camera*.023;
    vec2 q=p-ray*.08;
    for (int i=0;i<3;i++) {
      depth=mix(depth,texture2D(mask,q).r,.42);
      q=p-ray*(.14+depth*.83);
    }
    q=mix(q,vanishing,.027+travel*.032);
    float sky=texture2D(mask,p).g;
    q.x+=sky*(sin(time*.11+p.y*7.)*.0041+sin(p.y*18.-time*.24)*.0028)*amount;
    vec3 color=texture2D(photo,q).rgb;
    float air=(1.-depth)*smoothstep(.24,.58,p.y)*(1.-smoothstep(.58,.86,p.y));
    float mist=noise(p*vec2(4.,19.)+vec2(time*.08,0.));
    color=mix(color,vec3(.46,.48,.40),air*mist*.13*amount);
    color+=vec3(.077,.042,.012)*sky*(.43+.3*sin(time*.19))*smoothstep(.47,1.,p.x);
    gl_FragColor=vec4(color,1.);
  } else if (mode>1.5 && mode<2.5) {
    vec2 view=spot+(v-spot)/(1.+travel*.15);
    vec2 p=cover((view-.5)/1.12+vec2(.5)-camera);
    vec2 q=p;
    vec4 region=texture2D(mask,p);
    float wind=sin(p.x*97.+p.y*35.+time*1.8)*.0019+sin(p.y*63.-time*.86)*.0034;
    q+=region.r*vec2(wind,wind*.46)*amount;
    vec3 color=texture2D(photo,q).rgb;
    float sun=sin(p.x*94.+p.y*118.+time*.71)*sin(p.x*53.-p.y*79.+time*.39);
    color+=region.r*max(sun,0.)*vec3(.045,.035,.009)*amount;
    float floorShade=field(p*vec2(37.,82.)+vec2(time*.18,time*.10));
    color*=1.-region.g*(.14+floorShade*.09)*amount;
    vec2 d=(v-spot)*vec2(screen.x/screen.y,1.);
    float arch=exp(-dot(d*vec2(1.2,.92),d*vec2(1.2,.92))*60.);
    color=color*(1.-light*.105*(1.-arch))+arch*light*vec3(.27,.17,.075);
    gl_FragColor=vec4(color,1.);
  } else if (mode>2.5 && mode<3.5) {
    vec2 p=v*vec2(1.55,1.);
    float n=field(p*vec2(4.4,5.)+vec2(p.y*3.6,-p.x*1.9));
    vec2 flow=vec2(field(p*6.+n*2.4),field(p*6.-n*2.8+4.));
    float marbling=field(p*vec2(8.,15.)+flow*3.3);
    float spread=clamp(.28*v.x+.27*(1.-v.y)+.27*n+.18*marbling,0.,1.);
    float edge=progress<.46 ? mix(-.17,1.10,smoothstep(0.,.46,progress))
      : mix(1.1,-.15,smoothstep(.51,1.,progress));
    float ink=1.-smoothstep(edge-.10,edge+.05,spread);
    float filaments=pow(max(0.,sin(38.*marbling+11.*n)),8.);
    float rim=exp(-abs(spread-edge)*36.);
    vec3 color=mix(vec3(.055,.15,.119),vec3(.27,.38,.29),smoothstep(.27,.75,marbling));
    color=mix(color,vec3(.64,.53,.33),filaments*.49+rim*.38);
    color=mix(color,vec3(.89,.84,.70),pow(max(0.,sin(16.*n+9.*marbling)),7.)*rim*.6);
    gl_FragColor=vec4(color,ink);
  } else {
    // The courtyard comes through the doorway before the entire frame opens.
    float push=smoothstep(0.,.67,progress);
    vec2 p=cover((v-.5)*mix(.38,1.,push)+.5);
    vec3 color=texture2D(photo,p).rgb;
    vec2 d=(v-vec2(.5,.62))*vec2(2.1,1.35);
    float opening=length(d)+.06*noise(v*17.);
    float boundary=mix(.15,1.85,push);
    float beam=1.-smoothstep(boundary-.12,boundary+.22,opening);
    float warm=sin(min(progress,.75)*4.18)*.22;
    color=mix(color,vec3(.93,.77,.48),warm*(.6+.4*beam));
    float alpha=beam*smoothstep(0.,.22,progress)*(1.-smoothstep(.60,1.,progress));
    gl_FragColor=vec4(color,alpha);
  }
}`;
