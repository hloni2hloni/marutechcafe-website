/* Maru Tech Cafe — interactive home: splash, disclosures, stage controls, deferred Three.js stage */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Splash ---------- */
  var splash = document.getElementById('splash');
  if (splash) {
    if (document.documentElement.classList.contains('no-splash')) {
      splash.remove();
    } else {
      var splashDone = false;
      var dismissSplash = function () {
        if (splashDone) return;
        splashDone = true;
        splash.classList.add('dismissed');
        setTimeout(function () { splash.remove(); }, 280);
      };
      var splashTimer = setTimeout(dismissSplash, 2100);
      ['pointerdown', 'keydown', 'scroll', 'wheel', 'touchmove', 'touchstart'].forEach(function (ev) {
        window.addEventListener(ev, function () { clearTimeout(splashTimer); dismissSplash(); }, { passive: true, once: true });
      });
      window.addEventListener('load', function () { clearTimeout(splashTimer); setTimeout(dismissSplash, 1950); }, { once: true });
    }
  }

  /* ---------- Price disclosures ---------- */
  var SERVICE_DETAILS = {
    printer: 'd-print',
    document: 'd-document',
    wifi: 'd-wifi',
    handset: 'd-pbx'
  };

  function openScene(key) {
    var id = SERVICE_DETAILS[key];
    if (!id) return;
    var el = document.getElementById(id);
    if (!el) return;
    el.open = true;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    var sum = el.querySelector('summary');
    if (sum) {
      setTimeout(function () { try { sum.focus({ preventScroll: true }); } catch (e) { sum.focus(); } }, 260);
    }
  }

  document.querySelectorAll('[data-open]').forEach(function (btn) {
    btn.addEventListener('click', function () { openScene(btn.getAttribute('data-open')); });
  });

  /* ---------- Audio (single source, visible states) ---------- */
  document.querySelectorAll('audio').forEach(function (track) {
    var status = track.nextElementSibling;
    track.onplay = function () {
      document.querySelectorAll('audio').forEach(function (other) { if (other !== track) other.pause(); });
    };
    if (status && status.getAttribute('role') === 'status') {
      track.onwaiting = function () { status.textContent = 'Loading…'; };
      track.onplaying = function () { status.textContent = ''; };
      track.onerror = function () {
        status.innerHTML = '<button class="error" type="button">Couldn’t load. Retry</button>';
        if (status.firstChild) status.firstChild.onclick = function () { track.load(); track.play().catch(function () {}); };
      };
    }
  });

  /* ---------- Interactive stage ---------- */
  var stage = document.getElementById('stage');
  var still = document.getElementById('stageStill');
  var mount = document.getElementById('stageMount');
  var motionToggle = document.getElementById('motionToggle');
  var data = window.STAGE_DATA;

  if (!stage || !still || !mount) return;

  function setFallback() {
    stage.classList.remove('is-3d');
    stage.classList.add('fallback');
    if (motionToggle) motionToggle.hidden = true;
  }

  function supportsWebGL() {
    try {
      var c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) { return false; }
  }

  var connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  var slowNetwork = !!(connection && (connection.saveData || /(^|-)2g$|(^|-)3g$/.test(connection.effectiveType || '')));
  var lowCapacity = (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 2) || (navigator.deviceMemory && navigator.deviceMemory < 2);

  if (reduce || slowNetwork || lowCapacity || !supportsWebGL() || !data) {
    setFallback();
    return;
  }

  var started = false;
  function scheduleStage() {
    if (started) return;
    started = true;
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(loadThree, { timeout: 900 });
    } else {
      setTimeout(loadThree, 320);
    }
  }

  if (document.readyState === 'complete') scheduleStage();
  else window.addEventListener('load', scheduleStage, { once: true });

  function loadThree() {
    if (window.THREE) { initStage(); return; }
    var script = document.createElement('script');
    script.src = '/assets/js/three.min.js';
    script.async = true;
    script.onload = function () { initStage(); };
    script.onerror = function () { setFallback(); };
    document.head.appendChild(script);
  }

  function initStage() {
    if (!window.THREE) { setFallback(); return; }
    try {
      buildScene(window.THREE);
    } catch (e) {
      setFallback();
    }
  }

  function buildScene(THREE) {
    var W = data.canvas[0], H = data.canvas[1];
    var paper = data.background;

    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(new THREE.Color(paper), 1);
    renderer.outputEncoding = THREE.LinearEncoding;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    mount.appendChild(renderer.domElement);

    var scene = new THREE.Scene();
    scene.background = new THREE.Color(paper);

    var camera = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, 0.1, 3000);
    camera.position.set(0, 0, 1000);
    camera.lookAt(0, 0, 0);

    var hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 0.78);
    scene.add(hemi);
    var keyDir = (data.lighting && data.lighting.keyDirection) || [-0.6, 0.8, 1];
    var key = new THREE.DirectionalLight(0xffffff, 0.3);
    key.position.set(keyDir[0] * 900, keyDir[1] * 900, keyDir[2] * 900);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -700;
    key.shadow.camera.right = 700;
    key.shadow.camera.top = 620;
    key.shadow.camera.bottom = -620;
    key.shadow.camera.near = 100;
    key.shadow.camera.far = 2600;
    key.shadow.bias = -0.0006;
    key.shadow.radius = 7;
    scene.add(key);

    var shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(W, H),
      new THREE.MeshStandardMaterial({ color: new THREE.Color(paper), roughness: 1, metalness: 0 })
    );
    shadowPlane.position.z = -24;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    var ring = new THREE.Group();
    scene.add(ring);

    var materials = {};
    function material(color) {
      if (!materials[color]) {
        materials[color] = new THREE.MeshStandardMaterial({
          color: new THREE.Color(color),
          roughness: 0.62,
          metalness: 0.02
        });
      }
      return materials[color];
    }

    function roundedRectShape(w, h, r) {
      r = Math.min(r || 0, w / 2, h / 2);
      var s = new THREE.Shape();
      var x = -w / 2, y = -h / 2;
      s.moveTo(x + r, y);
      s.lineTo(x + w - r, y);
      s.quadraticCurveTo(x + w, y, x + w, y + r);
      s.lineTo(x + w, y + h - r);
      s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      s.lineTo(x + r, y + h);
      s.quadraticCurveTo(x, y + h, x, y + h - r);
      s.lineTo(x, y + r);
      s.quadraticCurveTo(x, y, x + r, y);
      return s;
    }

    function discShape(r) {
      var s = new THREE.Shape();
      s.absarc(0, 0, r, 0, Math.PI * 2, false);
      return s;
    }

    function arcShape(radius, width, angleA, angleB) {
      // Image angles run from +X toward +Y with +Y down; Three's +Y is up, so negate.
      var a0 = Math.min(-THREE.MathUtils.degToRad(angleA), -THREE.MathUtils.degToRad(angleB));
      var a1 = Math.max(-THREE.MathUtils.degToRad(angleA), -THREE.MathUtils.degToRad(angleB));
      var ro = radius + width / 2;
      var ri = radius - width / 2;
      var cap = width / 2;
      var pts = [];
      var steps = 40;
      var i, a;
      for (i = 0; i <= steps; i++) {
        a = a0 + (a1 - a0) * i / steps;
        pts.push([ro * Math.cos(a), ro * Math.sin(a)]);
      }
      // round cap at a1, from outer edge around the outside to the inner edge
      for (i = 1; i <= 8; i++) {
        a = a1 + Math.PI * i / 8;
        pts.push([radius * Math.cos(a1) + cap * Math.cos(a), radius * Math.sin(a1) + cap * Math.sin(a)]);
      }
      for (i = steps; i >= 0; i--) {
        a = a0 + (a1 - a0) * i / steps;
        pts.push([ri * Math.cos(a), ri * Math.sin(a)]);
      }
      // round cap at a0
      for (i = 1; i <= 8; i++) {
        a = a0 + Math.PI + Math.PI * i / 8;
        pts.push([radius * Math.cos(a0) + cap * Math.cos(a), radius * Math.sin(a0) + cap * Math.sin(a)]);
      }
      var s = new THREE.Shape();
      s.moveTo(pts[0][0], pts[0][1]);
      for (i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]);
      s.closePath();
      return s;
    }

    function extrude(shape, depth, bevel) {
      var bt = Math.min(2, Math.max(0.5, depth * 0.12));
      var geo = new THREE.ExtrudeGeometry(shape, {
        depth: Math.max(1, depth - bt * 2),
        bevelEnabled: bevel > 0.2,
        bevelThickness: bevel > 0.2 ? bt : 0,
        bevelSize: bevel > 0.2 ? Math.min(3, bevel) : 0,
        bevelSegments: 2,
        curveSegments: 10,
        steps: 1
      });
      geo.translate(0, 0, -depth / 2);
      return geo;
    }

    var groups = [];
    data.objects.forEach(function (obj, oi) {
      var group = new THREE.Group();
      var ax = obj.anchor[0] - W / 2;
      var ay = H / 2 - obj.anchor[1];
      var az = obj.anchor[2] || 0;
      group.position.set(ax, ay, az);
      group.userData.baseX = ax;
      group.userData.baseY = ay;
      group.userData.phase = oi * 1.37;

      obj.parts.forEach(function (part) {
        var shape, bevel;
        if (part.type === 'roundedBox') {
          shape = roundedRectShape(part.size[0], part.size[1], part.radius || 0);
          bevel = Math.min((part.radius || 4) * 0.5, part.size[0] * 0.08, part.size[1] * 0.08);
        } else if (part.type === 'disc') {
          shape = discShape(part.radius);
          bevel = Math.min(2, part.radius * 0.25);
        } else if (part.type === 'arc') {
          shape = arcShape(part.radius, part.width, part.angles[0], part.angles[1]);
          bevel = Math.min(2, part.width * 0.12);
        } else {
          return;
        }
        var mesh = new THREE.Mesh(extrude(shape, part.depth || 8, bevel), material(part.color));
        mesh.position.set(part.center[0], -part.center[1], part.center[2] || 0);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.userData.service = obj.name;
        group.add(mesh);
      });
      ring.add(group);
      groups.push(group);
    });

    var logoTexture = new THREE.TextureLoader().load(
      '/assets/maru-tech-systems.png',
      function (tex) {
        tex.encoding = THREE.LinearEncoding;
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        var lw = (data.logo && data.logo.width) || 372;
        var lh = lw * (448 / 446);
        var logo = new THREE.Mesh(
          new THREE.PlaneGeometry(lw, lh),
          new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false })
        );
        logo.position.set(0, 0, 90);
        logo.renderOrder = 4;
        scene.add(logo);
        go();
      },
      undefined,
      function () { setFallback(); }
    );

    var paused = false;
    var visible = true;
    var t = 0;
    var targetRot = 0;
    var targetTiltX = 0;
    var targetTiltZ = 0;
    var dragging = false;
    var tracking = false;
    var moved = 0;
    var startX = 0, startY = 0, startRot = 0;

    function resize() {
      var w = stage.clientWidth;
      var h = stage.clientHeight || Math.round(w * 0.75);
      if (w < 20) return;
      renderer.setSize(w, h, false);
    }

    function animate() {
      requestAnimationFrame(animate);
      if (!visible || document.hidden) return;
      if (!paused) {
        t += 0.016;
        var period = (data.idle && data.idle.periodSeconds) || 4;
        groups.forEach(function (g, i) {
          var a = (Math.PI * 2 / period) * t + g.userData.phase;
          g.position.x = g.userData.baseX + Math.sin(a * 0.55 + i) * 0.55;
          g.position.y = g.userData.baseY + Math.sin(a) * 1.55;
        });
      }
      ring.rotation.y += (targetRot - ring.rotation.y) * 0.14;
      ring.rotation.x += ((paused ? 0 : targetTiltX) - ring.rotation.x) * 0.08;
      ring.rotation.z += ((paused ? 0 : targetTiltZ) - ring.rotation.z) * 0.08;
      renderer.render(scene, camera);
    }

    function go() {
      resize();
      renderer.render(scene, camera);
      window.addEventListener('resize', resize);
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
          entries.forEach(function (en) { visible = en.isIntersecting; });
        }, { threshold: 0.04 }).observe(stage);
      }
      stage.classList.add('is-3d');
      stage.classList.remove('fallback');
      if (motionToggle) {
        motionToggle.hidden = false;
        motionToggle.textContent = 'Pause motion';
        motionToggle.setAttribute('aria-pressed', 'false');
      }
      animate();
      bindPointer();
    }

    if (motionToggle) {
      motionToggle.addEventListener('click', function () {
        paused = !paused;
        motionToggle.textContent = paused ? 'Resume motion' : 'Pause motion';
        motionToggle.setAttribute('aria-pressed', paused ? 'true' : 'false');
      });
    }

    function bindPointer() {
      var canvas = renderer.domElement;
      var raycaster = new THREE.Raycaster();
      var pointer = new THREE.Vector2();

      function castAt(clientX, clientY) {
        var rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        var hits = raycaster.intersectObjects(ring.children, true);
        for (var i = 0; i < hits.length; i++) {
          var svc = hits[i].object && hits[i].object.userData && hits[i].object.userData.service;
          if (svc) { openScene(svc); return; }
        }
      }

      canvas.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        tracking = true;
        dragging = true;
        moved = 0;
        startX = e.clientX;
        startY = e.clientY;
        startRot = targetRot;
        stage.classList.add('grabbing');
        try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      });

      canvas.addEventListener('pointermove', function (e) {
        if (!tracking) {
          if (e.pointerType === 'mouse' && !paused) {
            var r = canvas.getBoundingClientRect();
            if (r.width && r.height) {
              var nx = (e.clientX - r.left) / r.width * 2 - 1;
              var ny = (e.clientY - r.top) / r.height * 2 - 1;
              targetTiltX = Math.max(-0.035, Math.min(0.035, ny * 0.035));
              targetTiltZ = Math.max(-0.022, Math.min(0.022, -nx * 0.022));
            }
          }
          return;
        }
        var dx = e.clientX - startX;
        var dy = e.clientY - startY;
        moved = Math.max(moved, Math.sqrt(dx * dx + dy * dy));
        if (Math.abs(dx) > Math.abs(dy) || Math.abs(dx) > 6) {
          targetRot = Math.max(-0.6, Math.min(0.6, startRot + (dx / Math.max(1, canvas.clientWidth)) * 2.2));
        }
      });

      function endPointer(e, cancelled) {
        if (!tracking) return;
        tracking = false;
        dragging = false;
        stage.classList.remove('grabbing');
        try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}
        if (!cancelled && moved < 7) castAt(e.clientX, e.clientY);
      }
      canvas.addEventListener('pointerup', function (e) { endPointer(e, false); });
      canvas.addEventListener('pointercancel', function (e) { endPointer(e, true); });
      canvas.addEventListener('pointerleave', function () {
        if (!tracking) { targetTiltX = 0; targetTiltZ = 0; }
      });

      canvas.addEventListener('webglcontextlost', function (e) {
        e.preventDefault();
        setFallback();
      });
    }
  }
})();
