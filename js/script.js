
/* ==========================================
   CYNTHIA'S BIRTHDAY WEBSITE
   Complete JavaScript
   Designed by Nicholas
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // CONFIGURATION
    // ======================================

    // Enter Cynthia's birthday here:
    // Format: YYYY-MM-DD
    // Example: "2026-12-15"
    const birthdayDate = "2026-12-10";

    // Change these song names to match your files.
    const playlist = [
        {
            title: "Our First Song",
            artist: "A little music for Cynthia",
            src: "assets/music/song1.mp3"
        },
        {
            title: "A Song For My Baby",
            artist: "With love from Nicholas",
            src: "assets/music/song2.mp3"
        },
        {
            title: "Forever In My Heart",
            artist: "Our little playlist",
            src: "assets/music/song3.mp3"
        }
    ];

    // ======================================
    // ELEMENT REFERENCES
    // ======================================

    const introScreen = document.getElementById("introScreen");
    const enterButton = document.getElementById("enterButton");
    const mainWebsite = document.getElementById("mainWebsite");

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    const audioPlayer = document.getElementById("audioPlayer");
    const playPause = document.getElementById("playPause");
    const previousSong = document.getElementById("previousSong");
    const nextSong = document.getElementById("nextSong");
    const progressBar = document.getElementById("progressBar");
    const volumeBar = document.getElementById("volumeBar");

    const toast = document.getElementById("toast");

    let currentSong = 0;
    let toastTimer = null;
    let currentPhoto = 0;
    let musicStarted = false;

    // ======================================
    // TOAST MESSAGE
    // ======================================

    function showToast(message) {
        if (!toast) return;

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 3500);
    }

    // ======================================
    // INTRO SCREEN
    // ======================================

    if (enterButton) {
        enterButton.addEventListener("click", () => {

            introScreen.classList.add("hide");

            document.body.style.overflow = "";

            setTimeout(() => {
                introScreen.style.display = "none";
            }, 850);

            createConfetti();
            showToast("Welcome, my beautiful Cynthia! ❤️");

            // Music starts only after the visitor clicks.
            if (!musicStarted) {
                musicStarted = true;
                playSong();
            }
        });
    }

    // ======================================
    // MOBILE NAVIGATION
    // ======================================

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

        document.addEventListener("click", event => {
            if (
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    // ======================================
    // MUSIC PLAYER
    // ======================================

    function formatTime(time) {
        if (!Number.isFinite(time)) return "0:00";

        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);

        return `${minutes}:${seconds.toString().padStart(2, "0")}`;
    }

    function loadSong(index) {
        if (!audioPlayer) return;

        currentSong = (index + playlist.length) % playlist.length;

        const song = playlist[currentSong];

        audioPlayer.src = song.src;

        document.getElementById("songTitle").textContent = song.title;
        document.getElementById("songArtist").textContent = song.artist;

        if (progressBar) progressBar.value = 0;

        document.getElementById("currentTime").textContent = "0:00";
        document.getElementById("duration").textContent = "0:00";
    }

    async function playSong() {
        if (!audioPlayer) return;

        if (!audioPlayer.src) {
            loadSong(currentSong);
        }

        try {
            await audioPlayer.play();

            if (playPause) playPause.textContent = "Ⅱ";

        } catch (error) {
            if (playPause) playPause.textContent = "▶";

            showToast("Add your MP3 songs to the music folder to play music.");
        }
    }

    function pauseSong() {
        if (!audioPlayer) return;

        audioPlayer.pause();

        if (playPause) playPause.textContent = "▶";
    }

    if (audioPlayer) {

        loadSong(0);
        audioPlayer.volume = volumeBar ? Number(volumeBar.value) : 0.7;

        if (playPause) {
            playPause.addEventListener("click", () => {
                if (audioPlayer.paused) {
                    playSong();
                } else {
                    pauseSong();
                }
            });
        }

        if (nextSong) {
            nextSong.addEventListener("click", () => {
                loadSong(currentSong + 1);
                playSong();
            });
        }

        if (previousSong) {
            previousSong.addEventListener("click", () => {
                loadSong(currentSong - 1);
                playSong();
            });
        }

        audioPlayer.addEventListener("timeupdate", () => {
            if (!audioPlayer.duration) return;

            progressBar.value =
                (audioPlayer.currentTime / audioPlayer.duration) * 100;

            document.getElementById("currentTime").textContent =
                formatTime(audioPlayer.currentTime);
        });

        audioPlayer.addEventListener("loadedmetadata", () => {
            document.getElementById("duration").textContent =
                formatTime(audioPlayer.duration);
        });

        audioPlayer.addEventListener("ended", () => {
            loadSong(currentSong + 1);
            playSong();
        });

        audioPlayer.addEventListener("error", () => {
            if (musicStarted) {
                showToast("Music file not found. Check your MP3 filenames.");
            }
        });

        audioPlayer.addEventListener("play", () => {
            if (playPause) playPause.textContent = "Ⅱ";
        });

        audioPlayer.addEventListener("pause", () => {
            if (playPause) playPause.textContent = "▶";
        });

        if (progressBar) {
            progressBar.addEventListener("input", () => {
                if (audioPlayer.duration) {
                    audioPlayer.currentTime =
                        (Number(progressBar.value) / 100) * audioPlayer.duration;
                }
            });
        }

        if (volumeBar) {
            volumeBar.addEventListener("input", () => {
                audioPlayer.volume = Number(volumeBar.value);
            });
        }
    }

    // ======================================
    // COUNTDOWN
    // ======================================

    function updateCountdown() {

        const message = document.getElementById("countdownMessage");

        if (!birthdayDate) {
            message.textContent =
                "Every moment is worth celebrating with you. ❤️";

            ["days", "hours", "minutes", "seconds"].forEach(id => {
                document.getElementById(id).textContent = "--";
            });

            return;
        }

        const target = new Date(birthdayDate + "T00:00:00");

        if (Number.isNaN(target.getTime())) {
            message.textContent = "Please check the birthday date in script.js.";

            return;
        }

        const now = new Date();

        let nextBirthday = new Date(target);

        nextBirthday.setFullYear(now.getFullYear());

        if (nextBirthday < now) {
            nextBirthday.setFullYear(now.getFullYear() + 1);
        }

        const difference = nextBirthday.getTime() - now.getTime();

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / (1000 * 60)) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        document.getElementById("days").textContent = days;
        document.getElementById("hours").textContent = hours;
        document.getElementById("minutes").textContent = minutes;
        document.getElementById("seconds").textContent = seconds;

        if (difference <= 0) {
            message.textContent = "Happy Birthday, my beautiful Cynthia! 🎂❤️";
        } else {
            message.textContent = "Counting down to another beautiful celebration with you. ❤️";
        }
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // ======================================
    // PHOTO GALLERY
    // ======================================

    const galleryItems = Array.from(
        document.querySelectorAll(".gallery-item")
    );

    const photoViewer = document.getElementById("photoViewer");
    const viewerImage = document.getElementById("viewerImage");
    const viewerCaption = document.getElementById("viewerCaption");

    function openPhoto(index) {
        if (!galleryItems.length) return;

        currentPhoto = (index + galleryItems.length) % galleryItems.length;

        const item = galleryItems[currentPhoto];

        viewerImage.src = item.dataset.image;
        viewerCaption.textContent = item.dataset.caption || "";

        photoViewer.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closePhoto() {
        photoViewer.classList.remove("active");
        document.body.style.overflow = "";
    }

    galleryItems.forEach((item, index) => {
        item.addEventListener("click", () => openPhoto(index));
    });

    document.getElementById("photoClose").addEventListener("click", closePhoto);

    document.getElementById("previousPhoto").addEventListener("click", () => {
        openPhoto(currentPhoto - 1);
    });

    document.getElementById("nextPhoto").addEventListener("click", () => {
        openPhoto(currentPhoto + 1);
    });

    photoViewer.addEventListener("click", event => {
        if (event.target === photoViewer) {
            closePhoto();
        }
    });

    // ======================================
    // SECRET LOVE LETTERS
    // ======================================

    const loveLetters = [
        {
            title: "When You Miss Me ❤️",
            message: "My Baby, even when we are not together, I hope you remember that you are thought of and appreciated. Distance cannot erase the beautiful memories we share. Keep smiling, Cynthia. I am sending you a big hug."
        },
        {
            title: "When You're Sad 🌹",
            message: "My beautiful Cynthia, I wish I could make every difficult moment disappear. But I hope you remember how strong and amazing you are. You deserve happiness, peace and kindness. Take a deep breath, Baby. Better days are ahead."
        },
        {
            title: "When You Need Love 💕",
            message: "You are precious. You are important. You are worthy of beautiful things. Never let a difficult day make you forget your value. I hope you always feel appreciated, respected and cared for."
        },
        {
            title: "When You Smile 🥰",
            message: "Please keep that beautiful smile. It makes ordinary moments feel special. I hope life gives you countless reasons to laugh, celebrate and enjoy every little blessing."
        },
        {
            title: "On Your Birthday 🎂",
            message: "Happy birthday, my beautiful Cynthia! May this new chapter bring you opportunities, success, peace, good health and beautiful experiences. May every dream you carry in your heart move closer to reality."
        },
        {
            title: "A Little Promise 💍",
            message: "I promise to keep appreciating the little things, to listen, to make you laugh and to keep creating beautiful memories with you. I cannot promise perfection, but I can promise to keep trying to be better."
        }
    ];

    const letterModal = document.getElementById("letterModal");

    document.querySelectorAll(".envelope").forEach(envelope => {

        envelope.addEventListener("click", () => {

            const index = Number(envelope.dataset.letter);
            const letter = loveLetters[index];

            if (!letter) return;

            document.getElementById("letterTitle").textContent = letter.title;
            document.getElementById("letterMessage").textContent = letter.message;

            letterModal.classList.add("active");
            document.body.style.overflow = "hidden";
        });
    });

    function closeLetter() {
        letterModal.classList.remove("active");
        document.body.style.overflow = "";
    }

    // ======================================
    // MODAL CLOSE BUTTONS
    // ======================================

    document.querySelectorAll("[data-close]").forEach(button => {
        button.addEventListener("click", () => {
            const modal = document.getElementById(button.dataset.close);

            if (modal) {
                modal.classList.remove("active");
                document.body.style.overflow = "";
            }
        });
    });

    letterModal.addEventListener("click", event => {
        if (event.target === letterModal) {
            closeLetter();
        }
    });

    // ======================================
    // REASONS WHY CYNTHIA IS SPECIAL
    // ======================================

    document.querySelectorAll(".reason-card").forEach(card => {

        card.addEventListener("click", () => {

            const message = card.dataset.message;

            showToast(message);

            card.classList.add("selected");

            setTimeout(() => {
                card.classList.remove("selected");
            }, 1000);
        });
    });

    // ======================================
    // ROMANTIC QUESTIONS
    // ======================================

    const romanticResponses = [
        "Awww, Baby! I hope I keep giving you reasons to smile. ❤️",
        "That sounds like a beautiful date. Just imagine us together! 😘",
        "I love knowing what makes you feel special. You deserve it all. 🥰",
        "I hope our story continues to be filled with beautiful memories. 💍",
        "You mean so much to me, Cynthia. Never forget that. ❤️"
    ];

    document.querySelectorAll(".answer-options button").forEach(button => {

        button.addEventListener("click", () => {

            const questionNumber = Number(button.dataset.question);

            const response = document.getElementById(
                "response" + questionNumber
            );

            const answer = button.textContent.trim();

            const parent = button.closest(".question-card");

            parent.querySelectorAll(".answer-options button").forEach(option => {
                option.classList.remove("selected");
            });

            button.classList.add("selected");

            response.textContent =
                "Your answer: " + answer + "\n\n" +
                romanticResponses[questionNumber];

            response.classList.add("show");
        });
    });

    // ======================================
    // CYNTHIA'S MESSAGE TO NICHOLAS
    // ======================================

    const replyForm = document.getElementById("cynthiaReplyForm");
    const replyInput = document.getElementById("cynthiaReply");
    const savedReply = document.getElementById("savedReply");
    const savedReplyText = document.getElementById("savedReplyText");

    const storageKey = "cynthiaMessageToNicholas";

    function restoreReply() {

        try {
            const previousReply = localStorage.getItem(storageKey);

            if (previousReply) {
                replyInput.value = previousReply;
                savedReplyText.textContent = previousReply;
                savedReply.classList.add("show");
            }
        } catch (error) {
            console.warn("Browser storage is unavailable.");
        }
    }

    restoreReply();

    replyForm.addEventListener("submit", event => {

        event.preventDefault();

        const message = replyInput.value.trim();

        if (!message) {
            showToast("Baby, please write a little message first. ❤️");
            return;
        }

        try {
            localStorage.setItem(storageKey, message);
        } catch (error) {
            showToast("Your browser could not save this message.");
            return;
        }

        savedReplyText.textContent = message;
        savedReply.classList.add("show");

        showToast("Your beautiful message has been saved! ❤️");

        savedReply.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });

    // COPY MESSAGE

    document.getElementById("copyReply").addEventListener("click", async () => {

        const message = savedReplyText.textContent;

        if (!message) {
            showToast("There is no message to copy yet.");
            return;
        }

        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(message);
            } else {
                const temp = document.createElement("textarea");

                temp.value = message;
                temp.style.position = "fixed";
                temp.style.opacity = "0";

                document.body.appendChild(temp);

                temp.select();

                const successful = document.execCommand("copy");

                temp.remove();

                if (!successful) {
                    throw new Error("Copy failed");
                }
            }

            showToast("Message copied! Send it to Nicholas. ❤️");

        } catch (error) {
            showToast("Please select and copy the message manually.");
        }
    });

    // EDIT MESSAGE

    document.getElementById("editReply").addEventListener("click", () => {
        replyInput.focus();

        replyInput.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });

    // ======================================
    // BIRTHDAY CANDLE
    // ======================================

    const blowCandle = document.getElementById("blowCandle");
    const flame = document.getElementById("flame");
    const wishMessage = document.getElementById("wishMessage");

    blowCandle.addEventListener("click", () => {

        if (flame.classList.contains("out")) {
            showToast("Your birthday wish is already on its way! ❤️");
            return;
        }

        flame.classList.add("out");

        wishMessage.textContent =
            "May every beautiful wish in your heart come true, Cynthia. ❤️";

        blowCandle.textContent = "Wish Made! ❤️";

        createConfetti();

        showToast("Happy birthday, Baby! 🎂");
    });

    // ======================================
    // GRAND BIRTHDAY SURPRISE
    // ======================================

    const finalSurpriseButton = document.getElementById(
        "finalSurpriseButton"
    );

    const grandSurpriseMessage = document.getElementById(
        "grandSurpriseMessage"
    );

    finalSurpriseButton.addEventListener("click", () => {

        grandSurpriseMessage.classList.add("show");

        finalSurpriseButton.textContent = "Your Surprise Is Open ❤️";

        finalSurpriseButton.disabled = true;

        createConfetti();

        grandSurpriseMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        showToast("This one is especially for you, Cynthia! 💝");
    });

    // ======================================
    // CONFETTI EFFECT
    // ======================================

    function createConfetti() {

        const symbols = ["♥", "✦", "✧", "❤", "✿"];

        for (let i = 0; i < 45; i++) {

            const piece = document.createElement("span");

            piece.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            piece.style.position = "fixed";
            piece.style.left = Math.random() * 100 + "vw";
            piece.style.top = "-30px";
            piece.style.zIndex = "999";
            piece.style.pointerEvents = "none";
            piece.style.color =
                Math.random() > .5 ? "#d4ae68" : "#e77b9c";

            piece.style.fontSize =
                (Math.random() * 15 + 10) + "px";

            piece.style.setProperty(
                "--drift",
                (Math.random() * 200 - 100) + "px"
            );

            piece.style.animation =
                `confettiFall ${Math.random() * 2 + 2}s linear forwards`;

            document.body.appendChild(piece);

            setTimeout(() => {
                piece.remove();
            }, 4500);
        }
    }

    // ======================================
    // FLOATING HEARTS
    // ======================================

    function createFloatingHeart() {

        const container = document.getElementById("floatingHearts");

        if (!container) return;

        const heart = document.createElement("span");

        heart.className = "floating-heart";
        heart.textContent = Math.random() > .5 ? "♥" : "♡";

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            (Math.random() * 16 + 10) + "px";

        const duration = Math.random() * 6 + 7;

        heart.style.animationDuration = duration + "s";

        container.appendChild(heart);

        setTimeout(() => heart.remove(), duration * 1000);
    }

    setInterval(createFloatingHeart, 1200);

    // ======================================
    // KEYBOARD ACCESSIBILITY
    // ======================================

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeLetter();
            closePhoto();

            if (navLinks) {
                navLinks.classList.remove("open");
            }
        }

        if (photoViewer.classList.contains("active")) {

            if (event.key === "ArrowRight") {
                openPhoto(currentPhoto + 1);
            }

            if (event.key === "ArrowLeft") {
                openPhoto(currentPhoto - 1);
            }
        }
    });

    // ======================================
    // IMAGE ERROR HANDLING
    // ======================================

    document.querySelectorAll(".gallery-item img").forEach(img => {

        img.addEventListener("error", () => {

            img.style.display = "none";

            const placeholder = document.createElement("span");

            placeholder.className = "image-placeholder";
            placeholder.textContent = "Add your photo here ❤️";

            img.parentElement.appendChild(placeholder);
        });
    });

    // ======================================
    // VIDEO ERROR HANDLING
    // ======================================

    const memoryVideo = document.getElementById("memoryVideo");

    memoryVideo.addEventListener("error", () => {
        showToast("Add your video to assets/videos/memory1.mp4");
    });

});
