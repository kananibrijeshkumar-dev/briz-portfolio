document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Drawer
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            menuToggle.innerHTML = isOpen
                ? '<i class="ph ph-x"></i>'
                : '<i class="ph ph-list"></i>';
        });

        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.innerHTML = '<i class="ph ph-list"></i>';
            });
        });
    }

    // 2. Cursor Glow Effect
    const glow = document.getElementById('cursor-glow');
    if (glow) {
        document.addEventListener('mousemove', (e) => {
            if (window.innerWidth > 768 && glow.parentElement) {
                const rect = glow.parentElement.getBoundingClientRect();
                glow.style.left = (e.clientX - rect.left) + 'px';
                glow.style.top = (e.clientY - rect.top) + 'px';
            }
        });
    }

    // 3. Scroll Reveal Observer
    const revealElements = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

        revealElements.forEach((el) => revealObserver.observe(el));
    } else {
        revealElements.forEach((el) => el.classList.add('active'));
    }

    // 4. Smart Navbar Hide/Show on Scroll
    let lastScroll = 0;
    const nav = document.querySelector('.site-nav');
    if (nav) {
        window.addEventListener('scroll', () => {
            if (navLinks && navLinks.classList.contains('open')) return;
            const currentScroll = window.pageYOffset;
            if (currentScroll <= 0) {
                nav.style.transform = 'translateY(0)';
            } else if (currentScroll > lastScroll && currentScroll > 120) {
                nav.style.transform = 'translateY(-100%)';
            } else {
                nav.style.transform = 'translateY(0)';
            }
            lastScroll = currentScroll;
        }, { passive: true });
    }

    // 5. Project Category Filter (Projects Page)
    const filterPills = document.querySelectorAll('.filter-pill');
    const catalogCards = document.querySelectorAll('.catalog-card');
    if (filterPills.length && catalogCards.length) {
        filterPills.forEach((pill) => {
            pill.addEventListener('click', () => {
                filterPills.forEach((p) => p.classList.remove('active'));
                pill.classList.add('active');
                const filter = pill.getAttribute('data-filter');
                catalogCards.forEach((card) => {
                    const cats = (card.getAttribute('data-category') || '').split(' ');
                    if (filter === 'all' || cats.includes(filter)) {
                        card.classList.remove('hide');
                    } else {
                        card.classList.add('hide');
                    }
                });
            });
        });
    }

    // 6. FAQ Accordion
    document.querySelectorAll('.faq-question').forEach((btn) => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            if (item) {
                item.classList.toggle('open');
            }
        });
    });

    // 6b. Studio Showreel Sound, Replay & Fullscreen Controls
    const showreelVideo = document.getElementById('studio-showreel');
    const soundBtn = document.getElementById('showreel-sound-btn');
    const replayBtn = document.getElementById('showreel-replay-btn');
    const fullscreenBtn = document.getElementById('showreel-fullscreen-btn');
    const showreelStage = document.querySelector('.showreel-stage');

    const updateSoundUI = (isMuted) => {
        if (!soundBtn) return;
        if (isMuted) {
            soundBtn.classList.remove('unmuted');
            soundBtn.innerHTML = '<i class="ph ph-speaker-slash"></i> Tap for Sound';
        } else {
            soundBtn.classList.add('unmuted');
            soundBtn.innerHTML = '<i class="ph ph-speaker-high"></i> Sound On';
        }
    };

    const toggleShowreelSound = () => {
        if (!showreelVideo) return;
        if (showreelVideo.muted) {
            showreelVideo.muted = false;
            showreelVideo.currentTime = 0;
            showreelVideo.play().catch(() => {});
        } else {
            showreelVideo.muted = true;
        }
        updateSoundUI(showreelVideo.muted);
    };

    if (soundBtn && showreelVideo) {
        soundBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleShowreelSound();
        });
    }

    if (showreelStage && showreelVideo) {
        showreelStage.addEventListener('click', () => {
            toggleShowreelSound();
        });
    }

    if (replayBtn && showreelVideo) {
        replayBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showreelVideo.currentTime = 0;
            showreelVideo.play().catch(() => {});
        });
    }

    if (fullscreenBtn && showreelVideo) {
        fullscreenBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (showreelVideo.requestFullscreen) {
                showreelVideo.requestFullscreen();
            } else if (showreelVideo.webkitRequestFullscreen) {
                showreelVideo.webkitRequestFullscreen();
            }
        });
    }

    // 6c. Catalog Card Inline Video Sound Toggle (Work Page)
    document.querySelectorAll('[data-toggle-video]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const videoId = btn.getAttribute('data-toggle-video');
            const vid = document.getElementById(videoId);
            if (!vid) return;
            if (vid.muted) {
                vid.muted = false;
                vid.currentTime = 0;
                vid.play().catch(() => {});
                btn.innerHTML = 'Mute Audio <i class="ph ph-speaker-high"></i>';
            } else {
                vid.muted = true;
                btn.innerHTML = 'Play With Sound <i class="ph ph-speaker-slash"></i>';
            }
        });
    });

    // 6d. Real-Time 3D Holographic Animation Engine & 3D Card Perspective Tilt
    const init3DBoxScenes = () => {
        const canvases = document.querySelectorAll('.box-3d-canvas');
        if (!canvases.length) return;

        // Interactive 3D Card Tilt + Glare
        const tiltCards = document.querySelectorAll('.service-card, .pillar-card, .tech-category');
        tiltCards.forEach((card) => {
            if (!card.querySelector('.box-glare')) {
                const glare = document.createElement('div');
                glare.className = 'box-glare';
                card.appendChild(glare);
            }
            card.addEventListener('mousemove', (e) => {
                if (window.innerWidth < 900) return;
                const rect = card.getBoundingClientRect();
                const px = (e.clientX - rect.left) / rect.width;
                const py = (e.clientY - rect.top) / rect.height;
                const rotY = (px - 0.5) * 10;
                const rotX = (0.5 - py) * 8;
                card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
                card.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
                card.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
                card._mouseX = (px - 0.5) * 2;
                card._mouseY = (py - 0.5) * 2;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
                card._mouseX = 0;
                card._mouseY = 0;
            });
        });

        // 3D Math Helpers
        const rotate3D = (x, y, z, ax, ay, az) => {
            // Rotate Y
            let cosY = Math.cos(ay), sinY = Math.sin(ay);
            let x1 = x * cosY + z * sinY;
            let z1 = -x * sinY + z * cosY;
            // Rotate X
            let cosX = Math.cos(ax), sinX = Math.sin(ax);
            let y2 = y * cosX - z1 * sinX;
            let z2 = y * sinX + z1 * cosX;
            // Rotate Z
            if (az) {
                let cosZ = Math.cos(az), sinZ = Math.sin(az);
                let x3 = x1 * cosZ - y2 * sinZ;
                let y3 = x1 * sinZ + y2 * cosZ;
                return [x3, y3, z2];
            }
            return [x1, y2, z2];
        };

        const project = (x, y, z, w, h, fov = 260) => {
            const scale = fov / (fov + z + 150);
            return [w * 0.5 + x * scale, h * 0.52 + y * scale, scale, z];
        };

        // Precompute reusable 3D geometries
        const sphereNodes = [];
        for (let lat = -60; lat <= 60; lat += 30) {
            const rLat = (lat * Math.PI) / 180;
            for (let lon = 0; lon < 360; lon += 30) {
                const rLon = (lon * Math.PI) / 180;
                sphereNodes.push([
                    Math.cos(rLat) * Math.cos(rLon),
                    Math.sin(rLat),
                    Math.cos(rLat) * Math.sin(rLon)
                ]);
            }
        }

        const neuralNodes = [];
        for (let i = 0; i < 42; i++) {
            const t = (i / 42) * Math.PI * 2;
            const p = Math.sin(t * 3) * 0.45;
            const r = 46 + Math.cos(t * 2) * 16;
            neuralNodes.push([
                Math.cos(t) * r,
                p * 75 + Math.sin(i * 1.7) * 14,
                Math.sin(t) * r
            ]);
        }

        const scenes = [];

        canvases.forEach((canvas) => {
            const ctx = canvas.getContext('2d');
            const type = canvas.getAttribute('data-scene') || 'web';
            const parentCard = canvas.closest('.service-card, .pillar-card, .tech-category');
            const state = {
                canvas,
                ctx,
                type,
                parentCard,
                visible: false,
                w: 0,
                h: 0,
                dpr: Math.min(window.devicePixelRatio || 1, 2)
            };

            const resize = () => {
                const rect = canvas.parentElement.getBoundingClientRect();
                if (!rect.width || !rect.height) return;
                state.w = rect.width;
                state.h = rect.height;
                canvas.width = Math.floor(rect.width * state.dpr);
                canvas.height = Math.floor(rect.height * state.dpr);
                ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
            };
            resize();
            state.resize = resize;
            scenes.push(state);
        });

        window.addEventListener('resize', () => scenes.forEach((s) => s.resize()));

        if ('IntersectionObserver' in window) {
            const obs = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    const found = scenes.find((s) => s.canvas === entry.target);
                    if (found) {
                        found.visible = entry.isIntersecting;
                        if (entry.isIntersecting && !found.w) found.resize();
                    }
                });
            }, { threshold: 0.05 });
            scenes.forEach((s) => obs.observe(s.canvas));
        } else {
            scenes.forEach((s) => { s.visible = true; });
        }

        // Draw perspective 3D floor grid on all boxes for true 3D spatial depth
        const draw3DFloor = (ctx, w, h, t, accent = '0, 216, 255') => {
            ctx.save();
            ctx.strokeStyle = `rgba(${accent}, 0.11)`;
            ctx.lineWidth = 1;
            const horizon = h * 0.64;
            for (let i = -5; i <= 5; i++) {
                ctx.beginPath();
                ctx.moveTo(w * 0.5 + i * 18, horizon);
                ctx.lineTo(w * 0.5 + i * 95, h + 10);
                ctx.stroke();
            }
            const scroll = (t * 0.6) % 1;
            for (let j = 0; j < 5; j++) {
                const p = (j + scroll) / 5;
                const y = horizon + Math.pow(p, 1.7) * (h - horizon);
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(w, y);
                ctx.stroke();
            }
            ctx.restore();
        };

        const renderScene = (s, time) => {
            const { ctx, w, h, type, parentCard } = s;
            if (!w || !h) return;
            const t = time * 0.001;
            const mx = parentCard && parentCard._mouseX ? parentCard._mouseX * 0.45 : 0;
            const my = parentCard && parentCard._mouseY ? parentCard._mouseY * 0.35 : 0;

            ctx.clearRect(0, 0, w, h);
            const accent = type === 'whatsapp' ? '37, 211, 102' : '0, 216, 255';
            draw3DFloor(ctx, w, h, t, accent);

            if (type === 'web') {
                // 3D Geodesic Wireframe Globe + Orbiting Holographic UI Browser Planes
                const ay = t * 0.75 + mx;
                const ax = 0.28 + my;
                const pts = sphereNodes.map(([nx, ny, nz]) => {
                    const [rx, ry, rz] = rotate3D(nx * 46, ny * 46, nz * 46, ax, ay, 0);
                    return project(rx, ry - 6, rz, w, h);
                });

                // Connect neighboring latitude/longitude nodes
                ctx.lineWidth = 1;
                for (let i = 0; i < pts.length; i++) {
                    const nextLon = (i % 12 === 11) ? i - 11 : i + 1;
                    const p1 = pts[i], p2 = pts[nextLon];
                    const alpha = Math.max(0.08, 0.42 - p1[3] / 170);
                    ctx.strokeStyle = `rgba(0, 216, 255, ${alpha.toFixed(2)})`;
                    ctx.beginPath();
                    ctx.moveTo(p1[0], p1[1]);
                    ctx.lineTo(p2[0], p2[1]);
                    ctx.stroke();

                    if (i + 12 < pts.length) {
                        const p3 = pts[i + 12];
                        ctx.beginPath();
                        ctx.moveTo(p1[0], p1[1]);
                        ctx.lineTo(p3[0], p3[1]);
                        ctx.stroke();
                    }
                }

                // 2 Orbiting 3D Holographic Browser Windows
                for (let b = 0; b < 2; b++) {
                    const ang = t * 0.9 + b * Math.PI;
                    const bx = Math.cos(ang) * 76;
                    const bz = Math.sin(ang) * 62;
                    const by = Math.sin(t * 1.5 + b) * 10 - 6;
                    const corners = [
                        [-24, -15, 0], [24, -15, 0], [24, 15, 0], [-24, 15, 0]
                    ].map(([cx, cy, cz]) => {
                        const [rx, ry, rz] = rotate3D(cx, cy, cz, 0.15, -ang * 0.35, 0);
                        return project(bx + rx, by + ry, bz + rz, w, h);
                    });

                    ctx.fillStyle = bz < 0 ? 'rgba(0, 216, 255, 0.16)' : 'rgba(6, 16, 28, 0.72)';
                    ctx.strokeStyle = 'rgba(0, 216, 255, 0.85)';
                    ctx.lineWidth = 1.3;
                    ctx.beginPath();
                    corners.forEach((c, idx) => (idx === 0 ? ctx.moveTo(c[0], c[1]) : ctx.lineTo(c[0], c[1])));
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                }
            } else if (type === 'ecommerce') {
                // 3D Breathing Isometric SaaS / Payment Hyper-Cube Matrix
                const ay = t * 0.7 + mx + 0.6;
                const ax = 0.48 + my;
                const pulse = 1 + Math.sin(t * 2.4) * 0.16;
                const cubes = [];
                for (let ix = -1; ix <= 1; ix += 2) {
                    for (let iy = -1; iy <= 1; iy += 2) {
                        for (let iz = -1; iz <= 1; iz += 2) {
                            const spread = 22 * pulse;
                            const [cx, cy, cz] = rotate3D(ix * spread, iy * spread, iz * spread, ax, ay, t * 0.25);
                            cubes.push({ cx, cy, cz, ix, iy, iz });
                        }
                    }
                }
                cubes.sort((a, b) => b.cz - a.cz);

                const drawWireCube = (ox, oy, oz, size) => {
                    const verts = [
                        [-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],
                        [-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]
                    ].map(([vx, vy, vz]) => {
                        const [rx, ry, rz] = rotate3D(vx * size, vy * size, vz * size, ax, ay, t * 0.25);
                        return project(ox + rx, oy + ry - 6, oz + rz, w, h);
                    });
                    const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
                    ctx.strokeStyle = oz < 0 ? 'rgba(0, 216, 255, 0.88)' : 'rgba(0, 216, 255, 0.35)';
                    ctx.fillStyle = 'rgba(0, 216, 255, 0.08)';
                    ctx.lineWidth = 1.2;
                    edges.forEach(([a, b]) => {
                        ctx.beginPath();
                        ctx.moveTo(verts[a][0], verts[a][1]);
                        ctx.lineTo(verts[b][0], verts[b][1]);
                        ctx.stroke();
                    });
                };

                cubes.forEach((c) => drawWireCube(c.cx, c.cy, c.cz, 12));
            } else if (type === 'whatsapp') {
                // 3D WhatsApp Emerald + Cyan Orbital Signal Rings & Message Packets
                const ay = t * 0.8 + mx;
                const ax = 0.45 + my;

                // 3 Tilted 3D Orbital Signal Rings
                for (let ring = 0; ring < 3; ring++) {
                    ctx.beginPath();
                    for (let deg = 0; deg <= 360; deg += 10) {
                        const rad = (deg * Math.PI) / 180;
                        const r = 56 + ring * 10;
                        const [rx, ry, rz] = rotate3D(
                            Math.cos(rad) * r,
                            Math.sin(rad) * r * 0.35,
                            Math.sin(rad) * r,
                            ax + ring * 0.55,
                            ay + ring * 0.4,
                            ring * 0.5
                        );
                        const [px, py] = project(rx, ry - 6, rz, w, h);
                        if (deg === 0) ctx.moveTo(px, py);
                        else ctx.lineTo(px, py);
                    }
                    ctx.strokeStyle = ring % 2 === 0 ? 'rgba(37, 211, 102, 0.65)' : 'rgba(0, 216, 255, 0.6)';
                    ctx.lineWidth = 1.4;
                    ctx.stroke();

                    // Orbiting glowing message packet along each ring
                    const pAng = t * (1.8 + ring * 0.4) + ring * 2;
                    const r = 56 + ring * 10;
                    const [mx3, my3, mz3] = rotate3D(
                        Math.cos(pAng) * r,
                        Math.sin(pAng) * r * 0.35,
                        Math.sin(pAng) * r,
                        ax + ring * 0.55,
                        ay + ring * 0.4,
                        ring * 0.5
                    );
                    const [qx, qy, sc] = project(mx3, my3 - 6, mz3, w, h);
                    ctx.beginPath();
                    ctx.arc(qx, qy, 4.5 * sc, 0, Math.PI * 2);
                    ctx.fillStyle = ring % 2 === 0 ? '#25D366' : '#00D8FF';
                    ctx.shadowColor = ctx.fillStyle;
                    ctx.shadowBlur = 14;
                    ctx.fill();
                    ctx.shadowBlur = 0;
                }

                // Glowing Central 3D Core
                const [cx, cy] = project(0, -6, 0, w, h);
                const pulseR = 16 + Math.sin(t * 3.2) * 2.5;
                const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, pulseR * 2);
                grad.addColorStop(0, 'rgba(37, 211, 102, 0.95)');
                grad.addColorStop(0.5, 'rgba(0, 216, 255, 0.45)');
                grad.addColorStop(1, 'rgba(0, 216, 255, 0)');
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(cx, cy, pulseR * 2, 0, Math.PI * 2);
                ctx.fill();
            } else if (type === 'ai') {
                // 3D Volumetric Neural Brain Constellation & Synaptic Pulses
                const ay = t * 0.65 + mx;
                const ax = 0.25 + Math.sin(t * 0.6) * 0.15 + my;
                const projected = neuralNodes.map(([nx, ny, nz]) => {
                    const [rx, ry, rz] = rotate3D(nx, ny * 0.65, nz, ax, ay, 0);
                    return project(rx, ry - 6, rz, w, h);
                });

                // Synaptic 3D Connections
                for (let i = 0; i < projected.length; i++) {
                    for (let j = i + 1; j < projected.length; j++) {
                        const dx = projected[i][0] - projected[j][0];
                        const dy = projected[i][1] - projected[j][1];
                        const dist = Math.hypot(dx, dy);
                        if (dist < 46) {
                            const alpha = (1 - dist / 46) * 0.45;
                            ctx.strokeStyle = `rgba(0, 216, 255, ${alpha.toFixed(2)})`;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(projected[i][0], projected[i][1]);
                            ctx.lineTo(projected[j][0], projected[j][1]);
                            ctx.stroke();
                        }
                    }
                }

                // Glowing 3D Neurons + Traveling Impulse Highlights
                const activeIdx = Math.floor((t * 10) % projected.length);
                projected.forEach((p, idx) => {
                    const isFiring = idx === activeIdx || idx === (activeIdx + 14) % projected.length;
                    ctx.beginPath();
                    ctx.arc(p[0], p[1], (isFiring ? 4.8 : 2.5) * p[2], 0, Math.PI * 2);
                    ctx.fillStyle = isFiring ? '#ffffff' : '#00D8FF';
                    if (isFiring) {
                        ctx.shadowColor = '#00D8FF';
                        ctx.shadowBlur = 14;
                    }
                    ctx.fill();
                    ctx.shadowBlur = 0;
                });
            } else if (type === 'video') {
                // 3D Gyroscopic Cinema Lens Rings + Audio-Reactive 3D Waveform Cylinder
                const ay = t * 0.6 + mx;
                const ax = 0.35 + my;

                for (let g = 0; g < 3; g++) {
                    const r = 38 + g * 15;
                    ctx.beginPath();
                    for (let a = 0; a <= 360; a += 8) {
                        const rad = (a * Math.PI) / 180;
                        const [rx, ry, rz] = rotate3D(
                            Math.cos(rad) * r,
                            Math.sin(rad) * r,
                            0,
                            ax + t * (0.5 + g * 0.22),
                            ay + g * 0.8,
                            t * 0.3
                        );
                        const [px, py] = project(rx, ry - 6, rz, w, h);
                        if (a === 0) ctx.moveTo(px, py);
                        else ctx.lineTo(px, py);
                    }
                    ctx.strokeStyle = g === 1 ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 216, 255, 0.75)';
                    ctx.lineWidth = g === 0 ? 2 : 1.3;
                    ctx.stroke();
                }

                // Central 3D Timeline Equalizer Bars
                for (let b = -6; b <= 6; b++) {
                    const barH = 8 + Math.abs(Math.sin(t * 4 + b * 0.65)) * 22;
                    const [pTopX, pTopY] = project(b * 7, -6 - barH, 0, w, h);
                    const [pBotX, pBotY] = project(b * 7, -6 + barH, 0, w, h);
                    ctx.strokeStyle = Math.abs(b) < 3 ? '#00D8FF' : 'rgba(0, 216, 255, 0.45)';
                    ctx.lineWidth = 2.4;
                    ctx.beginPath();
                    ctx.moveTo(pTopX, pTopY);
                    ctx.lineTo(pBotX, pBotY);
                    ctx.stroke();
                }
            } else if (type === 'ugc') {
                // 3D Floating Smartphone Slab + Holographic Pop-Out Play Prism + Rising Particles
                const ay = Math.sin(t * 1.1) * 0.55 + mx;
                const ax = -0.18 + Math.cos(t * 0.9) * 0.14 + my;

                // 3D Phone Chassis (front & back depth extrusion)
                const phoneVerts = [
                    [-26, -46, -4], [26, -46, -4], [26, 46, -4], [-26, 46, -4],
                    [-26, -46, 4],  [26, -46, 4],  [26, 46, 4],  [-26, 46, 4]
                ].map(([vx, vy, vz]) => {
                    const [rx, ry, rz] = rotate3D(vx, vy, vz, ax, ay, 0);
                    return project(rx, ry - 4, rz, w, h);
                });

                // Back & thickness edges
                ctx.strokeStyle = 'rgba(0, 216, 255, 0.35)';
                ctx.lineWidth = 1.2;
                [[0,4],[1,5],[2,6],[3,7],[4,5],[5,6],[6,7],[7,4]].forEach(([a, b]) => {
                    ctx.beginPath();
                    ctx.moveTo(phoneVerts[a][0], phoneVerts[a][1]);
                    ctx.lineTo(phoneVerts[b][0], phoneVerts[b][1]);
                    ctx.stroke();
                });

                // Glowing Front Glass Screen
                ctx.fillStyle = 'rgba(0, 216, 255, 0.11)';
                ctx.strokeStyle = '#00D8FF';
                ctx.lineWidth = 1.8;
                ctx.beginPath();
                [0, 1, 2, 3].forEach((i, idx) => (idx === 0 ? ctx.moveTo(phoneVerts[i][0], phoneVerts[i][1]) : ctx.lineTo(phoneVerts[i][0], phoneVerts[i][1])));
                ctx.closePath();
                ctx.fill();
                ctx.stroke();

                // 3D Pop-Out Play Triangle Floating in Front of Screen (Z = -24)
                const playZ = -22 - Math.sin(t * 2.5) * 6;
                const playPts = [[-8, -11, playZ], [-8, 11, playZ], [13, 0, playZ]].map(([vx, vy, vz]) => {
                    const [rx, ry, rz] = rotate3D(vx, vy, vz, ax, ay, 0);
                    return project(rx, ry - 4, rz, w, h);
                });
                ctx.fillStyle = 'rgba(0, 216, 255, 0.88)';
                ctx.shadowColor = '#00D8FF';
                ctx.shadowBlur = 16;
                ctx.beginPath();
                playPts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
                ctx.closePath();
                ctx.fill();
                ctx.shadowBlur = 0;

                // Orbiting Engagement Sparks
                for (let k = 0; k < 6; k++) {
                    const ka = t * 1.4 + (k * Math.PI) / 3;
                    const [sx, sy, sz] = rotate3D(Math.cos(ka) * 58, Math.sin(ka * 2) * 24, Math.sin(ka) * 40, ax, ay, 0);
                    const [px, py, sc] = project(sx, sy - 4, sz, w, h);
                    ctx.beginPath();
                    ctx.arc(px, py, 2.8 * sc, 0, Math.PI * 2);
                    ctx.fillStyle = k % 2 === 0 ? '#ffffff' : '#00D8FF';
                    ctx.fill();
                }
            } else {
                // 'crystal' — 3D Rotating Crystalline Octahedron + Dual Halo Rings (About & Tech Boxes)
                const ay = t * 0.85 + mx;
                const ax = 0.35 + my;
                const oct = [
                    [0, -44, 0], [0, 44, 0],
                    [-34, 0, -34], [34, 0, -34], [34, 0, 34], [-34, 0, 34]
                ].map(([vx, vy, vz]) => {
                    const [rx, ry, rz] = rotate3D(vx, vy, vz, ax, ay, Math.sin(t) * 0.2);
                    return project(rx, ry - 6, rz, w, h);
                });
                const edges = [[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[3,4],[4,5],[5,2]];
                ctx.strokeStyle = 'rgba(0, 216, 255, 0.82)';
                ctx.lineWidth = 1.4;
                edges.forEach(([a, b]) => {
                    ctx.beginPath();
                    ctx.moveTo(oct[a][0], oct[a][1]);
                    ctx.lineTo(oct[b][0], oct[b][1]);
                    ctx.stroke();
                });

                // Orbiting Equatorial Halo
                ctx.beginPath();
                for (let d = 0; d <= 360; d += 12) {
                    const rad = (d * Math.PI) / 180;
                    const [rx, ry, rz] = rotate3D(Math.cos(rad) * 62, 0, Math.sin(rad) * 62, ax + 0.3, -ay, 0.3);
                    const [px, py] = project(rx, ry - 6, rz, w, h);
                    if (d === 0) ctx.moveTo(px, py);
                    else ctx.lineTo(px, py);
                }
                ctx.strokeStyle = 'rgba(0, 216, 255, 0.35)';
                ctx.lineWidth = 1.1;
                ctx.stroke();
            }
        };

        const tick = (time) => {
            if (!document.hidden) {
                scenes.forEach((s) => {
                    if (s.visible) renderScene(s, time);
                });
            }
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };

    init3DBoxScenes();

    // 6e. Full-Bleed 3D Background Motion Engine (Same Design as Static Renders, Live 3D Movement)
    const init3DBackgrounds = () => {
        const bgCanvases = document.querySelectorAll('.bg-3d-canvas');
        if (!bgCanvases.length) return;

        let globalMouseX = 0;
        let globalMouseY = 0;
        document.addEventListener('mousemove', (e) => {
            if (window.innerWidth < 768) return;
            globalMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            globalMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        }, { passive: true });

        const rot3 = (x, y, z, ax, ay, az = 0) => {
            const cy = Math.cos(ay), sy = Math.sin(ay);
            const x1 = x * cy + z * sy;
            const z1 = -x * sy + z * cy;
            const cx = Math.cos(ax), sx = Math.sin(ax);
            const y2 = y * cx - z1 * sx;
            const z2 = y * sx + z1 * cx;
            if (!az) return [x1, y2, z2];
            const cz = Math.cos(az), sz = Math.sin(az);
            return [x1 * cz - y2 * sz, x1 * sz + y2 * cz, z2];
        };

        const proj3 = (x, y, z, w, h, fov = 560) => {
            const s = fov / Math.max(80, fov + z + 320);
            return [w * 0.54 + x * s, h * 0.5 + y * s, s, z];
        };

        // Prebuild 3D Isometric Cube Cluster (matches services_bg.jpg metallic + glowing cyan core cubes)
        const isoCubes = [];
        for (let gx = -3; gx <= 3; gx++) {
            for (let gy = -2; gy <= 2; gy++) {
                for (let gz = -2; gz <= 2; gz++) {
                    const dist = Math.hypot(gx, gy * 1.2, gz);
                    if (dist > 3.3) continue;
                    // Deterministic pseudo-random filter for organic cluster density
                    const hash = Math.abs(Math.sin(gx * 12.9898 + gy * 78.233 + gz * 37.719) * 43758.5453) % 1;
                    if (hash > 0.58 && dist > 1.3) continue;
                    isoCubes.push({
                        bx: gx * 64 + (hash - 0.5) * 16,
                        by: gy * 58 + (hash - 0.5) * 14,
                        bz: gz * 64,
                        size: 13 + (hash * 13),
                        phase: hash * Math.PI * 2,
                        speed: 0.9 + hash * 1.1,
                        isCore: hash > 0.72 || dist < 1.25
                    });
                }
            }
        }

        // Prebuild Diagonal Data Laser Streams & Bokeh Particles
        const laserBeams = Array.from({ length: 14 }, (_, i) => ({
            laneY: (i - 6.5) * 34,
            laneZ: ((i * 73) % 220) - 110,
            speed: 140 + (i % 5) * 48,
            offset: i * 190,
            len: 95 + (i % 3) * 55
        }));

        const bokehDots = Array.from({ length: 55 }, (_, i) => ({
            x: (((i * 97) % 100) / 100 - 0.5) * 900,
            y: (((i * 53) % 100) / 100 - 0.5) * 460,
            z: (((i * 31) % 100) / 100 - 0.5) * 420,
            r: 1.2 + (i % 4) * 0.85,
            phase: i * 0.7
        }));

        // Helper: Draw a 3D Solid-Shaded Metallic / Glowing Cyan Cube
        const drawShadedCube = (ctx, cx, cy, cz, size, ax, ay, w, h, isCore, pulse) => {
            const s = size;
            const rawVerts = [
                [-s, -s, -s], [s, -s, -s], [s, s, -s], [-s, s, -s],
                [-s, -s, s],  [s, -s, s],  [s, s, s],  [-s, s, s]
            ];
            const tVerts = rawVerts.map(([vx, vy, vz]) => {
                const [rx, ry, rz] = rot3(vx, vy, vz, ax, ay, 0);
                return proj3(cx + rx, cy + ry, cz + rz, w, h);
            });

            // 6 faces with outward normals for backface culling & 3D shading
            const faces = [
                { idx: [0, 1, 2, 3], shade: isCore ? `rgba(0, 195, 255, ${(0.24 + pulse * 0.14).toFixed(2)})` : 'rgba(24, 34, 48, 0.88)' }, // front
                { idx: [5, 4, 7, 6], shade: 'rgba(12, 18, 28, 0.86)' }, // back
                { idx: [4, 5, 1, 0], shade: isCore ? `rgba(80, 232, 255, ${(0.34 + pulse * 0.16).toFixed(2)})` : 'rgba(46, 62, 82, 0.92)' }, // top (brightest)
                { idx: [3, 2, 6, 7], shade: 'rgba(8, 12, 19, 0.88)' }, // bottom
                { idx: [4, 0, 3, 7], shade: isCore ? 'rgba(0, 155, 215, 0.28)' : 'rgba(18, 26, 38, 0.9)' }, // left
                { idx: [1, 5, 6, 2], shade: isCore ? 'rgba(0, 175, 235, 0.3)' : 'rgba(30, 42, 58, 0.9)' }  // right
            ];

            faces.forEach((f) => {
                const p0 = tVerts[f.idx[0]], p1 = tVerts[f.idx[1]], p2 = tVerts[f.idx[2]], p3 = tVerts[f.idx[3]];
                // 2D cross product for backface culling
                const cross = (p1[0] - p0[0]) * (p2[1] - p0[1]) - (p1[1] - p0[1]) * (p2[0] - p0[0]);
                if (cross >= 0) return;

                ctx.beginPath();
                ctx.moveTo(p0[0], p0[1]);
                ctx.lineTo(p1[0], p1[1]);
                ctx.lineTo(p2[0], p2[1]);
                ctx.lineTo(p3[0], p3[1]);
                ctx.closePath();
                ctx.fillStyle = f.shade;
                ctx.fill();
                ctx.strokeStyle = isCore
                    ? `rgba(0, 225, 255, ${(0.55 + pulse * 0.3).toFixed(2)})`
                    : 'rgba(130, 185, 225, 0.28)';
                ctx.lineWidth = isCore ? 1.15 : 0.75;
                ctx.stroke();
            });
        };

        const instances = [];
        bgCanvases.forEach((canvas) => {
            const ctx = canvas.getContext('2d');
            const mode = canvas.getAttribute('data-bg-scene') || 'cubes';
            const inst = {
                canvas,
                ctx,
                mode,
                visible: false,
                w: 0,
                h: 0,
                dpr: Math.min(window.devicePixelRatio || 1, 1.75)
            };
            const resize = () => {
                const parent = canvas.parentElement;
                if (!parent) return;
                const rect = parent.getBoundingClientRect();
                if (!rect.width || !rect.height) return;
                inst.w = rect.width;
                inst.h = rect.height;
                canvas.width = Math.floor(rect.width * inst.dpr);
                canvas.height = Math.floor(rect.height * inst.dpr);
                ctx.setTransform(inst.dpr, 0, 0, inst.dpr, 0, 0);
            };
            resize();
            inst.resize = resize;
            instances.push(inst);
        });

        window.addEventListener('resize', () => instances.forEach((i) => i.resize()));

        if ('IntersectionObserver' in window) {
            const bgObs = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    const match = instances.find((i) => i.canvas === entry.target);
                    if (match) {
                        match.visible = entry.isIntersecting;
                        if (entry.isIntersecting && !match.w) match.resize();
                    }
                });
            }, { threshold: 0.02 });
            instances.forEach((i) => bgObs.observe(i.canvas));
        } else {
            instances.forEach((i) => { i.visible = true; });
        }

        const renderBg = (inst, time) => {
            const { ctx, w, h, mode } = inst;
            if (!w || !h) return;
            const t = time * 0.001;
            ctx.clearRect(0, 0, w, h);

            const mx = globalMouseX * 0.16;
            const my = globalMouseY * 0.12;

            if (mode === 'cubes' || mode === 'shards' || mode === 'pipeline') {
                // Isometric camera angle matching services_bg.jpg with smooth continuous 3D orbit + mouse parallax
                const ay = -0.62 + Math.sin(t * 0.28) * 0.22 + mx;
                const ax = 0.46 + Math.cos(t * 0.22) * 0.08 + my;

                // 1. Diagonal Cyan Circuit Grid & Shooting Laser Data Beams
                laserBeams.forEach((b) => {
                    const travel = ((t * b.speed + b.offset) % 1100) - 550;
                    const [x1, y1, z1] = rot3(travel - b.len, b.laneY, b.laneZ, ax, ay);
                    const [x2, y2, z2] = rot3(travel, b.laneY, b.laneZ, ax, ay);
                    const p1 = proj3(x1, y1, z1, w, h);
                    const p2 = proj3(x2, y2, z2, w, h);

                    const grad = ctx.createLinearGradient(p1[0], p1[1], p2[0], p2[1]);
                    grad.addColorStop(0, 'rgba(0, 216, 255, 0)');
                    grad.addColorStop(0.7, 'rgba(0, 216, 255, 0.38)');
                    grad.addColorStop(1, 'rgba(185, 248, 255, 0.92)');
                    ctx.strokeStyle = grad;
                    ctx.lineWidth = 1.8 * p2[2];
                    ctx.beginPath();
                    ctx.moveTo(p1[0], p1[1]);
                    ctx.lineTo(p2[0], p2[1]);
                    ctx.stroke();

                    // Glowing laser head spark
                    ctx.beginPath();
                    ctx.arc(p2[0], p2[1], 2.6 * p2[2], 0, Math.PI * 2);
                    ctx.fillStyle = '#d8fbff';
                    ctx.fill();
                });

                // 2. Depth-Sorted Levitating 3D Shaded Metallic & Cyan-Core Isometric Cubes
                const transformed = isoCubes.map((c) => {
                    const bobY = Math.sin(t * c.speed + c.phase) * 14;
                    const driftX = mode === 'pipeline' ? Math.cos(t * 0.7 + c.phase) * 12 : 0;
                    const [, , rz] = rot3(c.bx + driftX, c.by + bobY, c.bz, ax, ay);
                    return { c, cx: c.bx + driftX, cy: c.by + bobY, cz: c.bz, depth: rz };
                });
                transformed.sort((a, b) => b.depth - a.depth);

                // Subtle 3D network links between nearby core cubes
                ctx.lineWidth = 0.8;
                for (let i = 0; i < transformed.length; i += 2) {
                    const a = transformed[i];
                    const b = transformed[(i + 3) % transformed.length];
                    const [ax1, ay1, az1] = rot3(a.cx, a.cy, a.cz, ax, ay);
                    const [bx1, by1, bz1] = rot3(b.cx, b.cy, b.cz, ax, ay);
                    const pa = proj3(ax1, ay1, az1, w, h);
                    const pb = proj3(bx1, by1, bz1, w, h);
                    if (Math.hypot(pa[0] - pb[0], pa[1] - pb[1]) < 150) {
                        ctx.strokeStyle = 'rgba(0, 216, 255, 0.14)';
                        ctx.beginPath();
                        ctx.moveTo(pa[0], pa[1]);
                        ctx.lineTo(pb[0], pb[1]);
                        ctx.stroke();
                    }
                }

                transformed.forEach(({ c, cx, cy, cz }) => {
                    const pulse = 0.5 + 0.5 * Math.sin(t * 2.2 + c.phase);
                    drawShadedCube(ctx, cx, cy, cz, c.size, ax, ay, w, h, c.isCore, pulse);
                });

                // 3. Floating Bokeh Cyan & White Particles
                bokehDots.forEach((d) => {
                    const py = d.y + Math.sin(t * 0.9 + d.phase) * 16;
                    const [rx, ry, rz] = rot3(d.x, py, d.z, ax, ay);
                    const [sx, sy, sc] = proj3(rx, ry, rz, w, h);
                    ctx.beginPath();
                    ctx.arc(sx, sy, d.r * sc * 1.3, 0, Math.PI * 2);
                    ctx.fillStyle = d.phase % 2 > 1 ? 'rgba(0, 216, 255, 0.55)' : 'rgba(220, 245, 255, 0.4)';
                    ctx.fill();
                });
            } else if (mode === 'globe') {
                // 3D Cyber Earth Globe + Flowing Cyan/Violet Fiber-Optic Wave Streams (matches contact_globe_bg.jpg)
                const ay = t * 0.35 + mx;
                const ax = 0.22 + my;
                const radius = Math.min(w, h) * 0.3;

                // Flowing Horizontal 3D Sine-Wave Fiber Ribbons
                for (let s = 0; s < 14; s++) {
                    ctx.beginPath();
                    const yOff = (s - 6.5) * 14;
                    for (let x = -w * 0.55; x <= w * 0.55; x += 22) {
                        const waveY = yOff + Math.sin(x * 0.008 + t * 1.6 + s * 0.45) * 42;
                        const waveZ = Math.cos(x * 0.007 + t * 1.2 + s) * 90;
                        const [px, py] = proj3(x, waveY, waveZ, w, h);
                        if (x === -w * 0.55) ctx.moveTo(px, py);
                        else ctx.lineTo(px, py);
                    }
                    ctx.strokeStyle = s % 3 === 0
                        ? 'rgba(139, 92, 246, 0.34)'
                        : 'rgba(0, 216, 255, 0.32)';
                    ctx.lineWidth = 1.3;
                    ctx.stroke();
                }

                // Rotating 3D Cyber Globe Lat/Lon Mesh
                for (let lat = -75; lat <= 75; lat += 25) {
                    const rLat = (lat * Math.PI) / 180;
                    ctx.beginPath();
                    for (let lon = 0; lon <= 360; lon += 12) {
                        const rLon = (lon * Math.PI) / 180;
                        const gx = Math.cos(rLat) * Math.cos(rLon) * radius;
                        const gy = Math.sin(rLat) * radius;
                        const gz = Math.cos(rLat) * Math.sin(rLon) * radius;
                        const [rx, ry, rz] = rot3(gx, gy, gz, ax, ay);
                        const [px, py] = proj3(rx, ry, rz, w, h);
                        if (lon === 0) ctx.moveTo(px, py);
                        else ctx.lineTo(px, py);
                    }
                    ctx.strokeStyle = 'rgba(0, 216, 255, 0.24)';
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            } else if (mode === 'servers') {
                // 3D Data-Center Server Racks + Rising Cyan LED Pulses & Flowing API Streams (matches tech_bg.jpg)
                const ay = mx * 0.5;
                const ax = 0.08 + my * 0.4;

                // Left & Right 3D Perspective Server Rack Columns
                for (let side of [-1, 1]) {
                    for (let depth = 0; depth < 7; depth++) {
                        const z = depth * 85 - 160;
                        const x = side * (170 + depth * 22);
                        const [rx1, ry1, rz1] = rot3(x, -130, z, ax, ay);
                        const [rx2, ry2, rz2] = rot3(x, 140, z, ax, ay);
                        const pTop = proj3(rx1, ry1, rz1, w, h);
                        const pBot = proj3(rx2, ry2, rz2, w, h);

                        ctx.strokeStyle = 'rgba(0, 216, 255, 0.26)';
                        ctx.lineWidth = 2.2 * pTop[2];
                        ctx.beginPath();
                        ctx.moveTo(pTop[0], pTop[1]);
                        ctx.lineTo(pBot[0], pBot[1]);
                        ctx.stroke();

                        // Ascending LED Data Packet on each Server Blade
                        const packetP = (t * (0.7 + (depth % 3) * 0.25) + depth * 0.3 + (side > 0 ? 0.5 : 0)) % 1;
                        const lx = pBot[0] + (pTop[0] - pBot[0]) * packetP;
                        const ly = pBot[1] + (pTop[1] - pBot[1]) * packetP;
                        ctx.beginPath();
                        ctx.arc(lx, ly, 3.2 * pTop[2], 0, Math.PI * 2);
                        ctx.fillStyle = '#00D8FF';
                        ctx.fill();
                    }
                }

                // Overhead Curved Data Wave Cables
                for (let wv = 0; wv < 8; wv++) {
                    ctx.beginPath();
                    for (let x = -420; x <= 420; x += 24) {
                        const y = -55 + Math.sin(x * 0.01 + t * 2 + wv * 0.5) * 26;
                        const z = Math.cos(x * 0.008 + wv) * 60;
                        const [rx, ry, rz] = rot3(x, y, z, ax, ay);
                        const [px, py] = proj3(rx, ry, rz, w, h);
                        if (x === -420) ctx.moveTo(px, py);
                        else ctx.lineTo(px, py);
                    }
                    ctx.strokeStyle = 'rgba(0, 216, 255, 0.3)';
                    ctx.lineWidth = 1.2;
                    ctx.stroke();
                }
            } else if (mode === 'torus') {
                // 3D Sculptural Chrome/Cyan Torus-Knot Ribbon (matches hero_3d_design.jpg on Work page)
                const ay = t * 0.45 + mx;
                const ax = 0.35 + Math.sin(t * 0.3) * 0.15 + my;
                const scaleR = Math.min(w, h) * 0.23;

                for (let strand = 0; strand < 5; strand++) {
                    ctx.beginPath();
                    const phase = strand * 0.18;
                    for (let i = 0; i <= 180; i++) {
                        const u = (i / 180) * Math.PI * 2;
                        const r = scaleR * (1 + 0.38 * Math.cos(3 * u + phase));
                        const tx = r * Math.cos(2 * u);
                        const ty = r * Math.sin(2 * u);
                        const tz = scaleR * 0.55 * Math.sin(3 * u + phase);
                        const [rx, ry, rz] = rot3(tx, ty, tz, ax, ay, t * 0.2);
                        const [px, py] = proj3(rx, ry, rz, w, h);
                        if (i === 0) ctx.moveTo(px, py);
                        else ctx.lineTo(px, py);
                    }
                    ctx.strokeStyle = strand === 2
                        ? 'rgba(235, 252, 255, 0.65)'
                        : 'rgba(0, 216, 255, 0.34)';
                    ctx.lineWidth = strand === 2 ? 2 : 1.2;
                    ctx.stroke();
                }
            }
        };

        const loopBg = (time) => {
            if (!document.hidden) {
                instances.forEach((inst) => {
                    if (inst.visible) renderBg(inst, time);
                });
            }
            requestAnimationFrame(loopBg);
        };
        requestAnimationFrame(loopBg);
    };

    init3DBackgrounds();

    // 9. Razorpay Payment Gateway (USD $ / INR ₹ Currency Switcher + Package & Custom Deposit Modal)
    const initPaymentGateway = () => {
        // Optional publishable Razorpay Key ID fallback for static preview (e.g. 'rzp_live_xxxxxxxx')
        const PUBLIC_RAZORPAY_KEY = window.BRIZ_RAZORPAY_KEY || '';
        let activeCurrency = 'USD';

        const formatMoney = (amount, currency) => {
            const num = Number(amount) || 0;
            if (currency === 'INR') {
                return '₹' + num.toLocaleString('en-IN');
            }
            return '$' + num.toLocaleString('en-US');
        };

        // Switch all pricing cards on page between USD and INR
        const setCurrency = (currency) => {
            activeCurrency = currency === 'INR' ? 'INR' : 'USD';
            document.querySelectorAll('.currency-btn').forEach((btn) => {
                btn.classList.toggle('active', btn.getAttribute('data-currency') === activeCurrency);
            });

            document.querySelectorAll('[data-usd][data-inr]').forEach((el) => {
                const val = activeCurrency === 'INR' ? el.getAttribute('data-inr') : el.getAttribute('data-usd');
                const prefix = el.getAttribute('data-prefix') || '';
                const suffix = el.getAttribute('data-suffix') || '';
                el.textContent = `${prefix}${formatMoney(val, activeCurrency)}${suffix}`;
            });
        };

        document.querySelectorAll('.currency-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                setCurrency(btn.getAttribute('data-currency'));
            });
        });

        // Inject Global Razorpay Checkout Modal once into body
        const modalBackdrop = document.createElement('div');
        modalBackdrop.className = 'pay-modal-backdrop';
        modalBackdrop.id = 'briz-pay-modal';
        modalBackdrop.innerHTML = `
            <div class="pay-modal-card" role="dialog" aria-modal="true" aria-labelledby="pay-modal-title">
                <div class="pay-modal-header">
                    <h4 id="pay-modal-title"><i class="ph ph-shield-check"></i> Secure Project Checkout</h4>
                    <button type="button" class="pay-modal-close" aria-label="Close checkout">&times;</button>
                </div>
                <div class="pay-modal-body" id="pay-modal-body">
                    <div class="pay-summary-banner" id="pay-fixed-banner">
                        <div>
                            <strong id="pay-plan-label">Project Kickoff Deposit</strong>
                            <span id="pay-plan-sub">Briz AiWeb Studio &bull; Instant Confirmation</span>
                        </div>
                        <div class="pay-summary-amount" id="pay-plan-display">$1,200</div>
                    </div>

                    <form id="briz-razorpay-form">
                        <div class="pay-field" id="pay-custom-plan-wrap" style="display: none;">
                            <label for="pay-custom-title">Invoice # or Project Milestone *</label>
                            <input id="pay-custom-title" type="text" placeholder="e.g. Custom CRM Deposit / Invoice #104">
                        </div>

                        <div class="pay-field-row" id="pay-amount-editor">
                            <div class="pay-field">
                                <label for="pay-currency-select">Currency</label>
                                <select id="pay-currency-select">
                                    <option value="USD">USD ($)</option>
                                    <option value="INR">INR (₹)</option>
                                </select>
                            </div>
                            <div class="pay-field">
                                <label for="pay-amount-input">Amount to Pay *</label>
                                <input id="pay-amount-input" type="number" min="1" step="any" placeholder="Enter amount" required>
                            </div>
                        </div>

                        <div class="pay-field">
                            <label for="pay-client-name">Full Name / Company *</label>
                            <input id="pay-client-name" type="text" placeholder="Your name or business name" required>
                        </div>

                        <div class="pay-field">
                            <label for="pay-client-email">Email for Receipt *</label>
                            <input id="pay-client-email" type="email" placeholder="you@company.com" required>
                        </div>

                        <div class="pay-field">
                            <label for="pay-client-phone">WhatsApp / Mobile Number *</label>
                            <input id="pay-client-phone" type="tel" placeholder="+91 / +1 ..." required>
                        </div>

                        <button type="submit" id="pay-submit-btn" class="btn btn-primary" style="width: 100%; margin-top: 0.4rem;">
                            <i class="ph ph-lock-key"></i> Proceed to Razorpay Checkout &rarr;
                        </button>

                        <div class="pay-methods-note">
                            <i class="ph ph-seal-check"></i>
                            <span>Supports Cards (Visa / Mastercard / Amex), UPI, GPay, PhonePe &amp; NetBanking</span>
                        </div>
                    </form>
                </div>
            </div>
        `;
        document.body.appendChild(modalBackdrop);

        const defaultModalBodyHTML = modalBackdrop.querySelector('#pay-modal-body').innerHTML;
        let currentPlanState = { title: 'Custom Project Deposit', usd: 500, inr: 25000, isCustom: true };

        const loadRazorpayScript = () => new Promise((resolve) => {
            if (window.Razorpay) return resolve(true);
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.head.appendChild(script);
        });

        const showReceiptScreen = ({ paymentId, planName, amount, currency, clientName, isPreview }) => {
            const formatted = formatMoney(amount, currency);
            const waText = encodeURIComponent(
                `Hi Briz! I just completed payment of ${formatted} (${currency}) for "${planName}".\nPayment Ref: ${paymentId}\nName: ${clientName}`
            );
            const bodyEl = modalBackdrop.querySelector('#pay-modal-body');
            bodyEl.innerHTML = `
                <div style="text-align: center; padding: 1.5rem 0.5rem;">
                    <div style="display: inline-flex; align-items: center; justify-content: center; width: 72px; height: 72px; border-radius: 50%; background: rgba(37, 211, 102, 0.14); border: 2px solid #25D366; color: #25D366; margin-bottom: 1.15rem;">
                        <i class="ph ph-check" style="font-size: 2.3rem;"></i>
                    </div>
                    ${isPreview ? '<div style="margin-bottom:0.65rem;"><span class="mock-url-pill">LOCAL PREVIEW SIMULATOR &bull; ADD RAZORPAY KEY FOR LIVE CHARGES</span></div>' : ''}
                    <h3 style="font-size: 1.65rem; margin-bottom: 0.4rem;">Payment Confirmed!</h3>
                    <p style="font-size: 0.94rem; margin-bottom: 1.35rem;">Thank you, <strong style="color:#fff;">${clientName}</strong>. Your kickoff slot is reserved.</p>
                    <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(0,216,255,0.22); border-radius: 12px; padding: 1rem; text-align: left; font-size: 0.86rem; margin-bottom: 1.4rem;">
                        <div style="display:flex; justify-content:space-between; margin-bottom:0.45rem;"><span style="color:var(--text-secondary);">Package / Invoice</span><strong style="color:#fff;">${planName}</strong></div>
                        <div style="display:flex; justify-content:space-between; margin-bottom:0.45rem;"><span style="color:var(--text-secondary);">Amount Paid</span><strong style="color:var(--cyan);">${formatted} (${currency})</strong></div>
                        <div style="display:flex; justify-content:space-between;"><span style="color:var(--text-secondary);">Reference ID</span><strong style="color:#25D366;">${paymentId}</strong></div>
                    </div>
                    <a href="https://wa.me/918799036132?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" style="width: 100%; margin-bottom: 0.65rem;">
                        <i class="ph ph-whatsapp-logo"></i> Send Receipt on WhatsApp for Instant Onboarding &rarr;
                    </a>
                    <button type="button" class="btn btn-outline" id="pay-done-close" style="width: 100%;">Done</button>
                </div>
            `;
            const doneBtn = bodyEl.querySelector('#pay-done-close');
            if (doneBtn) doneBtn.addEventListener('click', closePayModal);
        };

        const bindModalFormEvents = () => {
            const bodyEl = modalBackdrop.querySelector('#pay-modal-body');
            const currSelect = bodyEl.querySelector('#pay-currency-select');
            const amtInput = bodyEl.querySelector('#pay-amount-input');
            const displayAmt = bodyEl.querySelector('#pay-plan-display');
            const customWrap = bodyEl.querySelector('#pay-custom-plan-wrap');
            const customTitleInput = bodyEl.querySelector('#pay-custom-title');
            const planLabel = bodyEl.querySelector('#pay-plan-label');
            const formEl = bodyEl.querySelector('#briz-razorpay-form');

            const syncBanner = () => {
                const c = currSelect.value;
                const val = Number(amtInput.value) || 0;
                displayAmt.textContent = formatMoney(val, c);
                if (currentPlanState.isCustom && customTitleInput.value.trim()) {
                    planLabel.textContent = customTitleInput.value.trim();
                }
            };

            currSelect.addEventListener('change', () => {
                if (!currentPlanState.isCustom) {
                    amtInput.value = currSelect.value === 'INR' ? currentPlanState.inr : currentPlanState.usd;
                }
                syncBanner();
            });
            amtInput.addEventListener('input', syncBanner);
            if (customTitleInput) customTitleInput.addEventListener('input', syncBanner);

            customWrap.style.display = currentPlanState.isCustom ? 'block' : 'none';
            planLabel.textContent = currentPlanState.title;
            currSelect.value = activeCurrency;
            amtInput.value = activeCurrency === 'INR' ? currentPlanState.inr : currentPlanState.usd;
            amtInput.readOnly = !currentPlanState.isCustom;
            syncBanner();

            formEl.addEventListener('submit', async (e) => {
                e.preventDefault();
                const submitBtn = bodyEl.querySelector('#pay-submit-btn');
                const currency = currSelect.value;
                const amount = Number(amtInput.value);
                const planName = currentPlanState.isCustom
                    ? (customTitleInput.value.trim() || 'Custom Project Deposit')
                    : currentPlanState.title;
                const clientName = bodyEl.querySelector('#pay-client-name').value.trim();
                const clientEmail = bodyEl.querySelector('#pay-client-email').value.trim();
                const clientPhone = bodyEl.querySelector('#pay-client-phone').value.trim();

                if (!amount || amount <= 0) return;

                submitBtn.disabled = true;
                submitBtn.innerHTML = 'Initializing Razorpay...';

                // 1. Attempt Vercel Serverless Order Creation (/api/razorpay-order)
                let serverOrder = null;
                try {
                    const res = await fetch('/api/razorpay-order', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ amount, currency, planName, clientName, clientEmail, clientPhone })
                    });
                    if (res.ok) {
                        const data = await res.json();
                        if (data && data.configured && data.orderId) {
                            serverOrder = data;
                        }
                    }
                } catch (_) {
                    // Static localhost server fallback
                }

                const effectiveKey = (serverOrder && serverOrder.keyId) || PUBLIC_RAZORPAY_KEY;

                // 2. Launch Official Razorpay Checkout Popup if key is configured
                if (effectiveKey) {
                    const sdkLoaded = await loadRazorpayScript();
                    if (sdkLoaded && window.Razorpay) {
                        const options = {
                            key: effectiveKey,
                            amount: serverOrder ? serverOrder.amount : Math.round(amount * 100),
                            currency: serverOrder ? serverOrder.currency : currency,
                            name: 'Briz AiWeb Studio',
                            description: planName,
                            image: 'assets/images/briz_logo.jpg',
                            order_id: serverOrder ? serverOrder.orderId : undefined,
                            prefill: {
                                name: clientName,
                                email: clientEmail,
                                contact: clientPhone
                            },
                            theme: {
                                color: '#00D8FF',
                                backdrop_color: 'rgba(2, 6, 12, 0.88)'
                            },
                            handler: async function (response) {
                                if (serverOrder) {
                                    try {
                                        await fetch('/api/razorpay-verify', {
                                            method: 'POST',
                                            headers: { 'Content-Type': 'application/json' },
                                            body: JSON.stringify(response)
                                        });
                                    } catch (_) {}
                                }
                                showReceiptScreen({
                                    paymentId: response.razorpay_payment_id || 'pay_verified',
                                    planName,
                                    amount,
                                    currency,
                                    clientName,
                                    isPreview: false
                                });
                            },
                            modal: {
                                ondismiss: function () {
                                    submitBtn.disabled = false;
                                    submitBtn.innerHTML = '<i class="ph ph-lock-key"></i> Proceed to Razorpay Checkout &rarr;';
                                }
                            }
                        };
                        const rzp = new window.Razorpay(options);
                        rzp.open();
                        return;
                    }
                }

                // 3. Interactive Local Preview Simulator (when testing on localhost before adding rzp_live_... key)
                setTimeout(() => {
                    showReceiptScreen({
                        paymentId: 'pay_preview_' + Math.random().toString(36).slice(2, 10).toUpperCase(),
                        planName,
                        amount,
                        currency,
                        clientName,
                        isPreview: true
                    });
                }, 550);
            });
        };

        const openPayModal = ({ title, usd, inr, isCustom }) => {
            currentPlanState = {
                title: title || 'Custom Project Deposit',
                usd: Number(usd) || 500,
                inr: Number(inr) || 25000,
                isCustom: Boolean(isCustom)
            };
            modalBackdrop.querySelector('#pay-modal-body').innerHTML = defaultModalBodyHTML;
            bindModalFormEvents();
            modalBackdrop.classList.add('open');
        };

        function closePayModal() {
            modalBackdrop.classList.remove('open');
        }

        modalBackdrop.querySelector('.pay-modal-close').addEventListener('click', closePayModal);
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) closePayModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) closePayModal();
        });

        // Delegate clicks on any [data-pay-plan] or [data-open-custom-pay] trigger across all pages
        document.addEventListener('click', (e) => {
            const planTrigger = e.target.closest('[data-pay-plan]');
            if (planTrigger) {
                e.preventDefault();
                openPayModal({
                    title: planTrigger.getAttribute('data-pay-plan'),
                    usd: planTrigger.getAttribute('data-pay-usd'),
                    inr: planTrigger.getAttribute('data-pay-inr'),
                    isCustom: false
                });
                return;
            }

            const customTrigger = e.target.closest('[data-open-custom-pay]');
            if (customTrigger) {
                e.preventDefault();
                openPayModal({
                    title: 'Custom Project Deposit / Invoice',
                    usd: 500,
                    inr: 25000,
                    isCustom: true
                });
            }
        });
    };

    initPaymentGateway();

    // 7. AJAX Contact Form Submission (Formspree)
    const form = document.getElementById('portfolio-form');
    if (form) {
        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            const data = new FormData(form);
            const button = form.querySelector('button[type="submit"]');
            const originalText = button ? button.innerHTML : 'Submit';
            if (button) {
                button.disabled = true;
                button.innerHTML = 'Sending...';
            }

            try {
                const response = await fetch(form.action, {
                    method: form.method,
                    body: data,
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    form.innerHTML = `
                        <div style="text-align: center; padding: 3.5rem 1rem; animation: fadeInScale 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;">
                            <div style="display: inline-flex; align-items: center; justify-content: center; width: 76px; height: 76px; border-radius: 50%; background: rgba(37, 211, 102, 0.12); border: 2px solid #25D366; margin-bottom: 1.5rem; color: #25D366;">
                                <i class="ph ph-check" style="font-size: 2.6rem;"></i>
                            </div>
                            <h3 style="font-size: 1.85rem; color: #FFF; margin-bottom: 0.6rem;">Message Received!</h3>
                            <p style="color: #a1a1aa; font-size: 1.05rem; line-height: 1.6;">Thank you for reaching out to Briz AiWeb Studio.<br>I'll review your brief and respond shortly.</p>
                        </div>
                    `;
                } else {
                    alert('There was an issue sending your message. Please reach out directly via WhatsApp or email.');
                    if (button) {
                        button.disabled = false;
                        button.innerHTML = originalText;
                    }
                }
            } catch (err) {
                alert('Network error submitting the form. Please message me on WhatsApp (+91 8799036132) or email contact@brizpatel.online.');
                if (button) {
                    button.disabled = false;
                    button.innerHTML = originalText;
                }
            }
        });
    }

    // 8. Voiceflow AI Chatbot Widget
    (function (d, t) {
        const v = d.createElement(t);
        const s = d.getElementsByTagName(t)[0];
        v.onload = function () {
            if (window.voiceflow && window.voiceflow.chat) {
                window.voiceflow.chat.load({
                    verify: { projectID: '6a9bbe4f1c51b3ea5d92b751' },
                    url: 'https://general-runtime.voiceflow.com',
                    voice: { url: 'https://runtime-api.voiceflow.com' },
                    autostart: false
                }).then(() => {
                    window.voiceflow.chat.proactive.push({
                        type: 'text',
                        payload: { message: "Hi! I am Briz Patel's AI Assistant. How can I help you today?" }
                    });
                });
            }
        };
        v.src = 'https://cdn.voiceflow.com/widget-next/bundle.mjs';
        v.type = 'text/javascript';
        s.parentNode.insertBefore(v, s);
    })(document, 'script');
});
