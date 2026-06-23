document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileNavToggle && navMenu) {
        mobileNavToggle.addEventListener('click', () => {
            mobileNavToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });

        // Close menu when links are clicked
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNavToggle.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });
    }

    // 2. Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Scroll Reveal Observer
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 4. Stats Counter Animation
    const statNumbers = document.querySelectorAll('.stat-number');
    const countUp = (element) => {
        const target = parseFloat(element.getAttribute('data-target'));
        const isDecimal = element.getAttribute('data-decimal') === 'true';
        const suffix = element.getAttribute('data-suffix') || '';
        const duration = 2000; // ms
        const startTime = performance.now();

        const updateCount = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            
            // Easing function (easeOutQuad)
            const easeProgress = progress * (2 - progress);
            let current = easeProgress * target;

            if (isDecimal) {
                element.textContent = current.toFixed(1) + suffix;
            } else {
                element.textContent = Math.floor(current) + suffix;
            }

            if (progress < 1) {
                requestAnimationFrame(updateCount);
            } else {
                if (isDecimal) {
                    element.textContent = target.toFixed(1) + suffix;
                } else {
                    element.textContent = Math.floor(target) + suffix;
                }
            }
        };

        requestAnimationFrame(updateCount);
    };

    const statsSection = document.querySelector('.statistics');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    statNumbers.forEach(num => countUp(num));
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        statsObserver.observe(statsSection);
    }

    // 5. Nagpur / Pune Tabs Switcher
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');

            // Remove active classes
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Add active classes to current selection
            btn.classList.add('active');
            const targetContent = document.getElementById(`${target}-project`);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // 6. SVG Map Interactive Info Display
    const stationNodes = document.querySelectorAll('.station-node');
    const selectorButtons = document.querySelectorAll('.selector-btn');
    const routeDescTitle = document.getElementById('route-desc-title');
    const routeDescBody = document.getElementById('route-desc-body');
    const routeDetailsList = document.getElementById('route-details-list');

    // Details dictionary for stations / lines
    const routeDetails = {
        'nagpur-orange': {
            title: 'Nagpur Metro - Orange Line (North-South Corridor)',
            body: 'Spanning from Khapri to Automotive Square, the Orange Line runs through the heart of Nagpur. It provides convenient transit for major commercial districts and features eco-friendly stations built with solar integration.',
            details: `
                <li><strong>Length:</strong> 22.3 km (Fully operational)</li>
                <li><strong>Key Stations:</strong> Sitabuldi Interchange, Khapri, Airport, Automotive Square</li>
                <li><strong>Eco Factor:</strong> Runs on up to 65% solar power generated on station rooftops.</li>
            `
        },
        'nagpur-aqua': {
            title: 'Nagpur Metro - Aqua Line (East-West Corridor)',
            body: 'Connecting Prajapati Nagar to Lokmanya Nagar, the Aqua Line offers vital east-west transit across Nagpur. It connects residential suburbs to academic hubs and city markets seamlessly.',
            details: `
                <li><strong>Length:</strong> 18.6 km</li>
                <li><strong>Key Stations:</strong> Sitabuldi Interchange, Jhansi Rani Square, Subhash Nagar, Prajapati Nagar</li>
                <li><strong>Design Feature:</strong> Award-winning sleek station layouts celebrating Nagpur's history.</li>
            `
        },
        'pune-purple': {
            title: 'Pune Metro - Purple Line (PCMC to Swargate Corridor)',
            body: 'Serving the industrial corridor of Pimpri Chinchwad and core areas of Pune, the Purple Line bridges the distance between prime manufacturing centers and commercial markets.',
            details: `
                <li><strong>Length:</strong> 17.4 km (Under phase extension)</li>
                <li><strong>Key Stations:</strong> PCMC, Bhosari, Shivaji Nagar, District Court Interchange, Swargate</li>
                <li><strong>Highlight:</strong> Modern underground tunnels passing under the Mutha River.</li>
            `
        },
        'pune-aqua': {
            title: 'Pune Metro - Aqua Line (Vanaz to Ramwadi Corridor)',
            body: 'Linking Vanaz on the west side to Ramwadi on the east, the Aqua Line navigates Pune’s central student communities and high-growth IT zones, offering major traffic relief.',
            details: `
                <li><strong>Length:</strong> 15.7 km</li>
                <li><strong>Key Stations:</strong> Vanaz, Nal Stop, Deccan Gymkhana, District Court Interchange, Yerawada, Ramwadi</li>
                <li><strong>Design Feature:</strong> Theme-based stations depicting Pune's rich Maratha heritage and culture.</li>
            `
        }
    };

    function updateRouteDisplay(routeKey) {
        const data = routeDetails[routeKey];
        if (data && routeDescTitle && routeDescBody && routeDetailsList) {
            routeDescTitle.style.opacity = '0';
            routeDescBody.style.opacity = '0';
            routeDetailsList.style.opacity = '0';

            setTimeout(() => {
                routeDescTitle.textContent = data.title;
                routeDescBody.textContent = data.body;
                routeDetailsList.innerHTML = data.details;

                routeDescTitle.style.opacity = '1';
                routeDescBody.style.opacity = '1';
                routeDetailsList.style.opacity = '1';
            }, 200);
        }
    }

    // Connect list selector buttons
    selectorButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const routeKey = btn.getAttribute('data-route');
            
            // Toggle active state in buttons
            selectorButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            updateRouteDisplay(routeKey);

            // Animate SVG path accordingly
            animateSVGPath(routeKey);
        });
    });

    // Connect SVG station node clicks
    stationNodes.forEach(node => {
        node.addEventListener('click', () => {
            const routeKey = node.getAttribute('data-route');
            const targetBtn = document.querySelector(`.selector-btn[data-route="${routeKey}"]`);
            if (targetBtn) {
                targetBtn.click();
            }
        });
    });

    // Helper to animate SVG elements (train visual and paths)
    function animateSVGPath(routeKey) {
        const train = document.getElementById('map-train');
        const orangePath = document.getElementById('svg-orange-path');
        const aquaPath = document.getElementById('svg-aqua-path');
        const purplePath = document.getElementById('svg-purple-path');
        const puneAquaPath = document.getElementById('svg-pune-aqua-path');

        if (!train) return;

        // Reset visual animations
        const paths = [orangePath, aquaPath, purplePath, puneAquaPath];
        paths.forEach(p => {
            if (p) {
                p.style.strokeWidth = '4';
                p.style.filter = 'none';
            }
        });

        // Set highlight on chosen line and position the train graphic
        let targetPath = null;
        let trainColor = '#ff6b00';

        if (routeKey === 'nagpur-orange') {
            targetPath = orangePath;
            trainColor = 'var(--orange)';
        } else if (routeKey === 'nagpur-aqua') {
            targetPath = aquaPath;
            trainColor = 'var(--aqua)';
        } else if (routeKey === 'pune-purple') {
            targetPath = purplePath;
            trainColor = 'var(--purple)';
        } else if (routeKey === 'pune-aqua') {
            targetPath = puneAquaPath;
            trainColor = 'var(--aqua)';
        }

        if (targetPath) {
            targetPath.style.strokeWidth = '6';
            targetPath.style.filter = 'drop-shadow(0 0 4px ' + trainColor + ')';

            // Animate train along path using standard SVG length
            const pathLength = targetPath.getTotalLength();
            train.setAttribute('fill', trainColor);
            
            // Move train to start of path, then slide it
            let progress = 0;
            const animateTrain = () => {
                progress += 0.015; // Speed multiplier
                if (progress > 1) progress = 0; // Loop or stop
                
                const point = targetPath.getPointAtLength(progress * pathLength);
                train.setAttribute('cx', point.x);
                train.setAttribute('cy', point.y);

                if (progress > 0 && progress < 0.99 && btnIsActive(routeKey)) {
                    requestAnimationFrame(animateTrain);
                }
            };
            requestAnimationFrame(animateTrain);
        }
    }

    function btnIsActive(routeKey) {
        const btn = document.querySelector(`.selector-btn[data-route="${routeKey}"]`);
        return btn && btn.classList.contains('active');
    }

    // Initialize display with Nagpur Orange
    const defaultBtn = document.querySelector('.selector-btn[data-route="nagpur-orange"]');
    if (defaultBtn) {
        defaultBtn.click();
    }

    // 7. Fullscreen PDF Booklet Viewer Controller
    const pdfModal = document.getElementById('pdf-viewer-modal');
    const openPdfBtns = document.querySelectorAll('.open-pdf-btn');
    const closePdfBtn = document.getElementById('pdf-close-btn');
    const bookletContainer = document.getElementById('pdf-booklet-container');

    let pdfDoc = null;
    let pageNum = 1;
    let pageRendering = false;
    let pageNumPending = null;
    let zoomScale = 1.0;
    let soundEnabled = true;
    let autoplayInterval = null;
    let rotation = 0;
    let pdfSearchIndex = [];

    // Web Audio Paper Flip Sound Synthesizer
    function playFlipSound() {
        if (!soundEnabled) return;
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            const audioCtx = new AudioContextClass();
            
            // Create a short duration noise buffer
            const bufferSize = audioCtx.sampleRate * 0.3; // 0.3 seconds
            const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
            const data = buffer.getChannelData(0);
            
            // Populate buffer with decay noise
            for (let i = 0; i < bufferSize; i++) {
                const progress = i / bufferSize;
                data[i] = (Math.random() * 2 - 1) * Math.pow(1 - progress, 2);
            }
            
            const noise = audioCtx.createBufferSource();
            noise.buffer = buffer;
            
            // Filter noise to resemble shuffling paper
            const filter = audioCtx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(700, audioCtx.currentTime);
            filter.frequency.exponentialRampToValueAtTime(180, audioCtx.currentTime + 0.25);
            filter.Q.value = 2.0;
            
            const gainNode = audioCtx.createGain();
            gainNode.gain.setValueAtTime(0.06, audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.28);
            
            noise.connect(filter);
            filter.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            
            noise.start();
        } catch (e) {
            console.warn('Web Audio playsound blocked or unsupported:', e);
        }
    }

    // Render single PDF Page on canvas
    function renderPage(num, canvasId) {
        return pdfDoc.getPage(num).then(page => {
            const canvas = document.getElementById(canvasId);
            const ctx = canvas.getContext('2d');
            
            const viewport = page.getViewport({ scale: 1.5 });
            const mainArea = document.getElementById('pdf-main-area');
            
            // Fit layout to viewport containers
            const maxHeight = mainArea.clientHeight * 0.76;
            const maxWidth = (mainArea.clientWidth * 0.85) / 2;
            
            const scaleHeight = maxHeight / viewport.height;
            const scaleWidth = maxWidth / viewport.width;
            
            // Pick minimum scale to fit double page spread
            let scale = Math.min(scaleHeight, scaleWidth);
            // Limit max scale to avoid pixelated stretching
            scale = Math.min(Math.max(scale, 0.5), 1.8);
            
            const scaledViewport = page.getViewport({ scale: scale });
            canvas.height = scaledViewport.height;
            canvas.width = scaledViewport.width;
            
            const renderContext = {
                canvasContext: ctx,
                viewport: scaledViewport
            };
            
            return page.render(renderContext).promise;
        });
    }

    // Clear Canvas with decorative background
    function clearCanvas(canvasId) {
        const canvas = document.getElementById(canvasId);
        const ctx = canvas.getContext('2d');
        canvas.width = 320;
        canvas.height = 420;
        ctx.fillStyle = '#0b0f19'; // Match dark modal theme
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#334155';
        ctx.font = '16px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MAHAMETRO', canvas.width / 2, canvas.height / 2);
    }

    // Render double pages spread
    function renderPages() {
        if (!pdfDoc) return;
        pageRendering = true;
        
        const leftCanvas = document.getElementById('pdf-canvas-left');
        const rightCanvas = document.getElementById('pdf-canvas-right');
        const pageInput = document.getElementById('pdf-page-input');

        // Apply page turn flip classes
        leftCanvas.classList.add('page-flip-left');
        rightCanvas.classList.add('page-flip-right');
        setTimeout(() => {
            leftCanvas.classList.remove('page-flip-left');
            rightCanvas.classList.remove('page-flip-right');
        }, 500);

        playFlipSound();

        // 1. Cover Page layout (Page 1)
        if (pageNum === 1) {
            bookletContainer.classList.add('single-page-only');
            pageInput.value = `1 / ${pdfDoc.numPages}`;
            
            clearCanvas('pdf-canvas-left');
            renderPage(1, 'pdf-canvas-right').then(() => {
                pageRendering = false;
                if (pageNumPending !== null) {
                    pageNum = pageNumPending;
                    pageNumPending = null;
                    renderPages();
                }
            });
        } else {
            // 2. Double spread layout (Pages 2-3, 4-5...)
            bookletContainer.classList.remove('single-page-only');
            
            // Spreads always start at even pages (e.g. 2, 4, 6)
            const leftPageNum = pageNum % 2 === 0 ? pageNum : pageNum - 1;
            const rightPageNum = leftPageNum + 1;
            
            const displayPagesStr = rightPageNum <= pdfDoc.numPages 
                ? `${leftPageNum}-${rightPageNum} / ${pdfDoc.numPages}` 
                : `${leftPageNum} / ${pdfDoc.numPages}`;
            pageInput.value = displayPagesStr;

            const renderLeft = renderPage(leftPageNum, 'pdf-canvas-left');
            
            let renderRight;
            if (rightPageNum <= pdfDoc.numPages) {
                renderRight = renderPage(rightPageNum, 'pdf-canvas-right');
            } else {
                renderRight = Promise.resolve(clearCanvas('pdf-canvas-right'));
            }

            Promise.all([renderLeft, renderRight]).then(() => {
                pageRendering = false;
                if (pageNumPending !== null) {
                    pageNum = pageNumPending;
                    pageNumPending = null;
                    renderPages();
                }
            });
        }
    }

    // Safely queue render requests
    function queueRender(num) {
        if (pageRendering) {
            pageNumPending = num;
        } else {
            pageNum = num;
            renderPages();
        }
    }

    // Navigation triggers
    function goToPrevPages() {
        if (pageNum <= 1) return;
        
        let target;
        if (pageNum === 2 || pageNum === 3) {
            target = 1;
        } else {
            target = pageNum % 2 === 0 ? pageNum - 2 : pageNum - 3;
        }
        
        queueRender(Math.max(target, 1));
    }

    function goToNextPages() {
        if (!pdfDoc || pageNum >= pdfDoc.numPages) return;
        
        let target;
        if (pageNum === 1) {
            target = 2;
        } else {
            target = pageNum % 2 === 0 ? pageNum + 2 : pageNum + 1;
        }

        if (target <= pdfDoc.numPages) {
            queueRender(target);
        }
    }

    // Build Search Index in Background
    function buildSearchIndex() {
        pdfSearchIndex = [];
        if (!pdfDoc) return;
        
        const total = pdfDoc.numPages;
        for (let i = 1; i <= total; i++) {
            pdfDoc.getPage(i).then(page => {
                page.getTextContent().then(content => {
                    const text = content.items.map(item => item.str).join(' ').toLowerCase();
                    pdfSearchIndex.push({ pageNum: i, text: text });
                });
            });
        }
    }

    function searchBrochure(query) {
        if (!query || !pdfDoc) return;
        const q = query.trim().toLowerCase();

        // Sort by page number to find first match chronologically
        pdfSearchIndex.sort((a, b) => a.pageNum - b.pageNum);
        const match = pdfSearchIndex.find(item => item.text.includes(q));

        const searchInput = document.getElementById('pdf-search-input');
        if (match) {
            queueRender(match.pageNum);
            searchInput.style.borderColor = 'var(--green)';
            setTimeout(() => searchInput.style.borderColor = '', 1200);
        } else {
            searchInput.style.borderColor = '#ef4444';
            setTimeout(() => searchInput.style.borderColor = '', 1200);
        }
    }

    // Modal Trigger listeners
    if (openPdfBtns.length > 0 && pdfModal) {
        openPdfBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                pdfModal.classList.add('open');
                document.body.style.overflow = 'hidden'; // Stop background scrolling

                // Load and build booklet structure
                const pdfPath = btn.getAttribute('data-pdf') || 'assets/brochure.pdf';
                if (!pdfDoc) {
                    pdfjsLib.getDocument({
                        url: pdfPath,
                        disableRange: true,
                        disableStream: true,
                        disableAutoFetch: true
                    }).promise.then(doc => {
                        pdfDoc = doc;
                        buildSearchIndex();
                        renderPages();
                    }).catch(err => {
                        alert('Could not render document brochure. Check if assets/brochure.pdf is loaded.');
                        console.error(err);
                    });
                } else {
                    renderPages();
                }
            });
        });
    }

    if (closePdfBtn && pdfModal) {
        closePdfBtn.addEventListener('click', () => {
            pdfModal.classList.remove('open');
            document.body.style.overflow = '';
            
            // Stop Autoplay if running
            if (autoplayInterval) {
                clearInterval(autoplayInterval);
                autoplayInterval = null;
                document.getElementById('pdf-autoplay').textContent = '▶';
            }
        });
    }

    // Navigation Click listeners
    document.getElementById('pdf-prev-arrow')?.addEventListener('click', goToPrevPages);
    document.getElementById('pdf-next-arrow')?.addEventListener('click', goToNextPages);
    document.getElementById('pdf-prev')?.addEventListener('click', goToPrevPages);
    document.getElementById('pdf-next')?.addEventListener('click', goToNextPages);

    document.getElementById('pdf-first')?.addEventListener('click', () => {
        if (pageNum > 1) queueRender(1);
    });

    document.getElementById('pdf-last')?.addEventListener('click', () => {
        if (pdfDoc && pageNum < pdfDoc.numPages) {
            // Last page is either even (numPages) or even corridor
            const last = pdfDoc.numPages % 2 === 0 ? pdfDoc.numPages : pdfDoc.numPages - 1;
            queueRender(last);
        }
    });

    // Page input goTo handler
    document.getElementById('pdf-page-input')?.addEventListener('change', (e) => {
        const val = e.target.value.split('/')[0].split('-')[0].trim();
        const page = parseInt(val, 10);
        if (page > 0 && pdfDoc && page <= pdfDoc.numPages) {
            queueRender(page);
        } else {
            renderPages(); // Reset labels
        }
    });

    // Zoom handlers
    const updateZoom = () => {
        if (bookletContainer) {
            bookletContainer.style.transform = `scale(${zoomScale}) rotate(${rotation}deg)`;
        }
    };

    document.getElementById('pdf-zoom-in')?.addEventListener('click', () => {
        zoomScale = Math.min(zoomScale + 0.15, 2.0);
        updateZoom();
    });

    document.getElementById('pdf-zoom-out')?.addEventListener('click', () => {
        zoomScale = Math.max(zoomScale - 0.15, 0.65);
        updateZoom();
    });

    // Rotate handler
    document.getElementById('pdf-rotate')?.addEventListener('click', () => {
        rotation = (rotation + 90) % 360;
        updateZoom();
    });

    // Sound toggle
    const soundBtn = document.getElementById('pdf-sound');
    soundBtn?.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        soundBtn.textContent = soundEnabled ? '🔊' : '🔇';
    });

    // Fullscreen toggle
    document.getElementById('pdf-fullscreen')?.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            pdfModal.requestFullscreen().catch(err => {
                alert(`Error enabling fullscreen: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    });

    // Search enter handler
    document.getElementById('pdf-search-input')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchBrochure(e.target.value);
        }
    });

    // Autoplay trigger
    const autoplayBtn = document.getElementById('pdf-autoplay');
    autoplayBtn?.addEventListener('click', () => {
        if (autoplayInterval) {
            clearInterval(autoplayInterval);
            autoplayInterval = null;
            autoplayBtn.textContent = '▶';
        } else {
            autoplayBtn.textContent = '⏸';
            autoplayInterval = setInterval(() => {
                if (pdfDoc && pageNum >= pdfDoc.numPages) {
                    queueRender(1); // loop
                } else {
                    goToNextPages();
                }
            }, 3500);
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!pdfModal || !pdfModal.classList.contains('open')) return;
        if (e.key === 'ArrowLeft') {
            goToPrevPages();
        } else if (e.key === 'ArrowRight') {
            goToNextPages();
        } else if (e.key === 'Escape' && !document.fullscreenElement) {
            closePdfBtn.click();
        }
    });

    // Copy share link
    document.getElementById('pdf-share')?.addEventListener('click', () => {
        navigator.clipboard.writeText(window.location.href).then(() => {
            alert('Document link copied to clipboard!');
        }).catch(err => {
            console.error('Could not copy link:', err);
        });
    });

    // Thumbnail toggle placeholder info
    document.getElementById('pdf-thumbnails')?.addEventListener('click', () => {
        alert('Grid View Thumbnails: Showing pages 1 to ' + (pdfDoc ? pdfDoc.numPages : 'N/A'));
    });

    // Text Select placeholder info
    document.getElementById('pdf-text-select')?.addEventListener('click', () => {
        alert('Text Selection Tool Enabled. Highlight text inside booklet to copy.');
    });

    // Email brochure trigger
    document.getElementById('pdf-email')?.addEventListener('click', () => {
        window.location.href = `mailto:?subject=MahaMetro Brochure&body=Check out the MahaMetro Corporate Brochure here: ${window.location.href}`;
    });

    // Resize recalculation trigger
    window.addEventListener('resize', () => {
        if (pdfDoc && pdfModal.classList.contains('open')) {
            renderPages();
        }
    });
});

