(() => {
  'use strict';

  // --- Ambient Christmas sky: lightweight canvas snowfall + stars ---
  const sky = document.getElementById('night-sky');
  const skyContext = sky.getContext('2d');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let skyWidth = 0;
  let skyHeight = 0;
  let snowflakes = [];
  let stars = [];

  function resizeSky() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    skyWidth = window.innerWidth;
    skyHeight = window.innerHeight;
    sky.width = Math.floor(skyWidth * pixelRatio);
    sky.height = Math.floor(skyHeight * pixelRatio);
    skyContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const snowCount = Math.min(72, Math.max(28, Math.floor(skyWidth / 5)));
    snowflakes = Array.from({ length: snowCount }, () => ({
      x: Math.random() * skyWidth,
      y: Math.random() * skyHeight,
      radius: Math.random() * 1.65 + 0.45,
      speed: Math.random() * 0.48 + 0.18,
      drift: (Math.random() - 0.5) * 0.28,
      opacity: Math.random() * 0.48 + 0.2
    }));
    stars = Array.from({ length: Math.min(75, Math.max(35, Math.floor(skyWidth / 5))) }, () => ({
      x: Math.random() * skyWidth,
      y: Math.random() * skyHeight * 0.83,
      radius: Math.random() * 1.1 + 0.25,
      phase: Math.random() * Math.PI * 2
    }));
  }

  function drawSky(time = 0) {
    skyContext.clearRect(0, 0, skyWidth, skyHeight);
    stars.forEach((star) => {
      const opacity = reducedMotion ? 0.55 : 0.22 + (Math.sin(time * 0.001 + star.phase) + 1) * 0.2;
      skyContext.beginPath();
      skyContext.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      skyContext.fillStyle = `rgba(247, 232, 204, ${opacity})`;
      skyContext.fill();
    });

    snowflakes.forEach((flake) => {
      skyContext.beginPath();
      skyContext.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      skyContext.fillStyle = `rgba(255, 249, 239, ${flake.opacity})`;
      skyContext.fill();
      if (!reducedMotion) {
        flake.y += flake.speed;
        flake.x += flake.drift + Math.sin(time * 0.0006 + flake.y * 0.012) * 0.16;
      }
      if (flake.y > skyHeight + 5) { flake.y = -5; flake.x = Math.random() * skyWidth; }
      if (flake.x < -5) flake.x = skyWidth + 5;
      if (flake.x > skyWidth + 5) flake.x = -5;
    });

    if (!reducedMotion) window.requestAnimationFrame(drawSky);
  }

  window.addEventListener('resize', resizeSky, { passive: true });
  resizeSky();
  drawSky();

  // --- Screen navigation ---
  const welcomeScreen = document.getElementById('welcome-screen');
  const giftRoom = document.getElementById('gift-room');
  const enterButton = document.getElementById('enter-button');
  const backButton = document.getElementById('back-to-welcome');

  function showScreen(screenToShow, screenToHide) {
    screenToHide.classList.remove('is-active');
    screenToHide.hidden = true;
    screenToShow.hidden = false;
    screenToShow.classList.add('is-active');
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  enterButton.addEventListener('click', () => showScreen(giftRoom, welcomeScreen));
  backButton.addEventListener('click', () => showScreen(welcomeScreen, giftRoom));

  // --- Gift content. Approved original assets are linked without editing them. ---
  const beginningPath = 'assets/images/our-beginning/';
  const memoriesPath = 'assets/images/little-memories/';
  const gifts = {
    beginning: {
      icon: '🕯️', title: 'Our Beginning',
      description: 'Every story has a first page. This one deserves to be kept carefully.',
      items: [
        { type: 'heading', title: 'Our Matching DP Journey', note: 'Three moments, in the confirmed order.' },
        { type: 'photo', src: beginningPath + 'file_0000000017a88211b816ee3709379601.png', alt: 'First matching profile picture, pink and blue split artwork', title: 'Our first matching DP', note: 'P1 · First in the journey', wide: true },
        { type: 'photo', src: beginningPath + 'file_000000003a2c8211ad1b424a657ca45f.png', alt: 'Matching chibi illustration of two characters hugging', title: 'Our second matching DP', note: 'P2 · Chibi matching artwork', wide: true },
        { type: 'photo', src: beginningPath + 'file_00000000ef288211b1fe53cf9c9e7b48.png', alt: 'Matching anime artwork with two characters wearing Santa hats', title: 'Our third matching DP', note: 'P3 · Santa-hat matching artwork', wide: true },
        { type: 'heading', title: 'The Accidental First Confession', note: 'A special chat memory.' },
        { type: 'photo', src: beginningPath + 'Screenshot_20261217-194000.png', alt: 'Chat screenshot shared as the accidental first confession memory', title: 'That little chat', note: 'S7 · Original screenshot', wide: true },
        { type: 'heading', title: 'The Day We Became Us', note: '27 October 2026' },
        { type: 'photo', src: beginningPath + 'Screenshot_20261027-003144.png', alt: 'First part of the chat from 27 October 2026', title: 'The conversation · Part 1', note: 'S12 · Original screenshot', wide: true },
        { type: 'photo', src: beginningPath + 'Screenshot_20261027-003149.png', alt: 'Continuation of the chat from 27 October 2026', title: 'The conversation · Part 2', note: 'S13 · Continuation screenshot', wide: true },
        { type: 'note', text: 'The screenshots are shown in their original form. No chat text or dates have been added to the images.' }
      ]
    },
    memories: {
      icon: '📖', title: 'Little Memories',
      description: 'Some moments deserve a page of their own.',
      items: [
        { type: 'heading', title: "Sneha's Portraits" },
        { type: 'photo', src: memoriesPath + '1797544520590.jpg', alt: 'Portrait of Sneha with bangles and her wrist near her face', title: "Sneha's portrait", note: 'S4', portrait: true, layoutClass: 'memory-photo--portrait-feature' },
        { type: 'photo', src: memoriesPath + 'IMG_20261217_232645_336_2~2.jpg', alt: 'Close-up selfie with a puppy filter', title: 'A little puppy-filter selfie', note: 'S5', layoutClass: 'memory-photo--portrait-side' },
        { type: 'photo', src: memoriesPath + 'IMG_20261217_232646_166_4~2.jpg', alt: 'Smiling portrait in a patterned outfit beside a bookshelf', title: 'A warm smile', note: 'S6', layoutClass: 'memory-photo--portrait-side' },
        { type: 'heading', title: 'Little Churi Memory' },
        { type: 'photo', src: memoriesPath + 'IMG_20260913_173539_307.jpg', alt: 'Stack of colourful bangles worn on a wrist', title: 'Churi photo · 1', note: 'S8 · First view', portrait: true },
        { type: 'photo', src: memoriesPath + 'IMG_20260913_173539_310_1.jpg', alt: 'Hand holding a stack of colourful bangles', title: 'Churi photo · 2', note: 'S9 · Second view', portrait: true },
        { type: 'heading', title: 'Little Moments' },
        { type: 'photo', src: memoriesPath + 'IMG_20261114_192801_504.jpg', alt: 'Hand holding pale purple flowers outdoors', title: 'Flowers from the village visit', note: 'S11', layoutClass: 'memory-photo--centered' },
        { type: 'heading', title: 'Birthday Memory' },
        { type: 'photo', src: memoriesPath + 'IMG_20260913_185617_818.jpg', alt: 'Birthday cake with Happy Birthday Sneha written on it', title: 'Happy Birthday Sneha!', note: 'S10', layoutClass: 'memory-photo--centered' }
      ]
    },
    kitty: {
      icon: '🐈', title: 'Our Little Kitty',
      description: 'A tiny corner reserved for a very important future roommate.',
      items: [
        { type: 'illustration', src: 'assets/images/illustrations/our-little-kitty.webp', alt: 'A fluffy pure-white kitten sitting on a knitted blanket beneath a starry night sky', title: 'A little future roommate', note: 'A tiny white friend, waiting in this little corner of our world.' },
        { type: 'note', text: 'A little daydream about a future kitty. No name or real-life details have been assumed.' }
      ]
    },
    world: {
      icon: '✨', title: 'Our Little World',
      description: 'A little collection of the things you love.',
      items: [
        { type: 'world-tile', icon: '🐈', title: 'Cats & kittens', note: 'Tiny paws and soft little meows.' },
        { type: 'world-tile', icon: '🦊', title: 'Foxes', note: 'A little fox-shaped corner.' },
        { type: 'world-tile', icon: '🤖', title: 'Doraemon', note: 'A favourite from your little world.' },
        { type: 'world-tile', icon: '🐞', title: 'Miraculous', note: 'A little spot for the series you like.' },
        { type: 'icecream', icon: '🍦', title: 'Ice cream', note: 'A sweet little favourite.', detail: 'A little scoop of happiness, just like this tiny corner of your world.' },
        { type: 'world-tile', icon: '📔', title: 'Diary writing', note: 'A quiet place for thoughts and pages.' },
        { type: 'note', text: 'These are the favourites already confirmed for this project. More can be added only when you confirm them.' },
        { type: 'secret-kiss' }
      ]
    },
    someday: {
      icon: '🌙', title: 'Someday, Together',
      description: 'Four little scenes saved for a someday.',
      items: [
        { type: 'world-tile', wide: true, image: 'assets/images/illustrations/someday/rooftop-swing.webp', alt: 'Two anonymous characters on a wooden rooftop swing beneath a moonlit, starry sky, with a pure-white kitten nearby', title: 'The rooftop swing under the stars', note: 'A wooden swing, moonlight and your kitty beside you.', variant: 'scene' },
        { type: 'world-tile', image: 'assets/images/illustrations/someday/rain-walk.webp', alt: 'Two anonymous characters walking together beneath an umbrella on a softly lit rainy street', title: 'A walk in the rain', note: 'A simple rainy-day walk.', variant: 'scene' },
        { type: 'world-tile', image: 'assets/images/illustrations/someday/bengali-celebration.webp', alt: 'A Bengali Pohela Boishakh celebration with traditional clothing, decorations and a pure-white kitten', title: 'Bengali celebrations', note: 'A celebration in traditional clothes.', variant: 'scene' },
        { type: 'world-tile', wide: true, image: 'assets/images/illustrations/someday/stargazing.webp', alt: 'Two anonymous characters and a pure-white kitten looking at a star-filled night sky', title: 'Watching the stars', note: 'A quiet night of stargazing.', variant: 'scene' }
      ]
    },
    promise: {
      icon: '💌', title: 'A Promise',
      description: 'You opened every other little door. This final page is ready for your letter.',
      items: [
        { type: 'promise-letter' },
        { type: 'make-wish' }
      ]
    }
  };

  // --- Gift dialog + unlock logic ---
  const giftDialog = document.getElementById('gift-dialog');
  const dialogClose = document.getElementById('dialog-close');
  const dialogDone = document.getElementById('dialog-done');
  const dialogIcon = document.getElementById('dialog-icon');
  const dialogTitle = document.getElementById('dialog-title');
  const dialogDescription = document.getElementById('dialog-description');
  const dialogContent = document.getElementById('dialog-content');
  const progressLabel = document.getElementById('progress-label');
  const progressBar = document.getElementById('progress-bar');
  const progressFill = document.getElementById('progress-fill');
  const promiseCard = document.getElementById('promise-card');
  const promiseDescription = document.getElementById('promise-description');
  const lockIndicator = document.getElementById('lock-indicator');
  const openedGifts = new Set();
  let lastFocusedElement = null;

  function createGiftItem(item) {
    if (item.type === 'heading') {
      const heading = document.createElement('div');
      heading.className = 'memory-section-heading';
      const title = document.createElement('strong');
      title.textContent = item.title;
      heading.append(title);
      if (item.note) {
        const note = document.createElement('small');
        note.textContent = item.note;
        heading.append(note);
      }
      return heading;
    }

    if (item.type === 'photo') {
      const figure = document.createElement('figure');
      figure.className = `memory-photo${item.wide ? ' memory-photo--wide' : ''}${item.portrait ? ' memory-photo--portrait' : ''}${item.layoutClass ? ` ${item.layoutClass}` : ''}${item.src ? '' : ' memory-photo--placeholder'}`;
      if (item.src) {
        const image = document.createElement('img');
        image.src = item.src;
        image.alt = item.alt || item.title || 'A saved memory';
        image.loading = 'lazy';
        image.decoding = 'async';
        figure.append(image);
      } else {
        const placeholder = document.createElement('div');
        placeholder.className = 'memory-photo-empty';
        placeholder.textContent = 'Illustration coming later';
        figure.append(placeholder);
      }
      const caption = document.createElement('figcaption');
      const title = document.createElement('strong');
      title.textContent = item.title || '';
      const note = document.createElement('small');
      note.textContent = item.note || '';
      caption.append(title, note);
      figure.append(caption);
      return figure;
    }

    if (item.type === 'illustration') {
      const figure = document.createElement('figure');
      figure.className = 'memory-photo memory-photo--wide illustration-card';
      const image = document.createElement('img');
      image.src = item.src;
      image.alt = item.alt || item.title || 'A little illustration';
      image.loading = 'lazy';
      image.decoding = 'async';
      const caption = document.createElement('figcaption');
      const title = document.createElement('strong');
      title.textContent = item.title || '';
      const note = document.createElement('small');
      note.textContent = item.note || '';
      caption.append(title, note);
      figure.append(image, caption);
      return figure;
    }

    if (item.type === 'icecream') {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'world-tile world-tile--interactive world-tile--icecream';
      tile.setAttribute('aria-expanded', 'false');
      tile.innerHTML = `<span class="world-tile-icon icecream-scoop" aria-hidden="true">${item.icon}<span class="scoop-sparkles">✦</span></span><span class="world-tile-copy"><strong>${item.title}</strong><small>${item.note}</small><span class="icecream-detail" hidden>${item.detail}</span><span class="tile-hint">Tap for a little surprise ✧</span></span>`;
      tile.addEventListener('click', () => {
        const expanded = tile.getAttribute('aria-expanded') !== 'true';
        tile.setAttribute('aria-expanded', String(expanded));
        tile.querySelector('.icecream-detail').hidden = !expanded;
        tile.classList.toggle('is-expanded', expanded);
        tile.classList.remove('icecream-pop');
        if (expanded && !reducedMotion) {
          void tile.offsetWidth;
          tile.classList.add('icecream-pop');
          window.setTimeout(() => tile.classList.remove('icecream-pop'), 850);
        }
      });
      return tile;
    }

    if (item.type === 'promise-letter') {
      const letter = document.createElement('article');
      letter.className = 'promise-letter';
      letter.innerHTML = `<p class="promise-greeting">Jaanuuu,</p>
        <p>I have one promise for you, and I want you to remember it no matter what happens.</p>
        <p>Life e joto problem ashuk na keno, no matter how difficult things get, ami prottek baar tomakei choose korbo. Tumi jotoi rag koro, jotoi mistakes koro, even jokhon tumi nijer best version e thakbe na, ami tomar pashe thakbo. Tumi jokhon comfort chaibe, ami tomake comfort korbo. Ami chai na tumi kokhono feel koro je tomar difficult moments er jonno tomake eka hoye jete hobe. I'll stay, I'll choose you, and I'll keep choosing you.</p>
        <p>I imagine our future as two people who never stop choosing each other. Amra shob kichu eksathe face korbo, prottekta problem eksathe solve korbo, notun notun memories create korbo, and life er shundor theke shuru kore difficult moments porjonto shob kichu share korbo. I don't want anyone or anything to come between us. I want it to be us, always choosing each other.</p>
        <p>And jaan, ekhane je shob kichu dekhiyechi, these little things are honestly just 1% of what I want to experience with you. I have so many more places to see, memories to make, silly moments to share, dreams to chase and little adventures to experience with you. I want a whole lifetime of those moments. I want to keep you close, make you happy and give you countless reasons to smile.</p>
        <p>I wish I could take away every memory of the times you were treated badly, every moment that made you feel unworthy of love, and every hurt you've had to carry. I want you to have the chance to start a new chapter, one where you get to feel genuinely loved, appreciated and happy. I want to stand beside you while you fulfil every unfulfilled dream, support every little thing your heart wishes for, and protect that precious inner child of yours. Honestly, tomar oi little inner child ta amar favourite part of you, and I hope you never feel like you have to hide that side of yourself with me.</p>
        <p>And can I tell you something? Your smile is genuinely one of the most beautiful things about you. I don't think you realise how special it is. Tomar oi shundor smile ta dekhle amar mone hoy duniya ta ektu beshi beautiful hoye gelo. Your face lights up in a way that words can barely explain, and if I could, I'd give you a million little reasons to smile every single day. You're beautiful in ways you probably don't even notice, and I hope you never forget how special you are to me.</p>
        <p>I want you to always feel loved, safe, special and comfortable with me. Tumi jeno amar kache nijer shob feelings express korte paro, nijer moto thakte paro, childish hote paro, silly hote paro, and never feel like you need to pretend to be someone else. Whatever happens between us, I'll always want you to feel that you're loved and that you matter.</p>
        <p>I don't know exactly what every day of our future will look like, but I know what I want. I want to experience as much of life as possible with you. I want to keep choosing you through every season, every change and every challenge. I want to make you happy, protect your happiness, fulfil dreams alongside you and love you for the rest of my life.</p>
        <p class="promise-final">I'll choose you in the difficult days, in the happy days, in the quiet moments and in every version of our future. Ami tomake shudhu ajker jonno choose korini, I want to keep choosing you for as long as I live.</p>
        <p>Until my very last breath, you'll always have a special place in my heart.</p>
        <p class="promise-signoff">I promise, jaanuuu. It's you. Always you. ♡</p>`;
      return letter;
    }

    if (item.type === 'make-wish') {
      const wrap = document.createElement('section');
      wrap.className = 'make-wish';
      wrap.innerHTML = '<div class="wish-star" aria-hidden="true">✦</div><p class="eyebrow">ONE LAST LITTLE THING</p><h3>Make a Wish</h3><p>Close your eyes for a moment, make a little wish, and let this tiny star carry it into the Christmas night.</p><label class="wish-label" for="private-wish">You can write your wish here, if you like</label><textarea class="wish-input" id="private-wish" maxlength="240" rows="2" placeholder="A little wish for the stars…"></textarea><p class="wish-privacy">Your wish stays on this page. It is not saved or sent anywhere.</p><button class="wish-button" type="button">Make a wish ✧</button><p class="wish-result" aria-live="polite" hidden>Your wish is yours to keep. May this little Christmas night bring you warmth, happiness and beautiful tomorrows. 🎄</p>';
      const button = wrap.querySelector('.wish-button');
      button.addEventListener('click', () => {
        if (button.disabled) return;
        button.disabled = true;
        button.textContent = 'A wish for the stars ✦';
        wrap.classList.add('wish-made');
        wrap.querySelector('.wish-result').hidden = false;
      });
      return wrap;
    }

    if (item.type === 'secret-kiss') {
      const wrap = document.createElement('div');
      wrap.className = 'secret-kiss-wrap';
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'secret-kiss-trigger';
      trigger.setAttribute('aria-label', 'Open a tiny hidden surprise');
      trigger.textContent = '♡';
      const reveal = document.createElement('div');
      reveal.className = 'secret-kiss-reveal';
      reveal.hidden = true;
      reveal.innerHTML = '<span class="kiss-sparkle" aria-hidden="true">✧</span><strong>A Little Kiss</strong><span class="kiss-hearts" aria-hidden="true">♡ ♡</span><img class="kiss-artwork" src="assets/images/illustrations/hidden/a-little-kiss.webp" alt="A gentle, wholesome illustrated cheek-kiss moment beneath the stars" loading="lazy" decoding="async"><p>A tiny little moment, tucked away just for this surprise. 🎀</p>';
      trigger.addEventListener('click', () => {
        reveal.hidden = !reveal.hidden;
        trigger.setAttribute('aria-expanded', String(!reveal.hidden));
      });
      wrap.append(trigger, reveal);
      return wrap;
    }

    if (item.type === 'world-tile') {
      const tile = document.createElement('article');
      tile.className = `world-tile${item.wide ? ' world-tile--wide' : ''}${item.variant ? ` world-tile--${item.variant}` : ''}`;
      if (item.image) {
        const image = document.createElement('img');
        image.className = 'world-tile-artwork';
        image.src = item.image;
        image.alt = item.alt || item.title || 'A little illustrated dream';
        image.loading = 'lazy';
        image.decoding = 'async';
        tile.append(image);
      } else {
        const icon = document.createElement('span');
        icon.className = 'world-tile-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = item.icon || '✧';
        tile.append(icon);
      }
      const copy = document.createElement('div');
      copy.className = 'world-tile-copy';
      const title = document.createElement('strong');
      title.textContent = item.title || '';
      const note = document.createElement('small');
      note.textContent = item.note || '';
      copy.append(title, note);
      tile.append(copy);
      return tile;
    }

    const note = document.createElement('div');
    note.className = 'placeholder-note';
    note.textContent = item.text;
    return note;
  }

  function updateProgress() {
    const count = openedGifts.size;
    progressLabel.textContent = `${count} of 6 gifts opened`;
    progressFill.style.width = `${(count / 6) * 100}%`;
    progressBar.setAttribute('aria-valuenow', String(count));

    document.querySelectorAll('.gift-card[data-gift]').forEach((card) => {
      if (openedGifts.has(card.dataset.gift)) card.classList.add('is-opened');
    });

    // The promise is the sixth gift, so it unlocks after the other five are opened.
    const unlocked = ['beginning', 'memories', 'kitty', 'world', 'someday'].every((key) => openedGifts.has(key));
    promiseCard.disabled = !unlocked;
    promiseCard.setAttribute('aria-disabled', String(!unlocked));
    promiseCard.classList.toggle('gift-card--locked', !unlocked);
    promiseCard.classList.toggle('gift-card--unlocked', unlocked);
    promiseDescription.textContent = unlocked ? 'Your final page is ready' : 'Locked until the other five gifts are opened';
    lockIndicator.textContent = unlocked ? '✧' : '🔒';
  }

  function openGift(giftKey, triggerElement) {
    const gift = gifts[giftKey];
    if (!gift || (giftKey === 'promise' && promiseCard.disabled)) return;

    lastFocusedElement = triggerElement;
    dialogIcon.textContent = gift.icon;
    dialogTitle.textContent = gift.title;
    dialogDescription.textContent = gift.description;
    dialogContent.replaceChildren(...gift.items.map(createGiftItem));
    giftDialog.hidden = false;
    giftDialog.setAttribute('aria-hidden', 'false');
    dialogClose.focus();

    if (!openedGifts.has(giftKey)) {
      openedGifts.add(giftKey);
      updateProgress();
    }
  }

  function closeGiftDialog() {
    giftDialog.hidden = true;
    giftDialog.setAttribute('aria-hidden', 'true');
    if (lastFocusedElement && document.contains(lastFocusedElement)) lastFocusedElement.focus();
  }

  document.querySelectorAll('.gift-card[data-gift]').forEach((card) => {
    card.addEventListener('click', () => openGift(card.dataset.gift, card));
  });
  dialogClose.addEventListener('click', closeGiftDialog);
  dialogDone.addEventListener('click', closeGiftDialog);
  giftDialog.addEventListener('click', (event) => {
    if (event.target === giftDialog) closeGiftDialog();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !giftDialog.hidden) closeGiftDialog();
  });

  // --- Manual music player: no song loads until the visitor presses Play ---
  const songSelect = document.getElementById('song-select');
  const songPlay = document.getElementById('song-play');
  const songStop = document.getElementById('song-stop');
  const musicFrame = document.getElementById('music-player');
  const musicShell = document.getElementById('music-player-shell');
  const songFallback = document.getElementById('song-fallback-link');
  function loadSelectedSong() {
    const videoId = songSelect.value;
    const option = songSelect.options[songSelect.selectedIndex];
    musicFrame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&playsinline=1&controls=1&rel=0`;
    musicFrame.title = `${option.textContent} on YouTube`;
    songFallback.href = `https://youtu.be/${encodeURIComponent(videoId)}`;
    musicShell.hidden = false;
    songStop.disabled = false;
    songPlay.textContent = '▶ Play selected song again';
  }
  function stopSelectedSong() {
    musicFrame.removeAttribute('src');
    musicShell.hidden = true;
    songStop.disabled = true;
    songPlay.textContent = '▶ Play selected song';
  }
  songPlay.addEventListener('click', loadSelectedSong);
  songStop.addEventListener('click', stopSelectedSong);
  songSelect.addEventListener('change', () => {
    stopSelectedSong();
    const videoId = songSelect.value;
    songFallback.href = `https://youtu.be/${encodeURIComponent(videoId)}`;
  });

  updateProgress();
})();
