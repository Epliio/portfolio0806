"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type MouseEventHandler,
  type ReactNode,
  type Ref,
} from "react";
import { Color, Mesh, Program, Renderer, Triangle } from "ogl";
import "./SpecularButton.css";

const PAD = 20;
const VERT = `#version 300 es
in vec2 position;
void main(){gl_Position=vec4(position,0.,1.);}`;
const FRAG = `#version 300 es
precision highp float;
uniform vec2 uCenter,uHalfSize;
uniform float uRadius,uAngle,uPx,uIntensity,uShineSize,uShineFade,uThickness,uBaseWidth;
uniform vec3 uLineColor,uBaseColor;
out vec4 fragColor;
float sd(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
void main(){
  vec2 p=gl_FragCoord.xy-uCenter;
  float d=sd(p,uHalfSize,uRadius);
  vec2 L=vec2(cos(uAngle),sin(uAngle));
  float base=(1.-smoothstep(0.,uBaseWidth,abs(d)))*.45;
  vec2 n=normalize(p/(uHalfSize*uHalfSize)+1e-6);
  float phi=acos(clamp(abs(dot(n,L)),0.,1.));
  float rim=1.-smoothstep(uShineSize-uShineFade,uShineSize+uShineFade+1e-4,phi);
  float x=d/(uThickness+1e-6);
  float line=exp(-mix(1.,1.6,smoothstep(0.,1.5,x))*x*x);
  float hi=line*rim*(1.-smoothstep(.5*uPx,3.*uPx,abs(d)))*uIntensity;
  fragColor=vec4(uBaseColor*base+uLineColor*hi,clamp(base+hi,0.,1.));
}`;

type SpecularButtonProps = {
  children?: ReactNode;
  href?: string;
  as?: "button" | "span";
  size?: "sm" | "md" | "lg";
  radius?: number;
  tint?: string;
  tintOpacity?: number;
  blur?: number;
  textColor?: string;
  lineColor?: string;
  baseColor?: string;
  intensity?: number;
  shineSize?: number;
  shineFade?: number;
  thickness?: number;
  speed?: number;
  followMouse?: boolean;
  proximity?: number;
  autoAnimate?: boolean;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLElement>;
  type?: "button" | "submit" | "reset";
  className?: string;
};

export default function SpecularButton({
  children = "Get Started",
  href,
  as = "button",
  size,
  radius = 18,
  tint = "#ffffff",
  tintOpacity = 0,
  blur = 0,
  textColor = "#f5f5f5",
  lineColor = "#ffffff",
  baseColor = "#525252",
  intensity = 1,
  shineSize = 10,
  shineFade = 40,
  thickness = 1,
  speed = 0.35,
  followMouse = true,
  proximity = 250,
  autoAnimate = false,
  disabled = false,
  onClick,
  type = "button",
  className = "",
}: SpecularButtonProps) {
  const elementRef = useRef<HTMLElement | null>(null);
  const fxRef = useRef<HTMLSpanElement | null>(null);
  const propsRef = useRef({ radius, lineColor, baseColor, intensity, shineSize, shineFade, thickness, speed, followMouse, proximity, autoAnimate });

  useEffect(() => {
    propsRef.current = { radius, lineColor, baseColor, intensity, shineSize, shineFade, thickness, speed, followMouse, proximity, autoAnimate };
  }, [autoAnimate, baseColor, followMouse, intensity, lineColor, proximity, radius, shineFade, shineSize, speed, thickness]);

  useEffect(() => {
    const element = elementRef.current;
    const host = fxRef.current;
    if (!element || !host) return;

    // The effect is a thin highlight, so full retina resolution adds GPU cost
    // without a visible quality gain on dense screens.
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const renderer = new Renderer({ alpha: true, premultipliedAlpha: true, antialias: true, dpr });
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const geometry = new Triangle(gl);
    if (geometry.attributes.uv) delete geometry.attributes.uv;
    const program = new Program(gl, {
      vertex: VERT,
      fragment: FRAG,
      uniforms: {
        uCenter: { value: [0, 0] },
        uHalfSize: { value: [1, 1] },
        uRadius: { value: 0 },
        uAngle: { value: 2.4 },
        uPx: { value: dpr },
        uLineColor: { value: [1, 1, 1] },
        uBaseColor: { value: [.32, .32, .32] },
        uIntensity: { value: 1 },
        uShineSize: { value: .17 },
        uShineFade: { value: .7 },
        uThickness: { value: 1 },
        uBaseWidth: { value: dpr },
      },
    });
    const mesh = new Mesh(gl, { geometry, program });
    host.appendChild(gl.canvas);

    const sizeRef = { w: 1, h: 1 };
    const resize = () => {
      const rect = element.getBoundingClientRect();
      sizeRef.w = rect.width;
      sizeRef.h = rect.height;
      renderer.setSize(rect.width + PAD * 2, rect.height + PAD * 2);
      program.uniforms.uCenter.value = [(PAD + rect.width / 2) * dpr, (PAD + rect.height / 2) * dpr];
      program.uniforms.uHalfSize.value = [(rect.width / 2) * dpr, (rect.height / 2) * dpr];
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(element);
    resize();

    let pointerAngle: number | null = null;
    let proximityT = 0;
    let angle = 2.4;
    let idleAngle = 2.4;
    let bright = 0;
    let last = performance.now();
    let frame = 0;
    const lineColorValue = new Color();
    const baseColorValue = new Color();
    const update = (now: number) => {
      frame = 0;
      const dt = Math.min((now - last) / 1000, .05);
      last = now;
      const props = propsRef.current;
      idleAngle += props.speed * dt;
      const steer = props.followMouse && pointerAngle !== null && (!props.autoAnimate || proximityT > 0);
      const target = steer ? pointerAngle! : idleAngle;
      const diff = ((target - angle + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      angle += diff * (1 - Math.exp(-dt * 7));
      const brightTarget = props.autoAnimate ? 1 : proximityT;
      bright += (brightTarget - bright) * (1 - Math.exp(-dt * 8));

      lineColorValue.set(props.lineColor);
      baseColorValue.set(props.baseColor);
      program.uniforms.uAngle.value = angle;
      program.uniforms.uRadius.value = Math.min(props.radius, Math.min(sizeRef.w, sizeRef.h) / 2) * dpr;
      program.uniforms.uLineColor.value = [lineColorValue.r, lineColorValue.g, lineColorValue.b];
      program.uniforms.uBaseColor.value = [baseColorValue.r, baseColorValue.g, baseColorValue.b];
      program.uniforms.uIntensity.value = props.intensity * bright;
      program.uniforms.uShineSize.value = props.shineSize * Math.PI / 180;
      program.uniforms.uShineFade.value = props.shineFade * Math.PI / 180;
      program.uniforms.uThickness.value = props.thickness * dpr;
      renderer.render({ scene: mesh });

      if (props.autoAnimate || proximityT > .001 || bright > .001) {
        frame = requestAnimationFrame(update);
      }
    };
    const requestRender = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(update);
    };
    const onPointerMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(rect.left - event.clientX, 0, event.clientX - rect.right);
      const dy = Math.max(rect.top - event.clientY, 0, event.clientY - rect.bottom);
      const distance = Math.hypot(dx, dy);
      if (distance === 0) {
        const nx = (event.clientX - cx) / (rect.width / 2);
        const ny = (cy - event.clientY) / (rect.height / 2);
        pointerAngle = Math.atan2(2 / rect.height, -2 / rect.width) + nx * .3 + ny * .15;
      } else {
        pointerAngle = Math.atan2(cy - event.clientY, event.clientX - cx);
      }
      const t = Math.max(0, 1 - distance / Math.max(propsRef.current.proximity, 1));
      proximityT = t * t * (3 - 2 * t);
      requestRender();
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    requestRender();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      if (gl.canvas.parentNode === host) host.removeChild(gl.canvas);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  const classes = `specular-button${size ? ` specular-button--${size}` : ""}${className ? ` ${className}` : ""}`;
  const style = {
    "--sb-radius": `${radius}px`,
    "--sb-tint": tint,
    "--sb-tint-opacity": tintOpacity,
    "--sb-blur": `${blur}px`,
    "--sb-text-color": textColor,
  } as CSSProperties;
  const content = <><span ref={fxRef} className="specular-button__fx" aria-hidden="true" /><span className="specular-button__label">{children}</span></>;

  if (href) {
    return <a ref={elementRef as Ref<HTMLAnchorElement>} href={href} className={classes} style={style} aria-disabled={disabled || undefined} onClick={onClick as MouseEventHandler<HTMLAnchorElement>}>{content}</a>;
  }
  if (as === "span") {
    return <span ref={elementRef as Ref<HTMLSpanElement>} className={classes} style={style} aria-disabled={disabled || undefined}>{content}</span>;
  }
  return <button ref={elementRef as Ref<HTMLButtonElement>} type={type} disabled={disabled} onClick={onClick as MouseEventHandler<HTMLButtonElement>} className={classes} style={style}>{content}</button>;
}

export function SpecularTag({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`specular-button specular-button--sm specular-tag specular-tag--css${className ? ` ${className}` : ""}`}>
      <span className="specular-button__label">{children}</span>
    </span>
  );
}
