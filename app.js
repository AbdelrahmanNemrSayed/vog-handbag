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
        initials: '',
        liningName: 'حرير بيج كلاسيكي'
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
        
        const stitchingSide = document.getElementById('bagStitchingSide');
        const stitchingInt = document.getElementById('bagStitchingInt');
        
        // If the bag color is very dark (black/green/crimson), stitch with elegant gold thread.
        // If it is very light (nude/white), stitch with matching warm beige or light grey thread.
        if (brightness < 45) {
            bagStitching.setAttribute('stroke', '#C5A059'); // Gold
            bagFlapStitching.setAttribute('stroke', '#C5A059');
            bagStitching.setAttribute('opacity', '0.6');
            bagFlapStitching.setAttribute('opacity', '0.6');
            
            if (stitchingSide) {
                stitchingSide.setAttribute('stroke', '#C5A059');
                stitchingSide.setAttribute('opacity', '0.6');
            }
            if (stitchingInt) {
                stitchingInt.setAttribute('stroke', '#C5A059');
                stitchingInt.setAttribute('opacity', '0.6');
            }
        } else {
            bagStitching.setAttribute('stroke', '#8A7A71'); // Darker contrast taupe
            bagFlapStitching.setAttribute('stroke', '#8A7A71');
            bagStitching.setAttribute('opacity', '0.7');
            bagFlapStitching.setAttribute('opacity', '0.7');
            
            if (stitchingSide) {
                stitchingSide.setAttribute('stroke', '#8A7A71');
                stitchingSide.setAttribute('opacity', '0.7');
            }
            if (stitchingInt) {
                stitchingInt.setAttribute('stroke', '#8A7A71');
                stitchingInt.setAttribute('opacity', '0.7');
            }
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
    const briefLiningName = document.getElementById('briefLiningName');
    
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
        if (briefLiningName) {
            briefLiningName.textContent = config.liningName || 'حرير بيج كلاسيكي';
        }
        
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

1. مواصفات جلد الحقيبة والبطانة:
   - لون الجلد: ${config.colorName} (${config.color})
   - الملمس: ${config.textureName}
   - بطانة الحقيبة الداخلية: ${config.liningName || 'حرير بيج كلاسيكي'}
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
    // 6. Boutique Ambient Pad Music Synthesizer & Sound FX (Web Audio API)
    // ==========================================================================
    let isMuted = true;
    let audioCtx = null;
    let padInterval = null;
    let padNodes = [];
    const soundToggle = document.getElementById('soundToggle');
    
    if (soundToggle) {
        soundToggle.classList.add('muted');
        soundToggle.querySelector('i').className = 'fa-solid fa-volume-xmark';
        
        soundToggle.addEventListener('click', () => {
            isMuted = !isMuted;
            if (isMuted) {
                soundToggle.classList.add('muted');
                soundToggle.querySelector('i').className = 'fa-solid fa-volume-xmark';
                stopAmbientMusic();
                showToast('تم كتم الموسيقى والمؤثرات الصوتية.');
            } else {
                soundToggle.classList.remove('muted');
                soundToggle.querySelector('i').className = 'fa-solid fa-volume-high';
                
                // Play entry chime sound
                playLuxurySound(880, 'sine', 0.15, 0.04);
                setTimeout(() => playLuxurySound(1320, 'sine', 0.08, 0.08), 80);
                
                // Start background music loop
                startAmbientMusic();
                showToast('تم تشغيل موسيقى صالة العرض الهادئة والمؤثرات التفاعلية.');
            }
        });
    }

    // Play a single soft tap/plink sound for UI interactions
    function playLuxurySound(frequency = 1000, type = 'sine', duration = 0.15, gainVal = 0.05) {
        if (isMuted) return;
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            if (!audioCtx) audioCtx = new AudioContext();
            
            const osc = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            
            osc.type = type;
            osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
            
            gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
            gainNode.gain.linearRampToValueAtTime(gainVal, audioCtx.currentTime + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
            
            osc.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            
            osc.start(audioCtx.currentTime);
            osc.stop(audioCtx.currentTime + duration);
        } catch (e) {
            console.warn("Audio error: ", e);
        }
    }

    // synthesized ambient pad chord loops playing Major 7th & Minor 9th chords softly
    function startAmbientMusic() {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            if (!audioCtx) audioCtx = new AudioContext();
            
            const chords = [
                [174.61, 220.00, 261.63, 329.63], // F Maj 7
                [220.00, 261.63, 329.63, 392.00, 493.88], // A Min 9
                [130.81, 164.81, 196.00, 246.94], // C Maj 7
                [146.83, 174.61, 220.00, 293.66, 349.23]  // D Min 9
            ];
            
            let chordIndex = 0;
            
            const playNextChord = () => {
                if (isMuted || !audioCtx) return;
                
                const now = audioCtx.currentTime;
                
                // Slow envelope transition: fade out old pads
                padNodes.forEach(node => {
                    try {
                        node.gain.gain.cancelScheduledValues(now);
                        node.gain.gain.setValueAtTime(node.gain.gain.value, now);
                        node.gain.gain.exponentialRampToValueAtTime(0.0001, now + 2);
                        setTimeout(() => { try { node.osc.stop(); } catch(e){} }, 2500);
                    } catch(e){}
                });
                padNodes = [];
                
                const chord = chords[chordIndex];
                chordIndex = (chordIndex + 1) % chords.length;
                
                // Play notes of the chord softly
                chord.forEach(freq => {
                    const osc = audioCtx.createOscillator();
                    const gainNode = audioCtx.createGain();
                    
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(freq, now);
                    
                    // Ultra soft slow pad volume envelope (2.5s attack, 3.5s sustain, 3.5s release)
                    gainNode.gain.setValueAtTime(0, now);
                    gainNode.gain.linearRampToValueAtTime(0.012, now + 2.5); // Very soft volume
                    gainNode.gain.setValueAtTime(0.012, now + 5.0);
                    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 9.0);
                    
                    osc.connect(gainNode);
                    gainNode.connect(audioCtx.destination);
                    
                    osc.start(now);
                    osc.stop(now + 9.5);
                    
                    padNodes.push({ osc, gain: gainNode });
                });
            };
            
            playNextChord();
            padInterval = setInterval(playNextChord, 9000); // Trigger next chord every 9 seconds
        } catch(e) {
            console.warn("Ambient pad engine blocked:", e);
        }
    }
    
    function stopAmbientMusic() {
        clearInterval(padInterval);
        const now = audioCtx ? audioCtx.currentTime : 0;
        padNodes.forEach(node => {
            try {
                node.gain.gain.cancelScheduledValues(now);
                node.gain.gain.setValueAtTime(node.gain.gain.value, now);
                node.gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
                setTimeout(() => { try { node.osc.stop(); } catch(e){} }, 2000);
            } catch(e){}
        });
        padNodes = [];
    }

    // Play soft click on option selecting
    const playClickFX = () => playLuxurySound(1100, 'sine', 0.15, 0.05);

    // Bind customizer elements to sound FX
    document.querySelectorAll('.color-option-btn, .texture-option-btn, .metal-option-btn, .swatch-item, .btn, #closeBriefBtn, .angle-tab-btn, .lining-option-btn').forEach(el => {
        el.addEventListener('click', playClickFX);
    });

    // ==========================================================================
    // 7. Multi-Angle View Toggle (Front, Side, Interior) & Lining Binding
    // ==========================================================================
    const angleButtons = document.querySelectorAll('.angle-tab-btn');
    const handbagSvg = document.getElementById('handbagSvg');
    const handbagSvgSide = document.getElementById('handbagSvgSide');
    const handbagSvgInterior = document.getElementById('handbagSvgInterior');
    const bagLining = document.getElementById('bagLining');
    
    angleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            angleButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const view = btn.getAttribute('data-view');
            
            // Hide all views first
            handbagSvg.style.display = 'none';
            handbagSvgSide.style.display = 'none';
            handbagSvgInterior.style.display = 'none';
            
            // Reveal active view with visual feedback
            if (view === 'front') {
                handbagSvg.style.display = 'block';
            } else if (view === 'side') {
                handbagSvgSide.style.display = 'block';
            } else if (view === 'interior') {
                handbagSvgInterior.style.display = 'block';
            }
            
            triggerPreviewAnimation();
        });
    });

    // Lining Customizer selection
    const liningButtons = document.querySelectorAll('.lining-option-btn');
    liningButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            liningButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            config.lining = btn.getAttribute('data-lining');
            config.liningColor = btn.getAttribute('data-color');
            config.liningName = btn.getAttribute('data-name');
            
            // Apply fill color to internal lining SVG circle
            if (bagLining) {
                bagLining.setAttribute('fill', config.liningColor);
            }
            
            // UX Spell: Automatically switch view to "Interior" to show the user the inside!
            const interiorTabBtn = document.querySelector('.angle-tab-btn[data-view="interior"]');
            if (interiorTabBtn && !interiorTabBtn.classList.contains('active')) {
                setTimeout(() => {
                    interiorTabBtn.click();
                    showToast(`تم عرض داخل الحقيبة بـ ${config.liningName}`);
                }, 200);
            }
        });
    });

    // ==========================================================================
    // 8. Luxury Stylist AI Real-time Recommendations
    // ==========================================================================
    const stylistText = document.getElementById('stylistText');
    const stylistSwatches = document.getElementById('stylistSwatches');
    
    function updateStylistRecommendations() {
        if (!stylistText || !stylistSwatches) return;
        
        let text = "";
        let swatchesHtml = "";
        
        switch(config.color) {
            case '#0D0D0D': // Royal Black
                text = "حقيبة **الأسود الملكي** هي مرادف الأناقة الصامتة الخالدة. ننصحكِ بتنسيقها مع معطف خندق بيج طويل (Trench Coat)، وإكسسوارات ذهبية عيار 18، وقميص من الكتان الأبيض النظيف لتعطي طابعاً ملكياً بامتياز.";
                swatchesHtml = `
                    <div class="swatches-row">
                        <div class="swatch-mini" style="background-color: #D2B48C;" title="بيج خندقي"></div>
                        <div class="swatch-mini" style="background-color: #FFFFFF;" title="أبيض ناصع"></div>
                        <div class="swatch-mini" style="background-color: #C5A059;" title="ذهبي مطفي"></div>
                    </div>
                `;
                break;
            case '#E6D8D2': // Luxury Nude
                text = "درجة **النيود الساتان** تعكس هدوءً نبيلاً وأناقة عصرية هادئة. ننصحكِ بمطابقتها مع قطع صوف مخملية باللون الأخضر الزمردي أو البني الكستنائي الداكن، مع مجوهرات اللؤلؤ ووشاح كريمي ناعم.";
                swatchesHtml = `
                    <div class="swatches-row">
                        <div class="swatch-mini" style="background-color: #0B251E;" title="أخضر زمردي"></div>
                        <div class="swatch-mini" style="background-color: #5C4033;" title="بني كستنائي"></div>
                        <div class="swatch-mini" style="background-color: #FFFDD0;" title="كريمي دافئ"></div>
                    </div>
                `;
                break;
            case '#0B251E': // Emerald Green
                text = "حقيبة **الأخضر الزمردي بنقشة جلد التمساح** تمنحكِ حضوراً جريئاً ونخبوياً جداً. نقترح تنسيقها مع سترة مخملية بلون الأحمر القرمزي الداكن، أو طقم كامل من الساتان الأسود الفخم وإكسسوارات ذهبية.";
                swatchesHtml = `
                    <div class="swatches-row">
                        <div class="swatch-mini" style="background-color: #6B1D1F;" title="أحمر قرمزي"></div>
                        <div class="swatch-mini" style="background-color: #0D0D0D;" title="أسود كلاسيكي"></div>
                        <div class="swatch-mini" style="background-color: #C5A059;" title="ذهبي مطفي"></div>
                    </div>
                `;
                break;
            case '#6b1d1f': // Crimson Red
                text = "درجة **الأحمر القرمزي المخملي** ترمز للشغف والقوة البصرية. تنسجم بشكل ساحر مع فستان حريري باللون الأبيض العاجي الراقي، أو بليزر شيك باللون الرمادي الداكن وساعة يد معدنية ذهبية.";
                swatchesHtml = `
                    <div class="swatches-row">
                        <div class="swatch-mini" style="background-color: #F2F0EA;" title="أبيض عاجي"></div>
                        <div class="swatch-mini" style="background-color: #4A4A4A;" title="رمادي داكن"></div>
                        <div class="swatch-mini" style="background-color: #FFE57F;" title="ذهبي مصقول"></div>
                    </div>
                `;
                break;
            case '#F2F0EA': // Ivory White
                text = "حقيبة **الأبيض العاجي** هي لوحة فنية نقية تعبر عن النقاء والرفاهية الصامتة. ننصحكِ بتنسيقها مع سترة تويد زرقاء داكنة (Royal Navy Tweed)، وبنطلون جينز داكن فاخر، مع لمسة كلاسيكية فضية.";
                swatchesHtml = `
                    <div class="swatches-row">
                        <div class="swatch-mini" style="background-color: #1A365D;" title="كحلي ملكي"></div>
                        <div class="swatch-mini" style="background-color: #E6D8D2;" title="نيود بيج"></div>
                        <div class="swatch-mini" style="background-color: #CCCCCC;" title="فضي مصقول"></div>
                    </div>
                `;
                break;
        }
        
        stylistText.innerHTML = text;
        stylistSwatches.innerHTML = `<span class="stylist-swatch-label">الألوان المقترحة للملابس:</span>` + swatchesHtml;
    }
    
    // Bind dynamic recommendations on color changes
    colorButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            updateStylistRecommendations();
            
            // Also update exterior casing layers on all SVGs!
            document.getElementById('bagBodySide').setAttribute('fill', config.color);
            document.getElementById('bagBodyInt').setAttribute('fill', config.color);
            
            document.getElementById('bagHandleSide').setAttribute('stroke', config.color);
            document.getElementById('bagHandleIntLeft').setAttribute('stroke', config.color);
            document.getElementById('bagHandleIntRight').setAttribute('stroke', config.color);
            
            updateStitchingContrast();
        });
    });

    // Texture changes sync across all angle SVGs
    textureButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const crocLayers = [bagTextureCroc, document.getElementById('bagTextureCrocSide'), document.getElementById('bagTextureCrocInt')];
            const suedeLayers = [bagTextureSuede, document.getElementById('bagTextureSuedeSide'), document.getElementById('bagTextureSuedeInt')];
            
            crocLayers.forEach(el => { if (el) el.style.display = (config.texture === 'croc' ? 'block' : 'none'); });
            suedeLayers.forEach(el => { if (el) el.style.display = (config.texture === 'suede' ? 'block' : 'none'); });
        });
    });

    // Call update once on start
    updateStylistRecommendations();

    // ==========================================================================
    // 9. Custom luxury cursor logic (Desktop only)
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
        
        const updateCursor = () => {
            cursorX += (mouseX - cursorX) * 0.15;
            cursorY += (mouseY - cursorY) * 0.15;
            
            dotX += (mouseX - dotX) * 0.35;
            dotY += (mouseY - dotY) * 0.35;
            
            cursor.style.left = `${cursorX}px`;
            cursor.style.top = `${cursorY}px`;
            
            cursorDot.style.left = `${dotX}px`;
            cursorDot.style.top = `${dotY}px`;
            
            requestAnimationFrame(updateCursor);
        };
        requestAnimationFrame(updateCursor);
        
        const interactiveElements = document.querySelectorAll('a, button, input, .color-option-btn, .texture-option-btn, .metal-option-btn, .swatch-item, .angle-tab-btn, .lining-option-btn');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hovered');
                cursorDot.classList.add('hovered');
                playLuxurySound(550, 'sine', 0.05, 0.015);
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hovered');
                cursorDot.classList.remove('hovered');
            });
        });
    }

    // ==========================================================================
    // 10. Scroll Reveal Animations (IntersectionObserver)
    // ==========================================================================
    const revealTargets = document.querySelectorAll('.bento-card, .catalog-card, .customizer-preview-panel, .customizer-controls-panel, .story-container, .section-header, .lookbook-card, .craft-step');
    revealTargets.forEach(target => {
        target.classList.add('reveal-fade');
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-fade', 'active');
                observer.unobserve(entry.target);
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
    // 11. Interactive Parallax Depth & Metallic Light Reflection System
    // ==========================================================================
    const canvasContainer = document.getElementById('bagCanvasContainer');
    
    if (canvasContainer) {
        const bagSvgs = [handbagSvg, handbagSvgSide, handbagSvgInterior];
        
        const goldGrad = document.getElementById('metal-gold');
        const silverGrad = document.getElementById('metal-silver');
        const gunmetalGrad = document.getElementById('metal-gunmetal');
        
        canvasContainer.addEventListener('mousemove', (e) => {
            const rect = canvasContainer.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const normX = (x / rect.width) - 0.5;
            const normY = (y / rect.height) - 0.5;
            
            const maxTilt = 12;
            const tiltX = -normY * maxTilt;
            const tiltY = normX * maxTilt;
            
            bagSvgs.forEach(svg => {
                if (svg && svg.style.display !== 'none') {
                    svg.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.01)`;
                    svg.style.transition = 'transform 0.1s ease';
                }
            });
            
            // Lock Parallax reflection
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
        
        canvasContainer.addEventListener('mouseleave', () => {
            bagSvgs.forEach(svg => {
                if (svg) {
                    svg.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
                    svg.style.transition = 'transform 0.8s cubic-bezier(0.25, 0.8, 0.25, 1)';
                }
            });
            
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

    // ==========================================================================
    // 12. AR Virtual Try-On Camera and Draggable System
    // ==========================================================================
    const arModal = document.getElementById('arModal');
    const arTryOnBtn = document.getElementById('arTryOnBtn');
    const closeArBtn = document.getElementById('closeArBtn');
    const arVideo = document.getElementById('arVideo');
    const arCameraFallback = document.getElementById('arCameraFallback');
    const arFloatingBag = document.getElementById('arFloatingBag');
    const arBagImg = document.getElementById('arBagImg');
    
    const scaleUpBag = document.getElementById('scaleUpBag');
    const scaleDownBag = document.getElementById('scaleDownBag');
    
    let cameraStream = null;
    let arScale = 1;
    let arPosX = 0, arPosY = 0;
    
    if (arTryOnBtn && arModal) {
        arTryOnBtn.addEventListener('click', () => {
            arModal.style.display = 'flex';
            
            // Set bag image overlay matching current selected customized color
            if (config.color === '#0D0D0D') {
                arBagImg.src = 'assets/vog_black_bag.png';
            } else if (config.color === '#E6D8D2') {
                arBagImg.src = 'assets/vog_nude_bag.png';
            } else if (config.color === '#0B251E') {
                arBagImg.src = 'assets/vog_green_bag.png';
            } else {
                // Fallback to black bag
                arBagImg.src = 'assets/vog_black_bag.png';
            }
            
            // Request camera stream natively (user facing mode)
            if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } })
                    .then(stream => {
                        cameraStream = stream;
                        arVideo.srcObject = stream;
                        arVideo.style.display = 'block';
                        arCameraFallback.style.display = 'none';
                        showToast('تم فتح كاميرا محاكي الواقع المعزز AR بنجاح!');
                    })
                    .catch(err => {
                        console.warn("Camera blocked or error: ", err);
                        // Trigger elegant fallback model image
                        arVideo.style.display = 'none';
                        arCameraFallback.style.display = 'flex';
                    });
            } else {
                arVideo.style.display = 'none';
                arCameraFallback.style.display = 'flex';
            }
        });
        
        closeArBtn.addEventListener('click', () => {
            arModal.style.display = 'none';
            // Stop camera stream tracks to safely close device camera hardware
            if (cameraStream) {
                cameraStream.getTracks().forEach(track => track.stop());
                cameraStream = null;
            }
            arVideo.srcObject = null;
        });
        
        // Draggable Overlay setup
        let isDragging = false;
        let startX = 0, startY = 0;
        
        // Touch events
        arFloatingBag.addEventListener('touchstart', (e) => {
            isDragging = true;
            startX = e.touches[0].clientX - arPosX;
            startY = e.touches[0].clientY - arPosY;
        });
        arFloatingBag.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            arPosX = e.touches[0].clientX - startX;
            arPosY = e.touches[0].clientY - startY;
            updateArTransform();
        });
        arFloatingBag.addEventListener('touchend', () => isDragging = false);
        
        // Mouse events
        arFloatingBag.addEventListener('mousedown', (e) => {
            isDragging = true;
            startX = e.clientX - arPosX;
            startY = e.clientY - arPosY;
        });
        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            arPosX = e.clientX - startX;
            arPosY = e.clientY - startY;
            updateArTransform();
        });
        window.addEventListener('mouseup', () => isDragging = false);
        
        // Scaling functions
        scaleUpBag.addEventListener('click', (e) => {
            e.stopPropagation();
            arScale += 0.08;
            updateArTransform();
        });
        scaleDownBag.addEventListener('click', (e) => {
            e.stopPropagation();
            if (arScale > 0.4) {
                arScale -= 0.08;
                updateArTransform();
            }
        });
        
        function updateArTransform() {
            arFloatingBag.style.transform = `translate3d(${arPosX}px, ${arPosY}px, 0) scale(${arScale})`;
        }
    }
});
