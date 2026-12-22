import { useEffect, useRef, useState } from "react";
import { BRAND, ROXY_GROUP_URL } from "../data/site.js";
import { PRODUCTS, PRODUCT_FAMILIES, getProductPath } from "../data/products.js";
import { prefersReducedMotion, resizeCanvasToDisplay } from "../utils/canvas.js";
import { Link } from "../utils/router.jsx";
import { TalkToRiaButton } from "./Buttons.jsx";
import { Icon, iconForSlug } from "./Icon.jsx";
import { RiaRobot } from "./RiaRobot.jsx";

const LOOP_RX = 440;
const LOOP_RY = 287.5;
const LOOP_CX = 600;
const LOOP_CY = 168;

const lemniscatePoint = (deg) => {
  const rad = (deg * Math.PI) / 180;
  const denom = 1 + Math.sin(rad) ** 2;
  return [
    LOOP_CX + (LOOP_RX * Math.cos(rad)) / denom,
    LOOP_CY + (LOOP_RY * Math.sin(rad) * Math.cos(rad)) / denom,
  ];
};

const LEMNISCATE_PATH =
  "M" +
  Array.from({ length: 121 }, (_, idx) =>
    lemniscatePoint(idx * 3)
      .map((v) => v.toFixed(1))
      .join(" "),
  ).join("L") +
  "Z";

const NODE_ANGLES = [230, 180, 130, -60, -22, 22, 60];

const VERTEX_SHADER = `attribute vec4 s;uniform vec2 R,core,lc;uniform float la,T,e,D,narrow;varying vec3 c;
void main(){float id=floor(s.x*46.);float h=fract(id*.618034),h2=fract(id*.3717);
float a=id/46.*6.28318+.35*sin(id*7.);float L=(.22+.78*h)*R.x*mix(.62,.95,narrow);
float t=fract(s.y+T*.03*(.5+h2));vec2 d=vec2(cos(a),sin(a)*.86),n=vec2(-d.y,d.x);
vec2 p0=core+d*(t*L)+n*(sin(t*2.7+id)*L*.13+sin(T*.5+id)*t*10.)+(s.zw-.5)*(2.+t*7.);
float head=pow(fract(t-T*.16+h2),14.);float b0=(1.-t)*.55+head*1.7+.12;
b0*=mix(smoothstep(.36,.62,p0.x/R.x),.6,narrow);
float u=s.y*6.28318+T*.13,si=sin(u),co=cos(u),k=1.+si*si;float w=(s.z-.5)*(.5+.5*cos(u*2.+T*.4));
vec2 p1=lc+vec2(la*co,la*.6534*si*co)/k+vec2((s.w-.5)*.02,w*.085+sin(u*9.+T*1.4+s.w*6.)*.006)*la;
float flow=pow(fract(s.y*5.-T*.12),10.);float b1=.34+flow*1.1+.25*s.w;
float m=smoothstep(0.,1.,clamp(e*1.7-s.w*.7,0.,1.));vec2 p=mix(p0,p1,m);p+=normalize(p1-p0+.01).yx*vec2(1.,-1.)*sin(m*3.14159)*R.y*.12*(s.z-.2);
vec3 blue=vec3(.12,.42,1.),cy=vec3(.36,.82,1.),te=vec3(0.,.9,.78),pu=vec3(.45,.36,1.);
c=mix(mix(blue,cy,s.w+head),mix(blue,te,smoothstep(-.7,.7,(p.x-lc.x)/la)),m);if(s.w>.93)c=pu;
c*=mix(b0,b1,m);gl_Position=vec4(p/R*2.-1.,0.,1.);gl_Position.y*=-1.;gl_PointSize=(1.3+2.6*s.w*s.w+head*2.*(1.-m)+flow*1.6*m)*D;}`;

const FRAGMENT_SHADER =
  "precision mediump float;varying vec3 c;void main(){float r=length(gl_PointCoord-.5);float a=smoothstep(.5,.05,r);gl_FragColor=vec4(c*a,0.);}";

function createParticleRenderer(canvas, count) {
  const gl = canvas.getContext("webgl", {
    antialias: false,
    premultipliedAlpha: true,
    powerPreference: "low-power",
  });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, src] of [
    [gl.VERTEX_SHADER, VERTEX_SHADER],
    [gl.FRAGMENT_SHADER, FRAGMENT_SHADER],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(shader));
      return null;
    }
    gl.attachShader(program, shader);
  }

  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const data = new Float32Array(count * 4);
  for (let i = 0; i < data.length; i++) data[i] = Math.random();

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);

  const attrib = gl.getAttribLocation(program, "s");
  gl.enableVertexAttribArray(attrib);
  gl.vertexAttribPointer(attrib, 4, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);

  const uLoc = (name) => gl.getUniformLocation(program, name);
  const uniforms = {
    R: uLoc("R"),
    core: uLoc("core"),
    lc: uLoc("lc"),
    la: uLoc("la"),
    T: uLoc("T"),
    e: uLoc("e"),
    D: uLoc("D"),
    narrow: uLoc("narrow"),
  };

  return (timeSec, progress, width, height, dpr, corePos, loopCenter, loopScale) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uniforms.R, width, height);
    gl.uniform2f(uniforms.core, corePos[0], corePos[1]);
    gl.uniform2f(uniforms.lc, loopCenter[0], loopCenter[1]);
    gl.uniform1f(uniforms.la, loopScale);
    gl.uniform1f(uniforms.T, timeSec);
    gl.uniform1f(uniforms.e, progress);
    gl.uniform1f(uniforms.D, dpr);
    gl.uniform1f(uniforms.narrow, width < 861 ? 1 : 0);
    gl.drawArrays(gl.POINTS, 0, count);
  };
}

export function HeroStage() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const ringRef = useRef(null);
  const [activeNode, setActiveNode] = useState(1);

  const activeProduct = PRODUCTS[activeNode];

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (prefersReducedMotion()) {
      section.classList.add("calm");
      return;
    }

    const renderParticles = createParticleRenderer(
      canvas,
      innerWidth < 861 ? 2600 : 8000,
    );
    if (renderParticles) section.classList.add("gl");

    const stageEl = section.firstElementChild;
    const robotEl = section.querySelector(".robot");
    let rafId = 0;
    let smoothed = -1;
    let visible = true;

    const onContextLost = (e) => {
      e.preventDefault();
      section.classList.remove("gl");
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    const frame = (ts) => {
      const rect = section.getBoundingClientRect();
      const raw = Math.max(
        0,
        Math.min(1, -rect.top / Math.max(1, rect.height - innerHeight)),
      );
      smoothed = smoothed < 0 ? raw : smoothed + (raw - smoothed) * 0.11;
      if (Math.abs(raw - smoothed) < 5e-4) smoothed = raw;

      const eased = smoothed * smoothed * (3 - 2 * smoothed);
      section.style.setProperty("--e", eased.toFixed(4));
      section.dataset.beat = smoothed < 0.36 ? "a" : smoothed > 0.6 ? "b" : "";

      if (renderParticles) {
        const stageRect = stageEl.getBoundingClientRect();
        const robotRect = robotEl.getBoundingClientRect();
        const ringRect = ringRef.current.getBoundingClientRect();
        const dpr = resizeCanvasToDisplay(canvas, 1.5);
        renderParticles(
          ts / 1000,
          eased,
          stageRect.width,
          stageRect.height,
          dpr,
          [
            robotRect.left - stageRect.left + robotRect.width * 0.505,
            robotRect.top - stageRect.top + robotRect.height * 0.2,
          ],
          [
            ringRect.left - stageRect.left + ringRect.width / 2,
            ringRect.top - stageRect.top + ringRect.height / 2,
          ],
          (ringRect.width * LOOP_RX) / 1200,
        );
      }

      rafId = visible && !document.hidden ? requestAnimationFrame(frame) : 0;
    };

    const start = () => {
      if (!rafId && visible && !document.hidden) {
        rafId = requestAnimationFrame(frame);
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    io.observe(section);
    document.addEventListener("visibilitychange", start);
    start();

    return () => {
      cancelAnimationFrame(rafId);
      rafId = -1;
      io.disconnect();
      document.removeEventListener("visibilitychange", start);
      canvas.removeEventListener("webglcontextlost", onContextLost);
    };
  }, []);

  return (
    <section className="mind" ref={sectionRef} data-beat="a">
      <div className="mind-stage">
        <RiaRobot eager />
        <canvas ref={canvasRef} aria-hidden="true" />

        <div className="beat-a wrap">
          <h1 aria-label={BRAND.headline}>
            {BRAND.headline.split(" ").map((word, idx) => (
              <span key={idx} aria-hidden="true">
                <i style={{ animationDelay: `${0.08 + idx * 0.07}s` }}>
                  {word}
                </i>{" "}
              </span>
            ))}
          </h1>
          <p className="lede">
            One AI platform delivering specialised intelligence solutions for
            marketing, collections, ordering, distribution, financial operations
            and institutional workflows.
          </p>
          <div className="btns">
            <Link className="btn light" href="/products">
              Explore our products
            </Link>
            <Link className="btn line inv" href="/contact?type=demo">
              Book a demo
            </Link>
            <TalkToRiaButton className="btn line inv">
              Talk to RIA
            </TalkToRiaButton>
          </div>
          <p className="hero-by">
            An AI technology initiative of{" "}
            <a href={ROXY_GROUP_URL} target="_blank" rel="noopener">
              Roxy Group
            </a>
            .
          </p>
        </div>

        <p className="cue" aria-hidden="true">
          Scroll to meet RIA
          <i />
        </p>

        <div className="beat-b">
          <div className="wrap b-text">
            <h2>One AI platform. Seven business intelligences.</h2>
            <p aria-live="polite">
              <strong>{activeProduct.name}</strong>
              {activeProduct.summary}
            </p>
          </div>

          <div className="ring" ref={ringRef}>
            <svg viewBox="0 0 1200 336" aria-hidden="true">
              <defs>
                <linearGradient id="lg" x1="0" x2="1">
                  <stop offset="0" stopColor="#0a4dff" />
                  <stop offset="1" stopColor="#00dcc0" />
                </linearGradient>
              </defs>
              <path d={LEMNISCATE_PATH} stroke="url(#lg)" />
            </svg>

            {PRODUCTS.map((product, idx) => {
              const [cx, cy] = lemniscatePoint(NODE_ANGLES[idx]);
              return (
                <Link
                  key={product.slug}
                  href={getProductPath(product.slug)}
                  className={`node ${cy < LOOP_CY - 5 ? "up" : "dn"} ${
                    activeNode === idx ? "on" : ""
                  }`}
                  style={{
                    left: `${(cx / 1200) * 100}%`,
                    top: `${(cy / 336) * 100}%`,
                  }}
                  onMouseEnter={() => setActiveNode(idx)}
                  onFocus={() => setActiveNode(idx)}
                  aria-label={product.name}
                >
                  <i>
                    <Icon name={iconForSlug(product.slug)} size={24} />
                  </i>
                  <span>{product.short}</span>
                </Link>
              );
            })}
          </div>

          <div className="ring-list wrap">
            {["agent", "enterprise"].map((family) => (
              <div key={family}>
                <h3>{PRODUCT_FAMILIES[family].name}</h3>
                <ul>
                  {PRODUCTS.filter((p) => p.family === family).map(
                    (product) => (
                      <li key={product.slug}>
                        <Link href={getProductPath(product.slug)}>
                          {product.short}
                        </Link>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
