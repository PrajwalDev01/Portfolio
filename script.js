/* script.js - Prajwal Yeshyagol Portfolio */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Mobile Drawer Navigation Toggle
    // ==========================================
    const mobileToggle = document.querySelector('.mobile-nav-toggle');
    const mobileDrawer = document.querySelector('.mobile-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    function toggleDrawer() {
        mobileToggle.classList.toggle('active');
        mobileDrawer.classList.toggle('open');
    }
    
    mobileToggle.addEventListener('click', toggleDrawer);
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileDrawer.classList.contains('open')) {
                toggleDrawer();
            }
        });
    });

    // ==========================================
    // 2. Sticky Navbar Scroll Effect
    // ==========================================
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==========================================
    // 3. Dynamic Typewriter Animation
    // ==========================================
    const words = ["Full Stack Developer", "Backend Engineer", "Java Specialist", "UI/UX Developer"];
    const typingSpan = document.getElementById('typing-text');
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;
    
    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingSpan.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 40;
        } else {
            typingSpan.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 90;
        }
        
        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2200; // Pause at full word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 400; // Pause before next word
        }
        
        setTimeout(typeEffect, typeSpeed);
    }
    
    if (typingSpan) {
        typeEffect();
    }

    // ==========================================
    // 4. Three.js 3D Background Constellation & Global Mouse Tracking
    // ==========================================
    let waveScene, waveCamera, waveRenderer, waveParticles, waveLines;
    const numParticles = 110;
    const particlePositions = new Float32Array(numParticles * 3);
    const particleVelocities = [];
    
    // Limits of our box
    const boxWidth = 440;
    const boxHeight = 320;
    const boxDepth = 220;

    let waveScrollTarget = 0;
    let waveScrollCurrent = 0;
    let mouse3D = new THREE.Vector3(9999, 9999, 0);

    window.addEventListener('mousemove', (e) => {
        const mouseXNormalized = (e.clientX / window.innerWidth) * 2 - 1;
        const mouseYNormalized = -(e.clientY / window.innerHeight) * 2 + 1;
        // Project to z = 0 plane based on camera z = 250
        mouse3D.x = mouseXNormalized * 230;
        mouse3D.y = mouseYNormalized * 170;
    });

    window.addEventListener('mouseleave', () => {
        mouse3D.set(9999, 9999, 0);
    });

    function init3DBackground() {
        const bgCanvas = document.getElementById('canvas-particles');
        if (!bgCanvas) return;

        waveScene = new THREE.Scene();
        
        // Setup Camera
        waveCamera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
        waveCamera.position.z = 250;

        // Setup Renderer
        waveRenderer = new THREE.WebGLRenderer({ canvas: bgCanvas, alpha: true, antialias: true });
        waveRenderer.setSize(window.innerWidth, window.innerHeight);
        waveRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Create particles
        for (let i = 0; i < numParticles; i++) {
            const x = (Math.random() - 0.5) * boxWidth;
            const y = (Math.random() - 0.5) * boxHeight;
            const z = (Math.random() - 0.5) * boxDepth;

            particlePositions[i * 3] = x;
            particlePositions[i * 3 + 1] = y;
            particlePositions[i * 3 + 2] = z;

            particleVelocities.push({
                x: (Math.random() - 0.5) * 0.2,
                y: (Math.random() - 0.5) * 0.2,
                z: (Math.random() - 0.5) * 0.2
            });
        }

        const particleGeometry = new THREE.BufferGeometry();
        particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

        // Canvas texture for glowing round particles
        const pCanvas = document.createElement('canvas');
        pCanvas.width = 16;
        pCanvas.height = 16;
        const pCtx = pCanvas.getContext('2d');
        const gradient = pCtx.createRadialGradient(8, 8, 0, 8, 8, 8);
        gradient.addColorStop(0, 'rgba(16, 185, 129, 1)');
        gradient.addColorStop(0.3, 'rgba(20, 184, 166, 0.7)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        pCtx.fillStyle = gradient;
        pCtx.fillRect(0, 0, 16, 16);
        const particleTexture = new THREE.CanvasTexture(pCanvas);

        const particleMaterial = new THREE.PointsMaterial({
            size: 4.5,
            map: particleTexture,
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        waveParticles = new THREE.Points(particleGeometry, particleMaterial);
        waveScene.add(waveParticles);

        // Lines Geometry
        const lineGeometry = new THREE.BufferGeometry();
        const maxLines = 300;
        const linePositions = new Float32Array(maxLines * 6);
        const lineColors = new Float32Array(maxLines * 6);

        lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
        lineGeometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

        const lineMaterial = new THREE.LineBasicMaterial({
            vertexColors: true,
            transparent: true,
            blending: THREE.AdditiveBlending,
            linewidth: 1,
            depthWrite: false
        });

        waveLines = new THREE.LineSegments(lineGeometry, lineMaterial);
        waveScene.add(waveLines);

        // Event Listeners
        window.addEventListener('resize', () => {
            waveCamera.aspect = window.innerWidth / window.innerHeight;
            waveCamera.updateProjectionMatrix();
            waveRenderer.setSize(window.innerWidth, window.innerHeight);
        });

        window.addEventListener('scroll', () => {
            waveScrollTarget = window.scrollY;
        });

        animate3DBackground();
    }

    function animate3DBackground() {
        requestAnimationFrame(animate3DBackground);

        waveScrollCurrent += (waveScrollTarget - waveScrollCurrent) * 0.05;

        const positions = waveParticles.geometry.attributes.position.array;
        
        for (let i = 0; i < numParticles; i++) {
            const idx = i * 3;
            
            positions[idx] += particleVelocities[i].x;
            positions[idx + 1] += particleVelocities[i].y;
            positions[idx + 2] += particleVelocities[i].z;

            // Boundary wrap around for organic seamless flow
            if (positions[idx] < -boxWidth / 2) positions[idx] = boxWidth / 2;
            if (positions[idx] > boxWidth / 2) positions[idx] = -boxWidth / 2;

            if (positions[idx + 1] < -boxHeight / 2) positions[idx + 1] = boxHeight / 2;
            if (positions[idx + 1] > boxHeight / 2) positions[idx + 1] = -boxHeight / 2;

            if (positions[idx + 2] < -boxDepth / 2) positions[idx + 2] = boxDepth / 2;
            if (positions[idx + 2] > boxDepth / 2) positions[idx + 2] = -boxDepth / 2;

            // Mouse Repulsion
            const dx = positions[idx] - mouse3D.x;
            const dy = positions[idx + 1] - mouse3D.y;
            const dz = positions[idx + 2] - mouse3D.z;
            const distToMouse = Math.sqrt(dx*dx + dy*dy + dz*dz);
            if (distToMouse < 90) {
                const force = (90 - distToMouse) * 0.02;
                positions[idx] += (dx / distToMouse) * force;
                positions[idx + 1] += (dy / distToMouse) * force;
                positions[idx + 2] += (dz / distToMouse) * force;
            }
        }
        
        waveParticles.geometry.attributes.position.needsUpdate = true;

        const linePositions = waveLines.geometry.attributes.position.array;
        const lineColors = waveLines.geometry.attributes.color.array;
        
        let lineIndex = 0;
        let colorIndex = 0;
        let connections = 0;
        const maxLines = 300;
        const maxDistance = 70;

        const colorRed    = { r: 16/255,  g: 185/255, b: 129/255 };
        const colorOrange  = { r: 20/255,  g: 184/255, b: 166/255 };

        for (let i = 0; i < numParticles; i++) {
            for (let j = i + 1; j < numParticles; j++) {
                if (connections >= maxLines) break;

                const idxA = i * 3;
                const idxB = j * 3;

                const dx = positions[idxA] - positions[idxB];
                const dy = positions[idxA + 1] - positions[idxB + 1];
                const dz = positions[idxA + 2] - positions[idxB + 2];
                const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);

                if (dist < maxDistance) {
                    linePositions[lineIndex] = positions[idxA];
                    linePositions[lineIndex + 1] = positions[idxA + 1];
                    linePositions[lineIndex + 2] = positions[idxA + 2];

                    linePositions[lineIndex + 3] = positions[idxB];
                    linePositions[lineIndex + 4] = positions[idxB + 1];
                    linePositions[lineIndex + 5] = positions[idxB + 2];

                    lineIndex += 6;

                    const alpha = 1.0 - (dist / maxDistance);
                    const baseCol = (i % 2 === 0) ? colorRed : colorOrange;
                    
                    const r = baseCol.r * alpha * 0.45;
                    const g = baseCol.g * alpha * 0.45;
                    const b = baseCol.b * alpha * 0.45;

                    lineColors[colorIndex] = r;
                    lineColors[colorIndex + 1] = g;
                    lineColors[colorIndex + 2] = b;

                    lineColors[colorIndex + 3] = r;
                    lineColors[colorIndex + 4] = g;
                    lineColors[colorIndex + 5] = b;

                    colorIndex += 6;
                    connections++;
                }
            }
        }

        waveLines.geometry.setDrawRange(0, connections * 2);
        waveLines.geometry.attributes.position.needsUpdate = true;
        waveLines.geometry.attributes.color.needsUpdate = true;

        waveCamera.position.y = -waveScrollCurrent * 0.12;
        waveCamera.lookAt(new THREE.Vector3(0, -waveScrollCurrent * 0.12, 0));

        waveRenderer.render(waveScene, waveCamera);
    }

    // ==========================================
    // Three.js 3D Hero — Holographic Gyroscopic Quantum Core
    // ==========================================
    let heroScene, heroCamera, heroRenderer, heroGroup;
    let quantumCore, innerCrystal, outerShell;
    let gyroRings = [];
    let quantumOrbs = [];
    let dustCloud;
    let heroTime = 0;
    let heroMouseX = 0, heroMouseY = 0;

    window.addEventListener('mousemove', (e) => {
        heroMouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
        heroMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    function init3DHero() {
        const container = document.getElementById('hero-3d-container');
        if (!container) return;

        const width  = container.clientWidth  || 500;
        const height = container.clientHeight || 500;

        heroScene = new THREE.Scene();

        // Camera — slightly pulled back for breathing room
        heroCamera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
        heroCamera.position.set(0, 0, 22);

        // Renderer
        heroRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        heroRenderer.setSize(width, height);
        heroRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        heroRenderer.shadowMap.enabled = false;
        container.appendChild(heroRenderer.domElement);

        // Master group — everything rotates together for mouse parallax
        heroGroup = new THREE.Group();
        heroScene.add(heroGroup);

        // ── Lighting ──────────────────────────────────────────────────────────
        heroScene.add(new THREE.AmbientLight(0xffffff, 0.3));

        const cyanPt = new THREE.PointLight(0x10b981, 6, 35);
        cyanPt.position.set(-7, 6, 9);
        heroScene.add(cyanPt);

        const emeraldPt = new THREE.PointLight(0x14b8a6, 5, 35);
        emeraldPt.position.set(7, -6, -9);
        heroScene.add(emeraldPt);

        const whiteDir = new THREE.DirectionalLight(0xffffff, 1.8);
        whiteDir.position.set(3, 12, 6);
        heroScene.add(whiteDir);

        const rimLight = new THREE.PointLight(0x047857, 3, 30);
        rimLight.position.set(0, -10, 5);
        heroScene.add(rimLight);

        // ── 1. SOLID INNER CRYSTAL CORE — Octahedron ─────────────────────────
        const coreGeo = new THREE.OctahedronGeometry(1.6, 0);
        const coreMat = new THREE.MeshPhongMaterial({
            color: 0x000000,
            emissive: 0x10b981,
            emissiveIntensity: 0.65,
            specular: 0xffffff,
            shininess: 160,
            transparent: true,
            opacity: 0.92
        });
        innerCrystal = new THREE.Mesh(coreGeo, coreMat);
        heroGroup.add(innerCrystal);

        // Wireframe overlay on inner crystal
        const crystalWireMat = new THREE.MeshBasicMaterial({
            color: 0x10b981,
            wireframe: true,
            transparent: true,
            opacity: 0.22
        });
        const crystalWire = new THREE.Mesh(new THREE.OctahedronGeometry(1.65, 0), crystalWireMat);
        heroGroup.add(crystalWire);
        innerCrystal.userData.wire = crystalWire;

        // ── 2. OUTER DODECAHEDRON SHELL — semi-transparent faceted cage ───────
        const shellGeo = new THREE.IcosahedronGeometry(3.8, 2);
        const shellEdges = new THREE.EdgesGeometry(shellGeo);
        const shellLineMat = new THREE.LineBasicMaterial({
            color: 0x14b8a6,
            transparent: true,
            opacity: 0.32,
            blending: THREE.AdditiveBlending
        });
        outerShell = new THREE.LineSegments(shellEdges, shellLineMat);
        heroGroup.add(outerShell);

        // Glowing node spheres at each vertex of the shell + energy spokes
        const shellNodeGeo = new THREE.SphereGeometry(0.075, 10, 10);
        const vAttr = shellGeo.attributes.position;
        const seenVerts = new Set();
        let vertexCount = 0;
        for (let i = 0; i < vAttr.count; i++) {
            const vx = vAttr.getX(i).toFixed(3);
            const vy = vAttr.getY(i).toFixed(3);
            const vz = vAttr.getZ(i).toFixed(3);
            const key = `${vx},${vy},${vz}`;
            if (seenVerts.has(key)) continue;
            seenVerts.add(key);
            const nodeMat = new THREE.MeshBasicMaterial({
                color: 0x10b981,
                transparent: true,
                opacity: 0.75,
                blending: THREE.AdditiveBlending
            });
            const node = new THREE.Mesh(shellNodeGeo, nodeMat);
            node.position.set(+vx, +vy, +vz);
            outerShell.add(node);

            // Connect a radiating spoke line from core (0,0,0) to this node vertex
            const spkGeo = new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(0, 0, 0),
                new THREE.Vector3(+vx, +vy, +vz)
            ]);
            const spkMat = new THREE.LineBasicMaterial({
                color: vertexCount % 2 === 0 ? 0x10b981 : 0x14b8a6,
                transparent: true,
                opacity: 0.05,
                blending: THREE.AdditiveBlending
            });
            const spoke = new THREE.Line(spkGeo, spkMat);
            outerShell.add(spoke);
            vertexCount++;
        }

        // ── 3. THREE GYROSCOPIC RINGS (each on a different axis tilt) ─────────
        const ringDefs = [
            { rx: 0,            ry: 0,            rz: 0,            radius: 5.8, tube: 0.032, color: 0x10b981, speed: 0.008  },
            { rx: Math.PI / 2,  ry: 0.6,          rz: 0,            radius: 5.4, tube: 0.028, color: 0x14b8a6, speed: -0.011 },
            { rx: Math.PI / 4,  ry: Math.PI / 3,  rz: Math.PI / 6, radius: 6.2, tube: 0.024, color: 0x047857, speed: 0.006  }
        ];

        ringDefs.forEach((def, idx) => {
            const ringGroup = new THREE.Group();
            ringGroup.rotation.set(def.rx, def.ry, def.rz);
            heroGroup.add(ringGroup);

            // Thin torus track
            const trackGeo = new THREE.TorusGeometry(def.radius, def.tube, 8, 80);
            const trackMat = new THREE.MeshBasicMaterial({
                color: def.color,
                transparent: true,
                opacity: 0.35,
                blending: THREE.AdditiveBlending
            });
            const track = new THREE.Mesh(trackGeo, trackMat);
            ringGroup.add(track);

            // Glowing orbiting energy orb on each ring
            const orbGeo = new THREE.SphereGeometry(0.22, 16, 16);
            const orbMat = new THREE.MeshPhongMaterial({
                color: def.color,
                emissive: def.color,
                emissiveIntensity: 1.0,
                specular: 0xffffff,
                shininess: 200,
                transparent: true,
                opacity: 0.9,
                blending: THREE.AdditiveBlending
            });
            const orb = new THREE.Mesh(orbGeo, orbMat);
            orb.userData = {
                angle: (idx * Math.PI * 2) / 3,
                speed: (0.018 + idx * 0.007) * (idx % 2 === 0 ? 1 : -1),
                radius: def.radius,
                trailHistory: []
            };
            ringGroup.add(orb);
            quantumOrbs.push(orb);

            // A secondary orb on each ring, 180° opposite
            const orb2 = orb.clone();
            orb2.userData = {
                angle: orb.userData.angle + Math.PI,
                speed: orb.userData.speed,
                radius: def.radius
            };
            ringGroup.add(orb2);
            quantumOrbs.push(orb2);

            gyroRings.push({ group: ringGroup, speed: def.speed });
        });

        // ── 4. FLOATING QUANTUM DUST PARTICLES ───────────────────────────────
        const dustCount = 280;
        const dustPositions = new Float32Array(dustCount * 3);
        const dustVels = [];
        for (let i = 0; i < dustCount; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi   = Math.acos(2 * Math.random() - 1);
            const r     = 3.5 + Math.random() * 3.5;
            dustPositions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
            dustPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            dustPositions[i * 3 + 2] = r * Math.cos(phi);
            dustVels.push({
                theta: theta,
                phi: phi,
                r: r,
                thetaSpeed: (Math.random() - 0.5) * 0.004,
                phiSpeed:   (Math.random() - 0.5) * 0.003,
                rSpeed:     (Math.random() - 0.5) * 0.012
            });
        }
        const dustGeo = new THREE.BufferGeometry();
        dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));

        // Tiny glowing texture for dust
        const dCanvas = document.createElement('canvas');
        dCanvas.width = dCanvas.height = 8;
        const dCtx = dCanvas.getContext('2d');
        const dGrad = dCtx.createRadialGradient(4, 4, 0, 4, 4, 4);
        dGrad.addColorStop(0, 'rgba(16,185,129,1)');
        dGrad.addColorStop(0.5, 'rgba(20,184,166,0.6)');
        dGrad.addColorStop(1, 'rgba(0,0,0,0)');
        dCtx.fillStyle = dGrad;
        dCtx.fillRect(0, 0, 8, 8);

        const dustMat = new THREE.PointsMaterial({
            size: 2.2,
            map: new THREE.CanvasTexture(dCanvas),
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            opacity: 0.7
        });
        dustCloud = new THREE.Points(dustGeo, dustMat);
        dustCloud.userData.vels = dustVels;
        dustCloud.userData.count = dustCount;
        heroGroup.add(dustCloud);

        // ── 5. ENERGY BEAM SPOKES ───────────────────────────────────────────
        // (Spokes are generated inside the shell loop above for perfect vertex alignment)

        // ── Resize Observer ───────────────────────────────────────────────────
        const ro = new ResizeObserver(() => {
            const w = container.clientWidth  || 500;
            const h = container.clientHeight || 500;
            heroCamera.aspect = w / h;
            heroCamera.updateProjectionMatrix();
            heroRenderer.setSize(w, h);
        });
        ro.observe(container);

        animate3DHero();
    }

    function animate3DHero() {
        requestAnimationFrame(animate3DHero);

        heroTime += 0.012;

        // ── Spin inner crystal & wire overlay ────────────────────────────────
        if (innerCrystal) {
            innerCrystal.rotation.x = heroTime * 0.35;
            innerCrystal.rotation.y = heroTime * 0.55;
            innerCrystal.rotation.z = heroTime * 0.2;
            if (innerCrystal.userData.wire) {
                innerCrystal.userData.wire.rotation.copy(innerCrystal.rotation);
            }
            // Pulse emissive intensity
            innerCrystal.material.emissiveIntensity = 0.45 + Math.sin(heroTime * 1.8) * 0.2;
        }

        // ── Counter-rotate outer shell for gyroscopic illusion ───────────────
        if (outerShell) {
            outerShell.rotation.x = -heroTime * 0.12;
            outerShell.rotation.y =  heroTime * 0.09;
            outerShell.rotation.z =  heroTime * 0.07;
        }

        // ── Spin each gyroscopic ring independently ───────────────────────────
        gyroRings.forEach((r, idx) => {
            r.group.rotation.z += r.speed;
            // Subtle secondary tilt oscillation
            r.group.rotation.x += Math.sin(heroTime * 0.4 + idx) * 0.0015;
        });

        // ── Animate orbiting energy orbs ─────────────────────────────────────
        quantumOrbs.forEach(orb => {
            orb.userData.angle += orb.userData.speed;
            orb.position.x = orb.userData.radius * Math.cos(orb.userData.angle);
            orb.position.y = orb.userData.radius * Math.sin(orb.userData.angle);
            // Glow pulse per orb
            orb.material.emissiveIntensity = 0.75 + Math.sin(heroTime * 2.5 + orb.userData.angle) * 0.35;
        });

        // ── Animate quantum dust cloud ────────────────────────────────────────
        if (dustCloud) {
            const dp = dustCloud.geometry.attributes.position.array;
            const vels = dustCloud.userData.vels;
            const cnt  = dustCloud.userData.count;
            for (let i = 0; i < cnt; i++) {
                const v = vels[i];
                v.theta += v.thetaSpeed;
                v.phi   += v.phiSpeed;
                v.r     += v.rSpeed;
                // Keep dust in a band between r=3.2 and r=7.2
                if (v.r < 3.2 || v.r > 7.2) { v.rSpeed *= -1; v.r += v.rSpeed * 2; }
                dp[i * 3]     = v.r * Math.sin(v.phi) * Math.cos(v.theta);
                dp[i * 3 + 1] = v.r * Math.sin(v.phi) * Math.sin(v.theta);
                dp[i * 3 + 2] = v.r * Math.cos(v.phi);
            }
            dustCloud.geometry.attributes.position.needsUpdate = true;
        }

        // ── Mouse Parallax & Slow Auto-Rotation ──────────────────────────────
        const autoRotY =  heroTime * 0.10;
        const targetRotY = autoRotY + heroMouseX * 0.55;
        const targetRotX =            heroMouseY * 0.35;

        heroGroup.rotation.y += (targetRotY - heroGroup.rotation.y) * 0.04;
        heroGroup.rotation.x += (targetRotX - heroGroup.rotation.x) * 0.04;

        // Scroll parallax
        heroGroup.position.y = -waveScrollCurrent * 0.007;

        heroRenderer.render(heroScene, heroCamera);
    }

    // ==========================================
    // Card 3D Parallax Tilt Effect
    // ==========================================
    function initCard3DTilt() {
        const cards = document.querySelectorAll('.project-card, .stat-card, .cert-card, .skills-card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left; 
                const y = e.clientY - rect.top;  
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                // Softer rotation (max 10 degrees) for premium feel
                const rotateY = ((x - centerX) / centerX) * 10;
                const rotateX = ((centerY - y) / centerY) * 10;
                
                card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.02)`;
                card.style.boxShadow = `0 15px 35px var(--primary-glow)`;
                card.style.borderColor = `var(--border-hover)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = `rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)`;
                card.style.boxShadow = ``;
                card.style.borderColor = ``;
            });
        });
    }

    // Initialize WebGL & 3D Interactive systems
    init3DBackground();
    init3DHero();
    initCard3DTilt();

    // ==========================================
    // 5. IntersectionObserver: Reveal Animations & Bars
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal-element');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it is the skills section, animate progress bars
                const progressBars = entry.target.querySelectorAll('.skill-progress');
                progressBars.forEach(bar => {
                    const targetWidth = bar.getAttribute('data-width');
                    bar.style.width = targetWidth;
                });
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    
    revealElements.forEach(el => revealObserver.observe(el));

    // ==========================================
    // 6. Navigation Active Section Tracker
    // ==========================================
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================
    // 7. Projects Category Filter Grid
    // ==========================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const category = btn.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                const cardCat = card.getAttribute('data-category');
                
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    if (category === 'all' || cardCat === category) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 200);
            });
        });
    });

    // ==========================================
    // 8. Project Modals Details Handler
    // ==========================================
    const projectModal = document.getElementById('project-modal');
    const modalDetails = document.getElementById('modal-details');
    const modalClose = document.querySelector('.modal-close');
    const viewDetailBtns = document.querySelectorAll('.view-details-btn');
    
    const projectsDb = {
        novamart: {
            cat: "Web Development",
            title: "NovaMart – Enterprise-Grade Full-Stack E-Commerce Marketplace",
            techs: ["Java EE", "Servlets", "JSP", "MVC Architecture", "MySQL DB", "BCrypt Hashing", "Apache Tomcat"],
            desc: `
                <p>NovaMart is a secure online marketplace built with Java EE using a classic Model-View-Controller (MVC) architecture, separating business operations from front-end layout displays to ensure high scalability and code reliability.</p>
                <ul>
                    <li><strong>Authentication & Security Layer:</strong> Designed a robust security handler employing salted BCrypt cryptographic hashing for customer password encryption, preventing plaintext exposures in the database. Managed secure user states across sessions via HTTPSession APIs, filtering requests to mitigate session hijacking and SQL injection vectors.</li>
                    <li><strong>Cart & Relational Database Integration:</strong> Programmed normalized MySQL database structures storing product logs, transaction details, and shopper data. Leveraged Java Database Connectivity (JDBC) connection pooling to process orders efficiently. Engineered shopping carts with persistent state tracking, allowing shoppers to add items dynamically and transition to checked-out transactions.</li>
                    <li><strong>Apache Tomcat Deployment:</strong> Styled and customized responsive HTML5, CSS3, and JavaScript layouts compiled and executed on an Apache Tomcat application engine, delivering professional visual branding across desktop and mobile browsers.</li>
                </ul>
            `
        },
        quickbite: {
            cat: "Web Development",
            title: "QuickBite – Modern Responsive Fast-Food Landing & Ordering Site",
            techs: ["HTML5", "CSS3", "Responsive Web Design", "Semantic Markup", "Flexbox/CSS Grid"],
            desc: `
                <p>QuickBite is a beautifully designed, highly interactive, and responsive frontend restaurant landing and ordering platform constructed entirely with semantic HTML5 and vanilla CSS3 styling systems.</p>
                <ul>
                    <li><strong>Responsive Layout Engine:</strong> Architected the user interface with an elegant mobile-first design system utilizing CSS Grid and Flexbox layouts. This guarantees pixel-perfect rendering across varying viewport screens, from smartphones to wide desktop monitors.</li>
                    <li><strong>Rich UI/UX & Micro-Animations:</strong> Built rich transitions, smooth hover states, CSS variables, and modern font pairings to optimize visual hierarchy. Leveraged custom keyframe animations to give a premium, fluid aesthetic to the food menu items and call-to-actions.</li>
                    <li><strong>Interactive Navigation & Structuring:</strong> Organized content structure adhering to standard web accessibility and SEO guidelines. Click the button below to check out the live site.</li>
                </ul>
                <div style="margin-top: 1.5rem; text-align: center;">
                    <a href="https://prajwaldev01.github.io/QuickBite/" target="_blank" class="btn btn-primary" style="display: inline-block; text-decoration: none; padding: 0.6rem 1.5rem; border-radius: 4px; box-shadow: 0 0 10px var(--primary-glow); font-weight: 600;">Visit Live Website</a>
                </div>
            `
        },
        falldetection: {
            cat: "IoT & Embedded Systems",
            title: "IoT-Based Person/Wheelchair Fall Detection & Safety Monitoring System",
            techs: ["ESP32 Node", "ADXL345 Sensor", "Blynk IoT Cloud", "Arduino IDE", "Wi-Fi Telemetry", "I2C Protocol"],
            desc: `
                <p>Designed and built an automated telemetry system to monitor falling incidents, targeting wheelchair safety. Built on top of ESP32 microcontrollers and ADXL345 digital accelerometers, the system reduces emergency response dispatch time by 60%.</p>
                <ul>
                    <li><strong>Threshold Fall Detection Algorithm:</strong> Programmed mathematical vector magnitude calculations ($a_{total} = \sqrt{a_x^2 + a_y^2 + a_z^2}$) inside the ESP32 using the Arduino IDE. Established dynamic upper and lower thresholds to differentiate active movement (standing/sitting) from sudden impacts (accidental falling).</li>
                    <li><strong>Triple Alerting Infrastructure:</strong> Engineered a redundant notification system combining an active piezo buzzer indicator, an I2C-driven Liquid Crystal Display (LCD) output for on-site warnings, and immediate push notifications sent to mobile application modules.</li>
                    <li><strong>Blynk IoT Telemetry:</strong> Configured Wi-Fi client protocols on the ESP32 to establish active sockets to Blynk IoT Cloud servers. Enabled remote configuration parameters and live accelerometer tracking charts. Designed the power distribution block for reliable battery utilization, achieving 24/7 runtimes with watchdogs resolving system locks within 2 seconds.</li>
                </ul>
                <div style="margin-top: 1.5rem; text-align: center;">
                    <a href="https://prajwaldev01.github.io/IoT-Based-Person-Wheelchair-Fall-Detection-System/" target="_blank" class="btn btn-primary" style="display: inline-block; text-decoration: none; padding: 0.6rem 1.5rem; border-radius: 4px; box-shadow: 0 0 10px var(--primary-glow); font-weight: 600;">Visit Live Project</a>
                </div>
            `
        },
        antenna: {
            cat: "RF & Electromagnetics",
            title: "Dual-Band Miniaturized Microstrip Patch Antenna Design for WLAN",
            techs: ["HFSS Simulation", "CST Microwave", "VNA Testing", "Impedance Matching", "IEEE 802.11 Standards"],
            desc: `
                <p>Designed, modeled, and tested three compact microstrip antenna geometries (T-shaped, U-shaped, and H-shaped) optimized to support dual-band WLAN connectivity at 2.4 GHz and 5.0 GHz. The antenna achieves a 15% size reduction over traditional rectangular patch designs.</p>
                <ul>
                    <li><strong>Miniaturization & Slot Geometries:</strong> Created slotted patch layouts using HFSS (High Frequency Structure Simulator) and CST Microwave Studio. The integration of slot configurations introduces secondary path resonances, allowing the antenna to transmit on multiple frequencies within a compact area.</li>
                    <li><strong>RF Parameter Optimization:</strong> Obtained a 20% gain improvement and high radiation efficiency by optimizing substrate parameters (FR4 dielectric constant $\epsilon_r = 4.4$ and thickness $h = 1.6\text{mm}$). Refined feedline impedance matching configurations to match standard $50\Omega$ inputs.</li>
                    <li><strong>Hardware Validation:</strong> Tested prototype antenna layouts using a Vector Network Analyzer (VNA) to measure return loss ($S_{11}$ parameters) and VSWR (Voltage Standing Wave Ratio), confirming alignment between simulation values and hardware performance under IEEE 802.11 standards.</li>
                </ul>
                <div style="margin-top: 1.5rem; text-align: center;">
                    <a href="https://prajwaldev01.github.io/Dual-Band-Microstrip-Antenna-Designs-T-U-H-Shaped-for-Wireless-Applications/" target="_blank" class="btn btn-primary" style="display: inline-block; text-decoration: none; padding: 0.6rem 1.5rem; border-radius: 4px; box-shadow: 0 0 10px var(--primary-glow); font-weight: 600;">Visit Live Project</a>
                </div>
            `
        }
    };
    
    viewDetailBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.project-card');
            const projectId = card.getAttribute('data-project-id');
            const project = projectsDb[projectId];
            
            if (project) {
                // Populate modal content
                let techBadges = project.techs.map(tech => `<span class="tag">${tech}</span>`).join('');
                modalDetails.innerHTML = `
                    <div class="modal-project-header">
                        <span class="modal-project-cat">${project.cat}</span>
                        <h3 class="modal-project-title">${project.title}</h3>
                    </div>
                    <div class="modal-project-body">
                        ${project.desc}
                        <div class="modal-project-tech">
                            ${techBadges}
                        </div>
                    </div>
                `;
                
                // Show modal
                projectModal.classList.add('open');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    function closeModal() {
        projectModal.classList.remove('open');
        document.body.style.overflow = 'auto';
    }
    
    modalClose.addEventListener('click', closeModal);
    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            closeModal();
        }
    });

    // ==========================================
    // 9. Contact Form — EmailJS Integration
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const successModal = document.getElementById('success-modal');
    const successCloseBtn = document.getElementById('close-success-btn');
    const submitBtn = contactForm ? contactForm.querySelector('button[type="submit"]') : null;

    // Inline error element (created dynamically)
    let formErrorEl = null;

    function showFormError(msg) {
        if (!formErrorEl) {
            formErrorEl = document.createElement('p');
            formErrorEl.style.cssText = `
                color: #f87171;
                font-size: 0.875rem;
                margin-top: 0.75rem;
                text-align: center;
                font-family: inherit;
            `;
            contactForm.appendChild(formErrorEl);
        }
        formErrorEl.textContent = msg;
        formErrorEl.style.display = 'block';
    }

    function hideFormError() {
        if (formErrorEl) formErrorEl.style.display = 'none';
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            hideFormError();

            const nameVal    = document.getElementById('form-name').value.trim();
            const emailVal   = document.getElementById('form-email').value.trim();
            const msgVal     = document.getElementById('form-message').value.trim();

            // ── Loading state ──────────────────────────────────────────────────
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending…';
            }

            // ── EmailJS send ───────────────────────────────────────────────────
            // Replace the three placeholder strings below with your real IDs
            // from https://dashboard.emailjs.com → Services / Templates / Account
            emailjs.send(
                'YOUR_SERVICE_ID',      // e.g. 'service_abc123'
                'YOUR_TEMPLATE_ID',     // e.g. 'template_xyz789'
                {
                    from_name:    nameVal,
                    from_email:   emailVal,
                    message:      msgVal,
                    to_name:      'Prajwal',
                }
            )
            .then(() => {
                // Success — show the custom modal
                successModal.classList.add('open');
                document.body.style.overflow = 'hidden';
                contactForm.reset();
            })
            .catch((err) => {
                console.error('EmailJS error:', err);
                showFormError('⚠️ Failed to send. Please email me directly at prajwalyeshyagol@gmail.com');
            })
            .finally(() => {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Send Message';
                }
            });
        });
    }

    if (successCloseBtn) {
        successCloseBtn.addEventListener('click', () => {
            successModal.classList.remove('open');
            document.body.style.overflow = 'auto';
        });
    }

    if (successModal) {
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('open');
                document.body.style.overflow = 'auto';
            }
        });
    }
});
