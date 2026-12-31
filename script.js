document.addEventListener('DOMContentLoaded', function () {

    // FUNGSI PINDAH SCENE
    function goToScene(sceneId) {
        document.querySelectorAll('.scene').forEach(scene => {
            scene.classList.remove('active');
        });

        const nextScene = document.getElementById(sceneId);
        if (nextScene) {
            nextScene.classList.add('active');
            nextScene.scrollTop = 0;
        }

        if (sceneId === 'scene-4') {
            resetScene4State();
            setTimeout(() => {
                document.getElementById('proposal-plate')?.classList.add('slide-up');
            }, 250);
        }
    }


    // ==========================================
    // SCENE 1: AMPLOP UNDANGAN & KARTU FINE DINING
    // ==========================================
    const openSealBtn = document.getElementById('open-seal-btn');
    const envelope = document.getElementById('envelope');
    const envelopeStage = document.getElementById('envelope-stage');
    const scene1Header = document.getElementById('scene-1-header');
    const scene1Hint = document.getElementById('scene-1-hint');
    const bgMusic = document.getElementById('bg-music');

    let isOpening = false;

    document.getElementById('scene-1')?.classList.add('active');

    function handleOpenEnvelope(event) {
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }

        if (isOpening) return;
        isOpening = true;

        scene1Header?.classList.add('hide-text');
        scene1Hint?.classList.add('hide-text');

        if (bgMusic) {
            bgMusic.play().catch(() => {});
        }

        envelope?.classList.add('is-open');

        setTimeout(() => {
            envelope?.classList.add('card-rising');
            envelopeStage?.classList.add('shifted-down');
        }, 250);

        setTimeout(() => {
            envelope?.classList.add('card-in-front');
        }, 850);

        setTimeout(() => {
            goToScene('scene-2');
        }, 4500);
    }

    if (openSealBtn) {
        openSealBtn.addEventListener('click', handleOpenEnvelope);
        openSealBtn.addEventListener('pointerup', handleOpenEnvelope);
    }


    // ==========================================
    // SCENE 2: 5 POLAROID FOTO BERTUMPUK
    // ==========================================
    const polaroids = document.querySelectorAll('.polaroid');
    const prevBtn = document.getElementById('prev-photo');
    const nextBtn = document.getElementById('next-photo');
    const counter = document.getElementById('photo-counter');
    const dots = document.querySelectorAll('#photo-dots .dot');
    const scene3Btn = document.getElementById('to-scene-3');

    let currentPhoto = 0;
    const visited = new Set([0]);

    function renderPolaroids() {
        const total = polaroids.length;

        polaroids.forEach((card, index) => {
            card.className = 'polaroid';

            if (index === currentPhoto) {
                card.classList.add('active');
            } else if (index === currentPhoto + 1) {
                card.classList.add('stack-next');
            } else if (index === currentPhoto + 2) {
                card.classList.add('stack-next-2');
            }
        });

        if (counter) {
            counter.textContent = `${currentPhoto + 1} / ${total}`;
        }

        if (prevBtn) prevBtn.disabled = currentPhoto === 0;
        if (nextBtn) nextBtn.disabled = currentPhoto === total - 1;

        visited.add(currentPhoto);

        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentPhoto);
            dot.classList.toggle('visited', visited.has(index));
        });

        if (visited.size === total && scene3Btn) {
            scene3Btn.classList.add('show');
        }
    }

    nextBtn?.addEventListener('click', () => {
        if (currentPhoto < polaroids.length - 1) {
            currentPhoto++;
            renderPolaroids();
        }
    });

    prevBtn?.addEventListener('click', () => {
        if (currentPhoto > 0) {
            currentPhoto--;
            renderPolaroids();
        }
    });

    scene3Btn?.addEventListener('click', () => {
        goToScene('scene-3');
        startScene3FastStagger();
    });

    renderPolaroids();


    // ==========================================
    // SCENE 3: 100 THINGS WHY I'M IN LOVE WITH YOU
    // ==========================================
    const reasonsList = document.getElementById('reasons-list');
    const scene3Wrapper = document.getElementById('scene-3');
    const scene4Btn = document.getElementById('to-scene-4');

    const baseReasons = [
        "Your kindness toward everyone you meet.",
        "How fiercely loyal you are to the people you care about.",
        "Your honesty, even when the truth is hard to say.",
        "Your sense of humor and how effortlessly you make me laugh.",
        "How passionately you care about the things you love.",
        "Your patience when things don't go according to plan.",
        "Your resilience when life throws challenges your way.",
        "How you always try to see the best in people.",
        "Your curiosity about the world.",
        "How grounded and humble you remain.",
        "Your thoughtfulness in remembering small details about others.",
        "Your creativity and the unique way you look at things.",
        "How brave you are when stepping outside your comfort zone.",
        "Your work ethic and dedication to your goals.",
        "The way you apologize sincerely when you're wrong.",
        "Your generosity with your time and energy.",
        "How comfortable you are just being yourself.",
        "Your intuition and emotional intelligence.",
        "How protective you are of the people you love.",
        "Your optimism on days when everything feels heavy.",
        "How safe and at peace I feel whenever I'm with you.",
        "The way you actually listen when I need to vent, without judging.",
        "Late-night conversations that last for hours.",
        "Your playlists and taste in music.",
        "How you make ordinary days feel special.",
        "The way you make me want to be a better person.",
        "How natural it feels to call you mine.",
        "Your sense of style and aesthetic.",
        "The fact that you chose me out of everyone else.",
        "Every memory we’ve created together so far.",
        "The excitement I feel thinking about all the moments we still have ahead."
    ];

    const finalReasons = [
        "How grateful I feel every single day that our paths crossed.",
        "Everything you are, everything you've been, and everything you're becoming.",
        "Simply because you are you—and there is no one else I'd rather love."
    ];

    function build100Reasons() {
        if (!reasonsList || reasonsList.children.length > 0) return;

        for (let i = 1; i <= 100; i++) {
            const card = document.createElement('div');
            card.className = 'reason-card';
            let phrase;

            if (i <= 97) {
                phrase = baseReasons[(i - 1) % baseReasons.length];
            } else {
                phrase = finalReasons[i - 98];
            }

            const numLabel = String(i).padStart(2, '0');

            card.innerHTML = `
                <span class="reason-number">${numLabel}.</span>
                <p class="reason-text">${phrase}</p>
            `;

            reasonsList.appendChild(card);
        }
    }

    let staggerTimer = null;

    function revealVisibleAndUpcomingCards() {
        const cards = Array.from(document.querySelectorAll('.reason-card'));
        const pending = cards.filter(card => !card.classList.contains('pop-in'));
        if (!pending.length) return;

        clearInterval(staggerTimer);
        let idx = 0;

        staggerTimer = setInterval(() => {
            if (idx >= pending.length) {
                clearInterval(staggerTimer);
                return;
            }
            pending[idx].classList.add('pop-in');
            idx++;
        }, 45);
    }

    function startScene3FastStagger() {
        build100Reasons();
        revealVisibleAndUpcomingCards();
    }

    build100Reasons();

    scene3Wrapper?.addEventListener('scroll', () => {
        if (scene3Wrapper.classList.contains('active')) {
            revealVisibleAndUpcomingCards();
        }
    }, { passive: true });

    scene4Btn?.addEventListener('click', () => {
        goToScene('scene-4');
    });


    // ==========================================
    // SCENE 4: CORET JAWABAN DI PIRING (KLIK & GESER)
    // ==========================================
    const choiceYes = document.getElementById('choice-yes');
    const choiceNo = document.getElementById('choice-no');
    const toScene5Btn = document.getElementById('to-scene-5');

    let choiceLocked = false;

    function resetScene4State() {
        choiceLocked = false;
        choiceYes?.classList.remove('crossed');
        choiceNo?.classList.remove('crossed');
        toScene5Btn?.classList.remove('show');
    }

    function triggerStrikeYes() {
        if (choiceLocked || !choiceYes) return;
        choiceLocked = true;

        choiceYes.classList.add('crossed');

        setTimeout(() => {
            goToScene('scene-its-okay');
        }, 900);
    }

    function triggerStrikeNo() {
        if (choiceLocked || !choiceNo) return;
        choiceLocked = true;

        choiceNo.classList.add('crossed');

        setTimeout(() => {
            if (toScene5Btn) {
                toScene5Btn.classList.add('show');
            }
        }, 1450);
    }

    function attachStrikeInteraction(element, onStrike) {
        if (!element) return;

        let startX = null;
        let struckBySwipe = false;

        element.addEventListener('pointerdown', (e) => {
            if (choiceLocked) return;
            startX = e.clientX;
            struckBySwipe = false;
        });

        element.addEventListener('pointermove', (e) => {
            if (choiceLocked || startX === null || struckBySwipe) return;
            if (Math.abs(e.clientX - startX) >= 14) {
                struckBySwipe = true;
                onStrike();
            }
        });

        element.addEventListener('pointerup', () => {
            startX = null;
        });

        element.addEventListener('pointercancel', () => {
            startX = null;
        });

        element.addEventListener('click', () => {
            if (!struckBySwipe) {
                onStrike();
            }
        });
    }

    attachStrikeInteraction(choiceYes, triggerStrikeYes);
    attachStrikeInteraction(choiceNo, triggerStrikeNo);

    if (toScene5Btn) {
        toScene5Btn.addEventListener('click', () => {
            goToScene('scene-5');
        });
    }


    // ==========================================
    // SCENE 5: BUKET & SURAT
    // ==========================================
    const bouquetNote = document.getElementById('bouquet-note');
    const letterModal = document.getElementById('letter-modal');
    const todayDateEl = document.getElementById('today-date');
    const replyBtn = document.getElementById('reply-btn');

    if (todayDateEl) {
        todayDateEl.textContent = '1.1.2027';
    }

    bouquetNote?.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        letterModal?.classList.remove('hidden');
    });

    letterModal?.addEventListener('click', (event) => {
        if (event.target === letterModal) {
            letterModal.classList.add('hidden');
        }
    });

    replyBtn?.addEventListener('click', () => {
        const message = encodeURIComponent("I opened the bouquet and the note — yes, I'd love to!");
        window.open(`https://t.me/coloumd?text=${message}`, '_blank');
    });

});