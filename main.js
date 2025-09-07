document.addEventListener("DOMContentLoaded", () => {
  // Show main content
  const mainEl = document.getElementById("main");
  if (mainEl) mainEl.style.opacity = "1";

  // GSAP Plugin
  if (typeof gsap !== 'undefined' && typeof ScrollToPlugin !== 'undefined') {
    gsap.registerPlugin(ScrollToPlugin);
  }

  // --- Smooth scroll for navbar ---
  const navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href");
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        gsap.to(window, {
          duration: 1,
          scrollTo: targetSection.offsetTop,
          ease: "power2.inOut"
        });
      }
    });
  });

  // --- Rotating Hero Text ---
  (function rotatingTextModule() {
    const rotatingText = document.querySelector(".rotating-text");
    if (!rotatingText || typeof gsap === "undefined") return;
    const texts = ["Adhya Jain", "a Student", "a Full Stack Developer"];
    let idx = 0;
    rotatingText.textContent = texts[0];
    function rotateText() {
      gsap.to(rotatingText, {
        opacity: 0,
        y: -20,
        duration: 0.3,
        onComplete: () => {
          idx = (idx + 1) % texts.length;
          rotatingText.textContent = texts[idx];
          gsap.fromTo(
            rotatingText, {
              opacity: 0,
              y: 20
            }, {
              opacity: 1,
              y: 0,
              duration: 0.3
            }
          );
        },
      });
    }
    setInterval(rotateText, 3000);
  })();

  // --- Mesh Background ---
  (function initMeshCanvas() {
    const canvas = document.getElementById("meshCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: null, y: null };
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const points = [];
    const pointCount = 50;
    for (let i = 0; i < pointCount; i++) {
      points.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      });
    }

    function drawMesh() {
      ctx.clearRect(0, 0, width, height);

      // connections
      for (let i = 0; i < pointCount; i++) {
        for (let j = i + 1; j < pointCount; j++) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150) {
            ctx.strokeStyle = `rgba(0,112,243,${1 - dist / 150})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(points[i].x, points[i].y);
            ctx.lineTo(points[j].x, points[j].y);
            ctx.stroke();
          }
        }
      }

      // points + physics
      points.forEach((p) => {
        ctx.fillStyle = "#0070f3";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 100) {
            p.vx += dx / 5000;
            p.vy += dy / 5000;
          }
        }
      });
      requestAnimationFrame(drawMesh);
    }
    drawMesh();
  })();

  // --- Skill Spider Web ---
  (function initSkillWeb() {
    const el = document.getElementById("skillGraph");
    if (!el || typeof d3 === "undefined") return;

    const w = el.clientWidth;
    const h = el.clientHeight;

    const svg = d3.select(el).append("svg")
      .attr("viewBox", [0, 0, w, h])
      .attr("preserveAspectRatio", "xMidYMid meet");

    // neon glow filter
    const defs = svg.append("defs");
    const glow = defs.append("filter").attr("id", "glow");
    glow.append("feGaussianBlur")
      .attr("stdDeviation", 2.5)
      .attr("result", "coloredBlur");
    const feMerge = glow.append("feMerge");
    feMerge.append("feMergeNode").attr("in", "coloredBlur");
    feMerge.append("feMergeNode").attr("in", "SourceGraphic");

    const nodes = [{
      id: "JavaScript",
      group: "dev"
    }, {
      id: "HTML",
      group: "dev"
    }, {
      id: "CSS",
      group: "dev"
    }, {
      id: "React",
      group: "dev"
    }, {
      id: "API",
      group: "dev"
    }, {
      id: "Postman",
      group: "tools"
    }, {
      id: "Figma",
      group: "tools"
    }, {
      id: "Bootstrap",
      group: "tools"
    }, {
      id: "Canva",
      group: "tools"
    }, {
      id: "Node.js",
      group: "dev"
    }, {
      id: "Express.js",
      group: "dev"
    }, {
      id: "SQL",
      group: "dev"
    }, {
      id: "PostgreSQL",
      group: "dev"
    }, {
      id: "Python",
      group: "lang"
    }, {
      id: "DSA in C",
      group: "algo"
    }, {
      id: "C",
      group: "lang"
    }, {
      id: "Development",
      group: "dev"
    }, {
      id: "Languages",
      group: "lang"
    }, {
      id: "Algorithms",
      group: "algo"
    }, {
      id: "Tools",
      group: "tools"
    }, ];

    const links = [{
      source: "Development",
      target: "HTML"
    }, {
      source: "Development",
      target: "CSS"
    }, {
      source: "Development",
      target: "React"
    }, {
      source: "Development",
      target: "JavaScript"
    }, {
      source: "Development",
      target: "Node.js"
    }, {
      source: "Development",
      target: "Express.js"
    }, {
      source: "Development",
      target: "PostgreSQL"
    }, {
      source: "Development",
      target: "SQL"
    }, {
      source: "Languages",
      target: "C"
    }, {
      source: "Languages",
      target: "Python"
    }, {
      source: "Languages",
      target: "JavaScript"
    }, {
      source: "Tools",
      target: "Postman"
    }, {
      source: "Tools",
      target: "Figma"
    }, {
      source: "Tools",
      target: "Canva"
    }, {
      source: "Tools",
      target: "Bootstrap"
    }, {
      source: "Algorithms",
      target: "DSA in C"
    }, {
      source: "Languages",
      target: "Algorithms"
    }, {
      source: "Languages",
      target: "Development"
    }, {
      source: "JavaScript",
      target: "React"
    }, {
      source: "React",
      target: "API"
    }, {
      source: "JavaScript",
      target: "Node.js"
    }, {
      source: "Node.js",
      target: "Express.js"
    }, {
      source: "Express.js",
      target: "API"
    }, {
      source: "Node.js",
      target: "API"
    }, {
      source: "Postman",
      target: "API"
    }, {
      source: "Postman",
      target: "Node.js"
    }, {
      source: "SQL",
      target: "PostgreSQL"
    }, {
      source: "Node.js",
      target: "PostgreSQL"
    }, {
      source: "SQL",
      target: "Node.js"
    }, {
      source: "Python",
      target: "API"
    }, {
      source: "Python",
      target: "SQL"
    }, {
      source: "DSA in C",
      target: "C"
    }, {
      source: "C",
      target: "Algorithms"
    }, {
      source: "Python",
      target: "DSA in C"
    }, ];

    const degree = {};
    links.forEach(l => {
      degree[l.source] = (degree[l.source] || 0) + 1;
      degree[l.target] = (degree[l.target] || 0) + 1;
    });

    const color = d3.scaleOrdinal()
      .domain(["dev", "tools", "lang", "algo"])
      .range(["#00e5ff", "#ff61ef", "#ffd166", "#fca311"]);

    const sim = d3.forceSimulation(nodes)
      .force("link", d3.forceLink(links).id(d => d.id).distance(d => {
        if (d.source.id === "Development" || d.target.id === "Development" ||
          d.source.id === "Languages" || d.target.id === "Languages" ||
          d.source.id === "Tools" || d.target.id === "Tools") {
          return 200;
        }
        return 120;
      }))
      .force("charge", d3.forceManyBody().strength(-300))
      .force("center", d3.forceCenter(w / 2, h / 2))
      .force("collision", d3.forceCollide().radius(d => 18 + (degree[d.id] || 1) * 2))
      .force("y", d3.forceY().strength(0.2).y(d => {
        if (d.group === "lang" || d.group === "algo" || d.group === "tools") return h * 0.7;
        return h * 0.3;
      }))
      .force("x", d3.forceX().strength(0.2).x(d => {
        if (d.group === "dev" || d.group === "tools") return w * 0.6;
        if (d.group === "lang" || d.group === "algo") return w * 0.4;
        return w / 2;
      }));

    const link = svg.append("g")
      .attr("stroke-linecap", "round")
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("class", "link");

    const node = svg.append("g")
      .selectAll("g.node")
      .data(nodes)
      .join("g")
      .attr("class", "node")
      .call(d3.drag()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended));

    node.append("circle")
      .attr("r", d => 10 + Math.min(10, (degree[d.id] || 1) * 1.5))
      .attr("fill", d => color(d.group));

    node.append("text")
      .attr("x", 14)
      .attr("y", 4)
      .text(d => d.id);

    const adj = {};
    links.forEach(l => {
      adj[`${l.source}-${l.target}`] = true;
      adj[`${l.target}-${l.source}`] = true;
    });

    function isNeighbor(a, b) {
      return a === b || adj[`${a}-${b}`];
    }

    node.on("mouseenter", (event, d) => {
      node.classed("highlight", n => isNeighbor(n.id, d.id));
      link.classed("highlight", l => l.source.id === d.id || l.target.id === d.id);
    });
    node.on("mouseleave", () => {
      node.classed("highlight", false);
      link.classed("highlight", false);
    });

    sim.on("tick", () => {
      link
        .attr("x1", d => clamp(d.source.x, 0, w))
        .attr("y1", d => clamp(d.source.y, 0, h))
        .attr("x2", d => clamp(d.target.x, 0, w))
        .attr("y2", d => clamp(d.target.y, 0, h));
      node.attr("transform", d => `translate(${clamp(d.x, 0, w)},${clamp(d.y, 0, h)})`);
    });

    window.addEventListener("resize", () => {
      const newW = el.clientWidth,
        newH = el.clientHeight;
      svg.attr("viewBox", [0, 0, newW, newH]);
      sim.force("center", d3.forceCenter(newW / 2, newH / 2)).alpha(0.3).restart();
    });

    function clamp(v, min, max) {
      return Math.max(min, Math.min(max, v));
    }

    function dragstarted(event) {
      if (!event.active) sim.alphaTarget(0.3).restart();
      event.subject.fx = event.subject.x;
      event.subject.fy = event.subject.y;
    }

    function dragged(event) {
      event.subject.fx = event.x;
      event.subject.fy = event.y;
    }

    function dragended(event) {
      if (!event.active) sim.alphaTarget(0);
      event.subject.fx = null;
      event.subject.fy = null;
    }
  })();
});