import React, { useEffect, useRef } from 'react';

interface InteractiveLogisticsGlobe3DProps {
  activeMarket: 'thailand' | 'philippines' | 'malaysia' | 'myanmar';
  className?: string;
}

export const InteractiveLogisticsGlobe3D: React.FC<InteractiveLogisticsGlobe3DProps> = ({
  activeMarket,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { antialias: true, alpha: true });
    if (!gl) return;

    // Vertex Shader: 3D point cloud with perspective projection and depth attenuation
    const vsSource = `
      attribute vec3 aPosition;
      attribute float aSize;
      attribute vec3 aColor;

      uniform mat4 uMatrix;
      uniform float uTime;

      varying vec3 vColor;
      varying float vDepth;

      void main() {
        vec4 pos = uMatrix * vec4(aPosition, 1.0);
        gl_Position = pos;
        
        // Depth-based sizing & opacity
        gl_PointSize = aSize * (1.2 + 0.5 * sin(uTime * 2.0 + aPosition.x * 5.0)) * (240.0 / (pos.z + 320.0));
        vColor = aColor;
        vDepth = (pos.z + 150.0) / 300.0;
      }
    `;

    // Fragment Shader: Glowing circular radar dots
    const fsSource = `
      precision mediump float;
      varying vec3 vColor;
      varying float vDepth;

      void main() {
        vec2 coord = gl_PointCoord - vec2(0.5);
        float dist = length(coord);
        if (dist > 0.5) discard;

        float alpha = smoothstep(0.5, 0.05, dist) * clamp(vDepth, 0.25, 1.0);
        gl_FragColor = vec4(vColor, alpha);
      }
    `;

    function createShader(glCtx: WebGLRenderingContext, type: number, source: string) {
      const shader = glCtx.createShader(type);
      if (!shader) return null;
      glCtx.shaderSource(shader, source);
      glCtx.compileShader(shader);
      if (!glCtx.getShaderParameter(shader, glCtx.COMPILE_STATUS)) {
        glCtx.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vertexShader = createShader(gl, gl.VERTEX_SHADER, vsSource);
    const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fsSource);
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    // Generate 3D sphere points (Logistics Network Sphere)
    const points: number[] = [];
    const colors: number[] = [];
    const sizes: number[] = [];

    const numPoints = 280;
    const radius = 105;

    for (let i = 0; i < numPoints; i++) {
      // Fibonacci sphere distribution
      const y = 1 - (i / (numPoints - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = 2.399963229728653 * i; // Golden angle

      const x = Math.cos(theta) * radiusAtY * radius;
      const z = Math.sin(theta) * radiusAtY * radius;
      const py = y * radius;

      points.push(x, py, z);

      // Latitudinal color gradation (Golden Amber to Deep Tech Cyan)
      if (Math.abs(py) < 30) {
        // Equator logistics belt: Amber Glow
        colors.push(0.99, 0.74, 0.1, 0.85, 0.45, 0.1, 0.3, 0.75, 0.95);
        sizes.push(4.5 + Math.random() * 2.5);
      } else {
        // Polar rings: Cyan / Slate Blue
        colors.push(0.2, 0.6, 0.9, 0.4, 0.7, 0.95, 0.6, 0.3, 0.9);
        sizes.push(2.5 + Math.random() * 2.0);
      }
    }

    // Add Highlight Anchor Nodes for 4 Key Hubs
    // 0: Bangkok (Thailand), 1: Manila (Philippines), 2: Kuala Lumpur (Malaysia), 3: Yangon (Myanmar)
    const hubs = [
      { name: 'thailand', lat: 13.7, lon: 100.5, color: [0.99, 0.74, 0.1] }, // Amber
      { name: 'philippines', lat: 14.5, lon: 121.0, color: [0.91, 0.25, 0.2] }, // Red
      { name: 'malaysia', lat: 3.1, lon: 101.6, color: [0.1, 0.85, 0.45] }, // Emerald
      { name: 'myanmar', lat: 16.8, lon: 96.1, color: [0.65, 0.35, 0.95] }, // Purple
    ];

    hubs.forEach((hub) => {
      const phi = (90 - hub.lat) * (Math.PI / 180);
      const theta = (hub.lon + 180) * (Math.PI / 180);
      const x = -(radius * Math.sin(phi) * Math.cos(theta));
      const z = radius * Math.sin(phi) * Math.sin(theta);
      const y = radius * Math.cos(phi);

      // Add pulsating center node
      points.push(x, y, z);
      colors.push(hub.color[0], hub.color[1], hub.color[2]);
      sizes.push(10.0);

      // Add orbiting halo particles for each hub
      for (let k = 0; k < 6; k++) {
        const ringAngle = (k / 6) * Math.PI * 2;
        points.push(x + Math.cos(ringAngle) * 8, y + Math.sin(ringAngle) * 8, z);
        colors.push(hub.color[0], hub.color[1], hub.color[2]);
        sizes.push(4.0);
      }
    });

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);

    const aPosLoc = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(aPosLoc);
    gl.vertexAttribPointer(aPosLoc, 3, gl.FLOAT, false, 0, 0);

    const colorBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, colorBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(colors), gl.STATIC_DRAW);

    const aColorLoc = gl.getAttribLocation(program, 'aColor');
    gl.enableVertexAttribArray(aColorLoc);
    gl.vertexAttribPointer(aColorLoc, 3, gl.FLOAT, false, 0, 0);

    const sizeBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, sizeBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(sizes), gl.STATIC_DRAW);

    const aSizeLoc = gl.getAttribLocation(program, 'aSize');
    gl.enableVertexAttribArray(aSizeLoc);
    gl.vertexAttribPointer(aSizeLoc, 1, gl.FLOAT, false, 0, 0);

    const uMatrixLoc = gl.getUniformLocation(program, 'uMatrix');
    const uTimeLoc = gl.getUniformLocation(program, 'uTime');

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.clearColor(0.0, 0.0, 0.0, 0.0);

    let animationFrameId: number;
    let rotationY = 0;
    let rotationX = 0.25;
    let targetRotationY = 0;

    // Set rotation target depending on active market
    const marketAngles: Record<string, number> = {
      thailand: 0.6,
      philippines: 1.8,
      malaysia: 3.2,
      myanmar: 4.8,
    };

    targetRotationY = marketAngles[activeMarket] || 0;

    const startTime = performance.now();

    function render() {
      if (!canvas || !gl) return;

      const time = (performance.now() - startTime) * 0.001;

      // Smooth interpolation toward target market orientation
      const currentTarget = marketAngles[activeMarket] || 0;
      targetRotationY = currentTarget;
      rotationY += (targetRotationY + time * 0.15 - rotationY) * 0.05;

      // Handle Resize
      if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) {
        canvas.width = canvas.clientWidth * window.devicePixelRatio;
        canvas.height = canvas.clientHeight * window.devicePixelRatio;
        gl.viewport(0, 0, canvas.width, canvas.height);
      }

      gl.clear(gl.COLOR_BUFFER_BIT);

      // Build 4x4 Ortho / Perspective Model-View Matrix
      const aspect = canvas.width / canvas.height;
      const cosY = Math.cos(rotationY);
      const sinY = Math.sin(rotationY);
      const cosX = Math.cos(rotationX);
      const sinX = Math.sin(rotationX);

      // Model matrix: Rotate around X and Y
      // m00 m01 m02 m03
      // m10 m11 m12 m13
      // m20 m21 m22 m23
      // m30 m31 m32 m33
      const scale = 1.0;
      const matrix = new Float32Array([
        (cosY * scale) / aspect,
        sinY * sinX * scale,
        sinY * cosX,
        0,
        0,
        (cosX * scale) / 1.0,
        -sinX,
        0,
        (-sinY * scale) / aspect,
        cosY * sinX * scale,
        cosY * cosX,
        0,
        0,
        0,
        0,
        1.5,
      ]);

      gl.uniformMatrix4fv(uMatrixLoc, false, matrix);
      gl.uniform1f(uTimeLoc, time);

      gl.drawArrays(gl.POINTS, 0, points.length / 3);

      animationFrameId = requestAnimationFrame(render);
    }

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (gl) {
        gl.deleteBuffer(posBuffer);
        gl.deleteBuffer(colorBuffer);
        gl.deleteBuffer(sizeBuffer);
        gl.deleteProgram(program);
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);
      }
    };
  }, [activeMarket]);

  return (
    <div className={`relative overflow-hidden pointer-events-none select-none ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(7,11,25,0.85)_100%)] pointer-events-none" />
    </div>
  );
};
