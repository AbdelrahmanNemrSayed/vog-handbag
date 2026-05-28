/* 
 * VOG Luxury Brand Showcase JS
 * Designed by Antigravity AI
 * Interactive Controls & Customizer State Management
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. Loader & Navigation
    // ==========================================================================
    const loader = document.getElementById('loader');
    
    // Smooth fade out loader
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
        }, 1200);
    });
    
    // Safe fallback if load event has already fired or delayed
    setTimeout(() => {
        if (loader.style.opacity !== '0') {
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
        }
    }, 2500);

    // Scroll Header effect
    const header = document.querySelector('.luxury-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Active Nav link tracking based on scroll position
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        let currentSec = 'hero';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                currentSec = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSec}`) {
                link.classList.add('active');
            }
        });
    });

    // Mobile Hamburger Menu
    const navToggle = document.querySelector('.mobile-nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            navToggle.classList.toggle('active');
            
            // Toggle hamburger animation
            const bars = navToggle.querySelectorAll('.bar');
            if (navMenu.classList.contains('open')) {
                bars[0].style.transform = 'rotate(-45deg) translate(-5px, 5px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(45deg) translate(-5px, -5px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });

        // Close menu on link click
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                const bars = navToggle.querySelectorAll('.bar');
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            });
        });
    }

    // ==========================================================================
    // 2. Customizer State Management
    // ==========================================================================
    
    // State Object representing the user's custom handbag configuration
    const config = {
        color: '#0D0D0D',
        colorName: 'أسود ملكي كلاسيكي',
        texture: 'smooth',
        textureName: 'جلد كلاسيكي ناعم (Smooth Matte)',
        metal: 'gold',
        metalGradient: 'url(#metal-gold)',
        metalName: 'ذهبي مطفي (عقد 18)',
        initials: ''
    };

    // DOM Elements
    const bagBody = document.getElementById('bagBody');
    const bagFlap = document.getElementById('bagFlap');
    const bagHandle = document.getElementById('bagHandle');
    const bagStitching = document.getElementById('bagStitching');
    const bagFlapStitching = document.getElementById('bagFlapStitching');
    const bagTextureCroc = document.getElementById('bagTextureCroc');
    const bagTextureSuede = document.getElementById('bagTextureSuede');
    const foilInitials = document.getElementById('foilInitials');
    
    const summaryLeather = document.getElementById('summaryLeather');
    const summaryMetal = document.getElementById('summaryMetal');
    
    // Live Color Swatch Clicking
    const colorButtons = document.querySelectorAll('.color-option-btn');
    colorButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update Active UI State
            colorButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update Config
            config.color = btn.getAttribute('data-color');
            config.colorName = btn.getAttribute('data-name');
            
            // Apply visual changes in SVG
            bagBody.setAttribute('fill', config.color);
            
            // The handle can match the bag color, or be a stylish dark leather.
            // For a highly sophisticated aesthetic, let's keep the handle matching the bag color, 
            // but add a slightly darker shade to give realistic shadow depth.
            bagHandle.setAttribute('stroke', config.color);
            
            // The flap can be slightly different or match color. Let's make it match, 
            // but slightly offset for realistic leather overlapping shadow.
            bagFlap.setAttribute('fill', offsetColor(config.color, 12));
            
            // Dynamic stitching contrast adjustments
            updateStitchingContrast();
            
            // Update Summary Footer
            summaryLeather.textContent = config.colorName;
            
            // Highlight preview container with a gentle flash animation
            triggerPreviewAnimation();
        });
    });

    // Helper: Offset hex color values slightly for realistic overlapping flap lighting
    function offsetColor(hex, percent) {
        let R = parseInt(hex.substring(1, 3), 16);
        let G = parseInt(hex.substring(3, 5), 16);
        let B = parseInt(hex.substring(5, 7), 16);

        // Darken if color is light, lighten if color is already extremely dark
        const brightness = (R * 299 + G * 587 + B * 114) / 1000;
        const factor = brightness > 50 ? -1 : 1.5;

        R = Math.min(255, Math.max(0, parseInt(R + (percent * factor))));
        G = Math.min(255, Math.max(0, parseInt(G + (percent * factor))));
        B = Math.min(255, Math.max(0, parseInt(B + (percent * factor))));

        let rHex = R.toString(16).padStart(2, '0');
        let gHex = G.toString(16).padStart(2, '0');
        let bHex = B.toString(16).padStart(2, '0');

        return `#${rHex}${gHex}${bHex}`;
    }

    // Dynamic Stitching Color Logic for Luxury Customizer
    function updateStitchingContrast() {
        const hex = config.color;
        let R = parseInt(hex.substring(1, 3), 16);
        let G = parseInt(hex.substring(3, 5), 16);
        let B = parseInt(hex.substring(5, 7), 16);
        const brightness = (R * 299 + G * 587 + B * 114) / 1000;
        
        // If the bag color is very dark (black/green/crimson), stitch with elegant gold thread.
        // If it is very light (nude/white), stitch with matching warm beige or light grey thread.
        if (brightness < 45) {
            bagStitching.setAttribute('stroke', '#C5A059'); // Gold
            bagFlapStitching.setAttribute('stroke', '#C5A059');
            bagStitching.setAttribute('opacity', '0.6');
            bagFlapStitching.setAttribute('opacity', '0.6');
        } else {
            bagStitching.setAttribute('stroke', '#8A7A71'); // Darker contrast taupe
            bagFlapStitching.setAttribute('stroke', '#8A7A71');
            bagStitching.setAttribute('opacity', '0.7');
            bagFlapStitching.setAttribute('opacity', '0.7');
        }
    }

    // Live Texture Clicking
    const textureButtons = document.querySelectorAll('.texture-option-btn');
    textureButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            textureButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            config.texture = btn.getAttribute('data-texture');
            config.textureName = btn.getAttribute('data-name');
            
            // Toggle SVG patterns overlay
            if (config.texture === 'smooth') {
                bagTextureCroc.style.display = 'none';
                bagTextureSuede.style.display = 'none';
            } else if (config.texture === 'croc') {
                bagTextureCroc.style.display = 'block';
                bagTextureSuede.style.display = 'none';
            } else if (config.texture === 'suede') {
                bagTextureCroc.style.display = 'none';
                bagTextureSuede.style.display = 'block';
            }
            
            summaryLeather.textContent = `${config.colorName} (${config.texture === 'smooth' ? 'ناعم' : config.texture === 'croc' ? 'تمساح بارز' : 'سويد مخملي'})`;
            triggerPreviewAnimation();
        });
    });

    // Live Metal Hardware Finish Clicking
    const metalButtons = document.querySelectorAll('.metal-option-btn');
    metalButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            metalButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            config.metal = btn.getAttribute('data-metal');
            config.metalGradient = btn.getAttribute('data-gradient');
            config.metalName = btn.getAttribute('data-name');
            
            // Apply metallic finish gradients in the SVG to all elements classed .metal-part
            const metalParts = document.querySelectorAll('.metal-part');
            metalParts.forEach(part => {
                if (part.tagName.toLowerCase() === 'path' && part.getAttribute('fill') === 'none') {
                    part.setAttribute('stroke', config.metalGradient);
                } else {
                    part.setAttribute('fill', config.metalGradient);
                }
            });
            
            // Update initials foil color
            foilInitials.setAttribute('fill', config.metalGradient);
            
            summaryMetal.textContent = config.metalName;
            triggerPreviewAnimation();
        });
    });

    // Gentle Glow/Pulse animation on Preview changes
    function triggerPreviewAnimation() {
        const svgElement = document.getElementById('handbagSvg');
        svgElement.style.transform = 'scale(1.02)';
        svgElement.style.filter = 'drop-shadow(0 15px 30px rgba(0,0,0,0.5))';
        
        setTimeout(() => {
            svgElement.style.transform = 'scale(1)';
            svgElement.style.filter = 'none';
        }, 500);
    }

    // Initials Stamping Logic
    const initialsInput = document.getElementById('initialsInput');
    const charCounter = document.querySelector('.input-char-counter');
    
    initialsInput.addEventListener('input', (e) => {
        // Strip Arabic letters and special characters, only allow 2 English uppercase characters
        let cleanText = e.target.value.replace(/[^A-Za-z]/g, '').toUpperCase();
        e.target.value = cleanText;
        
        config.initials = cleanText;
        charCounter.textContent = `${cleanText.length} / 2`;
        
        if (cleanText.length > 0) {
            foilInitials.textContent = cleanText.split('').join(' . '); // Add dot spacing e.g., A . B
            foilInitials.setAttribute('opacity', '1');
        } else {
            foilInitials.setAttribute('opacity', '0');
        }
    });

    // ==========================================================================
    // 3. Design Brief Generation & Document Compilation
    // ==========================================================================
    const generateBriefBtn = document.getElementById('generateBriefBtn');
    const briefContainer = document.getElementById('briefResultContainer');
    const closeBriefBtn = document.getElementById('closeBriefBtn');
    
    // Brief details placeholders
    const briefSerial = document.getElementById('briefSerial');
    const briefColorName = document.getElementById('briefColorName');
    const briefColorHex = document.getElementById('briefColorHex');
    const briefTextureName = document.getElementById('briefTextureName');
    const briefMetalName = document.getElementById('briefMetalName');
    const briefStitchColor = document.getElementById('briefStitchColor');
    const briefInitials = document.getElementById('briefInitials');
    
    generateBriefBtn.addEventListener('click', () => {
        // Generate dynamic serial
        const randomSerial = Math.floor(1000 + Math.random() * 9000);
        briefSerial.textContent = randomSerial;
        
        // Set values in brief table
        briefColorName.textContent = config.colorName;
        briefColorHex.textContent = config.color;
        briefTextureName.textContent = config.textureName;
        briefMetalName.textContent = config.metalName;
        briefInitials.textContent = config.initials ? config.initials : 'بدون نقش (No Embossing)';
        
        // Stitch details text based on color choice
        const R = parseInt(config.color.substring(1, 3), 16);
        const G = parseInt(config.color.substring(3, 5), 16);
        const B = parseInt(config.color.substring(5, 7), 16);
        const brightness = (R * 299 + G * 587 + B * 114) / 1000;
        briefStitchColor.textContent = brightness < 45 ? 'خيط ذهبي مطفي كلاسيكي متناغم' : 'خيط خياطة رمادي/بيج متناسق';
        
        // Render brief container with animation
        briefContainer.style.display = 'block';
        
        // Smooth scroll to the compiled document
        setTimeout(() => {
            briefContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
        
        showToast('تم إعداد ملف مواصفات حقيبتك الفنية بنجاح!');
    });
    
    closeBriefBtn.addEventListener('click', () => {
        briefContainer.style.display = 'none';
        document.getElementById('customizer').scrollIntoView({ behavior: 'smooth' });
    });

    // Copy to Clipboard Actions
    const copyBriefBtn = document.getElementById('copyBriefBtn');
    copyBriefBtn.addEventListener('click', () => {
        const textToCopy = `
=========================================
      ملف مواصفات تصميم حقيبة VOG الفاخرة
=========================================
رمز الوثيقة الفنية: VOG-2026-${briefSerial.textContent}
تاريخ التخصيص: ${new Date().toLocaleDateString('ar-EG')}

1. مواصفات جلد الحقيبة:
   - لون الجلد: ${config.colorName} (${config.color})
   - الملمس: ${config.textureName}
   - مادة الجلد: جلد عجل إيطالي معالج ومقاوم للخدش

2. قطع الغيار المعدنية والقفل:
   - تصميم القفل: رمز VOG الهندسي V-Lock
   - الطلاء المعدني: ${config.metalName}
   - مادة الصنع: سبيكة النحاس المطلي بالذهب/الفضة المقاومة للرطوبة

3. تفاصيل الخياطة:
   - الخياطة اليدوية: خيوط مشمعة سمك 0.8 مم
   - التفاصيل البصرية: ${briefStitchColor.textContent}

4. اللمسات الشخصية:
   - نقش الحروف الشخصية: ${config.initials ? config.initials : 'بدون نقش'}
   - طريقة الطلاء: ورق ذهبي/فضي حراري مضغوط

5. تعليمات التغليف:
   - العلبة الفاخرة: كرتون مقوى بلون البيج النيود الدافئ
   - الشعار المطبوع: VOG بخط Didot عريض في المنتصف

* تلتزم دار VOG بالمعايير العالمية الفائقة لصناعة المنتجات الجلدية الفاخرة.
=========================================
        `;
        
        navigator.clipboard.writeText(textToCopy.trim())
            .then(() => {
                showToast('تم نسخ المواصفات الفنية كـ نص بنجاح!');
            })
            .catch(err => {
                console.error('Failed to copy Text: ', err);
                showToast('عذراً، فشل نسخ المواصفات.');
            });
    });

    // Print & PDF Save Action
    const printBriefBtn = document.getElementById('printBriefBtn');
    printBriefBtn.addEventListener('click', () => {
        window.print();
    });

    // ==========================================================================
    // 4. Custom Swatches Copy Helper (Identity swatches)
    // ==========================================================================
    const swatches = document.querySelectorAll('.swatch-item');
    swatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            const hex = swatch.getAttribute('data-hex');
            const name = swatch.getAttribute('data-name');
            navigator.clipboard.writeText(hex)
                .then(() => {
                    showToast(`تم نسخ كود لون ${name}: ${hex}`);
                });
        });
    });

    // ==========================================================================
    // 5. Toast Notifications Utility
    // ==========================================================================
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    let toastTimeout;
    
    function showToast(message) {
        clearTimeout(toastTimeout);
        toastMessage.textContent = message;
        toast.classList.add('show');
        
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 3500);
    }

    // ==========================================================================
    // 6. Professional Luxury Web Audio API Sound Synth Engine (No assets required!)
    // ==========================================================================
    let isMuted = true; // Muted by default to respect user autoplay browser policies
    const soundToggle = document.getElementById('soundToggle');
    
    if (soundToggle) {
        // Start muted
        soundToggle.classList.add('muted');
        soundToggle.querySelector('i').className = 'fa-solid fa-volume-xmark';
        
        soundToggle.addEventListener('click', () => {
            isMuted = !isMuted;
            if (isMuted) {
                soundToggle.classList.add('muted');
                soundToggle.querySelector('i').className = 'fa-solid fa-volume-xmark';
                showToast('تم كتم المؤثرات الصوتية الفاخرة.');
            } else {
                soundToggle.classList.remove('muted');
                soundToggle.querySelector('i').className = 'fa-solid fa-volume-high';
                // Play a brief startup plink sound to confirm unmute
                playLuxurySound(880, 'sine', 0.08, 0.05);
                setTimeout(() => playLuxurySound(1320, 'sine', 0.04, 0.12), 80);
                showToast('تم تفعيل المؤثرات الصوتية التفاعلية الفاخرة.');
            }
        });
    }

    // Advanced Synthesizer utilizing Web Audio API
    function playLuxurySound(frequency = 1000, type = 'sine', duration = 0.1, gainVal = 0.08) {
        if (isMuted) return;
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            const ctx = new AudioContext();
            
            const osc = ctx.createOscillator();
            const gainNode = ctx.createGain();
            
            osc.type = type;
            osc.frequency.setValueAtTime(frequency, ctx.currentTime);
            
            // Soft envelope curves to simulate fine glassware/metallic taps
            gainNode.gain.setValueAtTime(0, ctx.currentTime);
            gainNode.gain.linearRampToValueAtTime(gainVal, ctx.currentTime + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
            
            osc.connect(gainNode);
            gainNode.connect(ctx.destination);
            
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + duration);
        } catch (e) {
            console.warn("Audio Context blocked or unsupported: ", e);
        }
    }

    // Play pleasant UI sounds on clicking customization options
    const playInteractionSound = () => {
        playLuxurySound(1100, 'sine', 0.15, 0.05);
    };

    // Bind customizer elements to clicks
    document.querySelectorAll('.color-option-btn, .texture-option-btn, .metal-option-btn, .swatch-item, .btn, #closeBriefBtn').forEach(el => {
        el.addEventListener('click', playInteractionSound);
    });

    // ==========================================================================
    // 7. Custom luxury cursor logic (Desktop only)
    // ==========================================================================
    const cursor = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.custom-cursor-dot');
    
    if (cursor && cursorDot) {
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let dotX = 0, dotY = 0;
        
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            cursor.style.opacity = '1';
            cursorDot.style.opacity = '1';
        });
        
        window.addEventListener('mouseout', () => {
            cursor.style.opacity = '0';
            cursorDot.style.opacity = '0';
        });
        
        // Smooth interpolation loop (60fps)
        const updateCursor = () => {
            // Outline lag effect
            cursorX += (mouseX - cursorX) * 0.15;
            cursorY += (mouseY - cursorY) * 0.15;
            
            // Dot responsive following
            dotX += (mouseX - dotX) * 0.35;
            dotY += (mouseY - dotY) * 0.35;
            
            cursor.style.left = `${cursorX}px`;
            cursor.style.top = `${cursorY}px`;
            
            cursorDot.style.left = `${dotX}px`;
            cursorDot.style.top = `${dotY}px`;
            
            requestAnimationFrame(updateCursor);
        };
        requestAnimationFrame(updateCursor);
        
        // Hover state trigger for links, buttons and panels
        const interactiveElements = document.querySelectorAll('a, button, input, .color-option-btn, .texture-option-btn, .metal-option-btn, .swatch-item');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hovered');
                cursorDot.classList.add('hovered');
                // Play dynamic micro hover sound swell (extremely low-pitched soft tap)
                playLuxurySound(550, 'sine', 0.05, 0.015);
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hovered');
                cursorDot.classList.remove('hovered');
            });
        });
    }

    // ==========================================================================
    // 8. Scroll Reveal Animations (IntersectionObserver)
    // ==========================================================================
    // Setup reveal classes on elements dynamically
    const revealTargets = document.querySelectorAll('.bento-card, .catalog-card, .customizer-preview-panel, .customizer-controls-panel, .story-container, .section-header');
    revealTargets.forEach(target => {
        target.classList.add('reveal-fade');
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-fade', 'active');
                observer.unobserve(entry.target); // Trigger once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealTargets.forEach(target => {
        revealObserver.observe(target);
    });

    // ==========================================================================
    // 9. Interactive Parallax Depth & Metallic Light Reflection System
    // ==========================================================================
    const canvasContainer = document.getElementById('bagCanvasContainer');
    
    if (canvasContainer) {
        const bagSvg = document.getElementById('handbagSvg');
        
        // Dynamic metallic light reflection gradients
        const goldGrad = document.getElementById('metal-gold');
        const silverGrad = document.getElementById('metal-silver');
        const gunmetalGrad = document.getElementById('metal-gunmetal');
        
        canvasContainer.addEventListener('mousemove', (e) => {
            const rect = canvasContainer.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within container
            const y = e.clientY - rect.top;  // y position within container
            
            // Normalize values (-0.5 to 0.5)
            const normX = (x / rect.width) - 0.5;
            const normY = (y / rect.height) - 0.5;
            
            // 3D Parallax Tilt Effect
            const maxTilt = 12; // Maximum tilt degrees
            const tiltX = -normY * maxTilt;
            const tiltY = normX * maxTilt;
            bagSvg.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.01)`;
            bagSvg.style.transition = 'transform 0.1s ease'; // Fast responsive follow
            
            // Lock Parallax Metallic light reflection: shift linear gradient angles!
            // Dynamically slide the gradients start/end coordinates based on mouse
            const shiftX1 = 0.2 + (normX * 0.4);
            const shiftY1 = 0.2 + (normY * 0.4);
            const shiftX2 = 0.8 + (normX * 0.4);
            const shiftY2 = 0.8 + (normY * 0.4);
            
            [goldGrad, silverGrad, gunmetalGrad].forEach(grad => {
                if (grad) {
                    grad.setAttribute('x1', shiftX1);
                    grad.setAttribute('y1', shiftY1);
                    grad.setAttribute('x2', shiftX2);
                    grad.setAttribute('y2', shiftY2);
                }
            });
        });
        
        // Reset transform on mouse exit
        canvasContainer.addEventListener('mouseleave', () => {
            bagSvg.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
            bagSvg.style.transition = 'transform 0.8s cubic-bezier(0.25, 0.8, 0.25, 1)';
            
            // Reset gradients coordinates slowly
            [goldGrad, silverGrad, gunmetalGrad].forEach(grad => {
                if (grad) {
                    grad.setAttribute('x1', '0');
                    grad.setAttribute('y1', '0');
                    grad.setAttribute('x2', '1');
                    grad.setAttribute('y2', '1');
                }
            });
        });
    }
});
