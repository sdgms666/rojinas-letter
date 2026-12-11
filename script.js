document.addEventListener("DOMContentLoaded", () => {

    // =================================
    // 1. LETTER TEXT
    // =================================

    const letterText = `سلام روجینا توشولو چطورییی

منم دلم خواست برات نامه بنویسم، ولی چون یکم مسخره میشد اگه مثل تو رو کاغذ مینوشتم برا همین اومدم این کارو کردم که یکم هم تو سوپرایز بشی

موقعی که با هم دوست شدیمو یادت میاد چقد رندوم از چت ناشناس همو پیدا کردیم؟ فکرشو میکردی انقدر صمیمی بشیم با هم که هر موقع میرینی بهم خبر بدی؟ منم فکرشو نمیکردم

یک سال و خورده ای که خورده هاشو خودت جمع کن با هم دوستیم فقط جهت یاد آوری چون نمیدونم دیگه چی باید بنویسم

اندازه تک تک ثانیه هایی که اومدی باهام صحبت کردی دوستت دارم و بابت هر موقعی که منو لوس کردی و قربون صدقم رفتی ازت بیزارم خیلی بد عادت شدم و هی دلم میخواد بیام باهات حرف بزنم 😭😭😭

من به نوروز و عید ایرانیا بیشتر باور دارم ولی بازم برات ی سال میلادی خوشگل ارزو میکنم بری دانشگاه و کلی عشق و حال کنی دکتر بشی که بعدا من مریض بشم بیام پیش خودت نرم پیش ی ننه جنده قالتاق که اندازه شب خواب ننش پول ویزیت میگ، نه ببخشید اشتباه شد وایسا نامه خوشگل بمونه اون تیکه رو اصن نخون

چندم بود امروز به میلادی؟ همون روز برات نوشتم دیگه وسطای دسامبره وایسا ببینم اها خب، ایشالا همیشه به خاطر خوشحال نگه داشتن من تا اخر عمرت خوشحال باشی 😭

ببخشید دیر شد یکم باگ داشت کدش 

نانازیت صادق

12/12/2026`;


    // =================================
    // 2. ELEMENTS
    // =================================

    const envelopeScreen = document.getElementById("envelopeScreen");
    const letterScreen = document.getElementById("letterScreen");

    const startButton = document.getElementById("startButton");
    const envelopeButton = document.getElementById("envelopeButton");

    const letterContent = document.getElementById("letterContent");


    // =================================
    // 3. SCREEN TRANSITION
    // =================================

    function showScreen(screen) {

        document.querySelectorAll(".screen").forEach(item => {
            item.classList.remove("active");
        });

        screen.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    // =================================
    // 4. ENVELOPE OPENING SOUND
    // =================================

    let soundContext;

    function playEnvelopeOpenSound() {
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;

            soundContext ??= new AudioContextClass();
            if (soundContext.state === "suspended") {
                soundContext.resume();
            }

            const ctx = soundContext;
            const startAt = ctx.currentTime;
            const duration = 0.48;

            // Soft filtered noise creates a short paper-rustling sound.
            const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate);
            const samples = buffer.getChannelData(0);

            for (let i = 0; i < samples.length; i++) {
                const progress = i / samples.length;
                const fadeIn = Math.min(progress / 0.08, 1);
                const fadeOut = Math.min((1 - progress) / 0.28, 1);
                samples[i] = (Math.random() * 2 - 1) * fadeIn * fadeOut;
            }

            const rustle = ctx.createBufferSource();
            rustle.buffer = buffer;

            const filter = ctx.createBiquadFilter();
            filter.type = "bandpass";
            filter.frequency.setValueAtTime(1500, startAt);
            filter.frequency.exponentialRampToValueAtTime(750, startAt + duration);
            filter.Q.value = 0.65;

            const volume = ctx.createGain();
            volume.gain.setValueAtTime(0.0001, startAt);
            volume.gain.linearRampToValueAtTime(0.045, startAt + 0.07);
            volume.gain.linearRampToValueAtTime(0.0001, startAt + duration);

            rustle.connect(filter);
            filter.connect(volume);
            volume.connect(ctx.destination);
            rustle.start(startAt);
            rustle.stop(startAt + duration);

            // A quiet, low tap gives the envelope flap a little weight.
            const tap = ctx.createOscillator();
            const tapVolume = ctx.createGain();
            tap.type = "triangle";
            tap.frequency.setValueAtTime(170, startAt + 0.08);
            tap.frequency.exponentialRampToValueAtTime(85, startAt + 0.23);
            tapVolume.gain.setValueAtTime(0.0001, startAt + 0.08);
            tapVolume.gain.linearRampToValueAtTime(0.018, startAt + 0.095);
            tapVolume.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.25);
            tap.connect(tapVolume);
            tapVolume.connect(ctx.destination);
            tap.start(startAt + 0.08);
            tap.stop(startAt + 0.26);
        } catch (error) {
            // The letter still opens normally if audio is unavailable.
            console.warn("Envelope sound could not be played:", error);
        }
    }


    // =================================
    // 5. WELCOME -> ENVELOPE
    // =================================

    startButton.addEventListener("click", () => {

        showScreen(envelopeScreen);

    });


    // =================================
    // 6. OPEN ENVELOPE -> LETTER
    // =================================

    envelopeButton.addEventListener("click", () => {

        if (envelopeButton.classList.contains("opened")) {
            return;
        }

        envelopeButton.classList.add("opened");
        playEnvelopeOpenSound();

        setTimeout(() => {

            letterContent.textContent = letterText.trim();

            showScreen(letterScreen);

        }, 750);

    });


    // =================================
    // 7. CHRISTMAS SNOW
    // =================================

    const snowContainer = document.getElementById("snow");

    if (snowContainer) {

        for (let i = 0; i < 45; i++) {

            const snowflake = document.createElement("span");

            snowflake.classList.add("snowflake");

            snowflake.textContent = "❄";

            snowflake.style.left =
                Math.random() * 100 + "%";

            snowflake.style.fontSize =
                (Math.random() * 9 + 5) + "px";

            snowflake.style.animationDuration =
                (Math.random() * 8 + 6) + "s";

            snowflake.style.animationDelay =
                (Math.random() * 10) + "s";

            snowContainer.appendChild(snowflake);

        }

    }

});