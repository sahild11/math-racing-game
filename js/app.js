// Main application logic
const App = {
    currentTopic: null,
    currentProblem: null,
    correctAnswers: 0,
    currentVehicle: {},
    customizationStep: 0,
    selectedVehiclesForRace: [],

    // Customization questions in order - TYPE FIRST so vehicle shape changes immediately
    customizationQuestions: [
        {
            question: "What type of vehicle do you want?",
            property: "type",
            options: [
                { label: "Sports Car", value: "Sports Car" },
                { label: "Race Car", value: "Race Car" },
                { label: "Monster Truck", value: "Monster Truck" },
                { label: "Classic Car", value: "Classic Car" }
            ]
        },
        {
            question: "What color should your vehicle be?",
            property: "color",
            options: [
                { label: "Red", value: "#ff4757" },
                { label: "Blue", value: "#3742fa" },
                { label: "Green", value: "#2ed573" },
                { label: "Purple", value: "#a55eea" },
                { label: "Orange", value: "#ffa502" },
                { label: "Pink", value: "#ff6b81" }
            ]
        },
        {
            question: "What color should your wheels be?",
            property: "wheelColor",
            options: [
                { label: "White", value: "#ffffff" },
                { label: "Black", value: "#000000" },
                { label: "Yellow", value: "#ffd700" },
                { label: "Blue", value: "#3742fa" },
                { label: "Purple", value: "#a55eea" },
                { label: "Orange", value: "#ffa502" }
            ]
        },
        {
            question: "Should your vehicle have a spoiler?",
            property: "hasSpoiler",
            options: [
                { label: "Yes! 🏎️", value: true },
                { label: "No thanks", value: false }
            ]
        },
        {
            question: "What stickers should be on your vehicle?",
            property: "stickers",
            options: [
                { label: "⭐ Stars", value: "Stars" },
                { label: "🔥 Flames", value: "Flames" },
                { label: "⚡ Lightning", value: "Lightning" },
                { label: "❤️ Hearts", value: "Hearts" },
                { label: "None", value: "None" }
            ]
        }
    ],

    init() {
        this.setupEventListeners();
        this.updateGarageButton();
    },

    setupEventListeners() {
        // Topic selection
        document.querySelectorAll('.topic-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const topic = e.currentTarget.dataset.topic;
                this.startPractice(topic);
            });
        });

        // Navigation buttons
        document.getElementById('back-btn').addEventListener('click', () => this.showScreen('topic-screen'));
        document.getElementById('garage-btn').addEventListener('click', () => this.showGarage());
        document.getElementById('garage-back-btn').addEventListener('click', () => this.showScreen('topic-screen'));
        document.getElementById('start-building-btn').addEventListener('click', () => this.showScreen('topic-screen'));
        document.getElementById('race-back-btn').addEventListener('click', () => this.showGarage());

        // Submit answer
        document.getElementById('submit-btn').addEventListener('click', () => this.checkAnswer());
        document.getElementById('answer-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.checkAnswer();
        });

        // Add to garage button
        document.getElementById('add-to-garage-btn').addEventListener('click', () => this.addVehicleToGarage());

        // Race buttons
        document.getElementById('race-btn').addEventListener('click', () => this.startRace());
        document.getElementById('race-again-btn').addEventListener('click', () => this.showGarage());
    },

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    },

    startPractice(topic) {
        this.currentTopic = topic;
        this.correctAnswers = 0;
        this.currentVehicle = {};
        this.customizationStep = 0;
        this.updateProgress();
        this.generateNewProblem();
        this.showScreen('practice-screen');
        this.updateVehiclePreview();
    },

    generateNewProblem() {
        this.currentProblem = MathGenerator.generateProblem(this.currentTopic);
        document.getElementById('problem-text').textContent = this.currentProblem.question;
        document.getElementById('answer-input').value = '';
        document.getElementById('feedback').textContent = '';
        document.getElementById('answer-input').focus();
    },

    checkAnswer() {
        const userAnswer = document.getElementById('answer-input').value;
        const feedback = document.getElementById('feedback');

        if (!userAnswer) {
            feedback.textContent = 'Please enter an answer!';
            feedback.className = 'feedback incorrect';
            return;
        }

        const isCorrect = MathGenerator.checkAnswer(userAnswer, this.currentProblem.answer);

        if (isCorrect) {
            feedback.textContent = '🎉 Correct!';
            feedback.className = 'feedback correct';
            this.correctAnswers++;
            this.updateProgress();

            // Show customization after a short delay
            setTimeout(() => {
                if (this.correctAnswers <= 5) {
                    this.showCustomization();
                } else {
                    this.showVehicleComplete();
                }
            }, 1000);
        } else {
            feedback.textContent = `❌ Not quite! The answer is ${this.currentProblem.answer}. Try another one!`;
            feedback.className = 'feedback incorrect';

            // Generate new problem after showing correct answer
            setTimeout(() => {
                this.generateNewProblem();
            }, 2000);
        }
    },

    updateProgress() {
        document.getElementById('progress-count').textContent = this.correctAnswers;
        const percentage = (this.correctAnswers / 5) * 100;
        document.getElementById('progress-fill').style.width = `${percentage}%`;
    },

    showCustomization() {
        const modal = document.getElementById('customization-modal');
        const question = this.customizationQuestions[this.customizationStep];

        document.getElementById('custom-title').textContent = '🎉 Great job!';
        document.getElementById('custom-question').textContent = question.question;

        const optionsContainer = document.getElementById('custom-options');
        optionsContainer.innerHTML = '';

        question.options.forEach(option => {
            const btn = document.createElement('button');
            btn.className = 'custom-option';
            btn.textContent = option.label;

            // Add colored background for color-related properties
            if (question.property === 'color' || question.property === 'wheelColor') {
                btn.style.background = option.value;
                btn.style.borderColor = option.value;
                // Adjust text color for better contrast
                const isLight = this.isLightColor(option.value);
                btn.style.color = isLight ? '#000' : '#fff';
            }

            btn.addEventListener('click', () => {
                this.selectCustomization(question.property, option.value);
            });
            optionsContainer.appendChild(btn);
        });

        modal.classList.add('active');
    },

    selectCustomization(property, value) {
        this.currentVehicle[property] = value;
        this.customizationStep++;

        document.getElementById('customization-modal').classList.remove('active');

        // Update vehicle preview
        this.updateVehiclePreview();

        // Check if all customizations are done
        if (this.customizationStep >= this.customizationQuestions.length) {
            this.showVehicleComplete();
        } else {
            // Generate next problem
            this.generateNewProblem();
        }
    },

    updateVehiclePreview() {
        const preview = document.getElementById('vehicle-preview');
        preview.innerHTML = VehicleRenderer.renderPartialVehicle(this.currentVehicle);
    },

    showVehicleComplete() {
        const modal = document.getElementById('celebration-modal');
        const vehiclePreview = document.getElementById('completed-vehicle');

        vehiclePreview.innerHTML = VehicleRenderer.renderVehicle(this.currentVehicle, 'large');
        modal.classList.add('active');
    },

    addVehicleToGarage() {
        // Add topic to vehicle and set default speed
        this.currentVehicle.topic = this.currentTopic;
        this.currentVehicle.name = `${this.currentVehicle.type} #${Date.now().toString().slice(-4)}`;
        this.currentVehicle.speed = this.currentVehicle.speed || 7; // Default speed if not set

        VehicleStorage.saveVehicle(this.currentVehicle);

        document.getElementById('celebration-modal').classList.remove('active');
        this.showGarage();
    },

    showGarage() {
        const vehicles = VehicleStorage.getAllVehicles();
        const garageGrid = document.getElementById('garage-grid');
        const emptyState = document.getElementById('empty-garage');
        const raceBtn = document.getElementById('race-btn');

        if (vehicles.length === 0) {
            garageGrid.innerHTML = '';
            emptyState.style.display = 'block';
            raceBtn.style.display = 'none';
        } else {
            emptyState.style.display = 'none';
            garageGrid.innerHTML = '';

            vehicles.forEach(vehicle => {
                const card = this.createVehicleCard(vehicle);
                garageGrid.appendChild(card);
            });

            // Show race button if 2+ vehicles
            if (vehicles.length >= 2) {
                raceBtn.style.display = 'block';
            } else {
                raceBtn.style.display = 'none';
            }
        }

        this.selectedVehiclesForRace = [];
        this.showScreen('garage-screen');
    },

    createVehicleCard(vehicle) {
        const card = document.createElement('div');
        card.className = 'vehicle-card';
        card.dataset.vehicleId = vehicle.id;

        card.innerHTML = `
            <h3>${vehicle.name}</h3>
            <div class="vehicle-preview">
                ${VehicleRenderer.renderVehicle(vehicle, 'small')}
            </div>
            <div class="vehicle-stats">
                <div class="vehicle-stat">
                    <span>Color:</span>
                    <span style="color: ${vehicle.color}">●</span>
                </div>
                <div class="vehicle-stat">
                    <span>Type:</span>
                    <span>${vehicle.type}</span>
                </div>
                <div class="vehicle-stat">
                    <span>Wheel Color:</span>
                    <span style="color: ${vehicle.wheelColor || '#444'}">●</span>
                </div>
                <div class="vehicle-stat">
                    <span>Spoiler:</span>
                    <span>${vehicle.hasSpoiler ? 'Yes' : 'No'}</span>
                </div>
                <div class="vehicle-stat">
                    <span>Stickers:</span>
                    <span>${vehicle.stickers}</span>
                </div>
            </div>
        `;

        card.addEventListener('click', () => this.toggleVehicleSelection(vehicle.id, card));

        return card;
    },

    toggleVehicleSelection(vehicleId, cardElement) {
        const index = this.selectedVehiclesForRace.indexOf(vehicleId);

        if (index > -1) {
            this.selectedVehiclesForRace.splice(index, 1);
            cardElement.classList.remove('selected');
        } else {
            this.selectedVehiclesForRace.push(vehicleId);
            cardElement.classList.add('selected');
        }
    },

    startRace() {
        if (this.selectedVehiclesForRace.length < 2) {
            alert('Please select at least 2 vehicles to race!');
            return;
        }

        this.showScreen('race-screen');
        this.setupRace();
    },

    setupRace() {
        const raceTrack = document.getElementById('race-track');
        const raceResults = document.getElementById('race-results');

        raceResults.style.display = 'none';
        raceTrack.innerHTML = `
            <div class="race-info">
                <h3 id="lap-counter">Lap: 1/10</h3>
                <div id="race-emojis" class="race-emojis"></div>
            </div>
            <div class="finish-line"></div>
        `;

        const racingVehicles = this.selectedVehiclesForRace.map(id =>
            VehicleStorage.getVehicle(id)
        );

        // Create race lanes with lap progress
        racingVehicles.forEach((vehicle, index) => {
            const lane = document.createElement('div');
            lane.className = 'race-lane';
            lane.innerHTML = `
                <div class="race-vehicle" id="racer-${index}" data-position="0">
                    ${VehicleRenderer.renderVehicle(vehicle, 'small')}
                </div>
                <div class="position-indicator" id="position-${index}">P${index + 1}</div>
            `;
            raceTrack.appendChild(lane);
        });

        // Start race after a short delay
        setTimeout(() => this.animateRace(racingVehicles), 1000);
    },

    animateRace(vehicles) {
        const trackWidth = document.getElementById('race-track').offsetWidth - 250;
        const lapDistance = trackWidth;
        const totalLaps = 10;
        let currentLap = 1;

        // Initialize race state for each vehicle
        const raceState = vehicles.map((vehicle, index) => ({
            vehicle,
            index,
            position: 0,
            totalDistance: 0,
            baseSpeed: vehicle.speed || 5,
            currentSpeed: vehicle.speed || 5,
            lapsCompleted: 0
        }));

        // Sound effects (using Web Audio API)
        const playSound = (frequency, duration) => {
            try {
                const audioContext = new (window.AudioContext || window.webkitAudioContext)();
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();

                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);

                oscillator.frequency.value = frequency;
                oscillator.type = 'sine';
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + duration);
            } catch (e) {
                // Silent fail if audio not supported
            }
        };

        // Show emoji animations
        const showEmoji = (emoji) => {
            const emojiContainer = document.getElementById('race-emojis');
            const emojiEl = document.createElement('span');
            emojiEl.textContent = emoji;
            emojiEl.className = 'race-emoji';
            emojiContainer.appendChild(emojiEl);
            setTimeout(() => emojiEl.remove(), 1000);
        };

        // Update lap counter
        const updateLapCounter = (lap) => {
            const counter = document.getElementById('lap-counter');
            counter.textContent = `Lap: ${lap}/10`;
            counter.classList.add('pulse');
            setTimeout(() => counter.classList.remove('pulse'), 300);
        };

        // Animate one step of the race
        const animateStep = () => {
            // Add larger speed variation for exciting, unpredictable races
            raceState.forEach(racer => {
                // Increased variation for more excitement (±1.5 instead of ±0.3)
                const variation = (Math.random() - 0.5) * 3; // -1.5 to +1.5
                // Keep base speed normalization but allow more variation
                const normalizedSpeed = 7 + (racer.baseSpeed - 7) * 0.3;
                racer.currentSpeed = Math.max(1, Math.min(10, normalizedSpeed + variation));

                // Move vehicle based on current speed
                const moveDistance = racer.currentSpeed * 0.5;
                racer.position += moveDistance;
                racer.totalDistance += moveDistance;

                // Check if completed a lap
                if (racer.position >= lapDistance && racer.lapsCompleted < totalLaps) {
                    racer.position = 0;
                    racer.lapsCompleted++;

                    // Play sound for lap completion
                    playSound(440 + (racer.lapsCompleted * 50), 0.1);

                    // Show emoji for lap milestones
                    if (racer.lapsCompleted === 5) {
                        showEmoji('🔥');
                    } else if (racer.lapsCompleted === 8) {
                        showEmoji('⚡');
                    }
                }

                // Update visual position
                const racerEl = document.getElementById(`racer-${racer.index}`);
                if (racerEl) {
                    racerEl.style.left = `${racer.position}px`;
                }
            });

            // Update lap counter based on leader
            const maxLaps = Math.max(...raceState.map(r => r.lapsCompleted));
            if (maxLaps > currentLap - 1) {
                currentLap = maxLaps + 1;
                updateLapCounter(currentLap);
                showEmoji('🏁');
            }

            // Update positions
            const sorted = [...raceState].sort((a, b) => b.totalDistance - a.totalDistance);
            sorted.forEach((racer, pos) => {
                const posEl = document.getElementById(`position-${racer.index}`);
                if (posEl) {
                    posEl.textContent = `P${pos + 1}`;
                    posEl.className = 'position-indicator';
                    if (pos === 0) posEl.classList.add('leading');
                }
            });

            // Check if race is complete
            const allFinished = raceState.every(r => r.lapsCompleted >= totalLaps);

            if (!allFinished) {
                requestAnimationFrame(animateStep);
            } else {
                // Race complete!
                playSound(880, 0.3);
                showEmoji('🏆');
                showEmoji('🎉');
                showEmoji('🎊');

                // Calculate final results
                const results = raceState
                    .sort((a, b) => b.totalDistance - a.totalDistance)
                    .map(r => ({
                        vehicle: r.vehicle,
                        totalDistance: r.totalDistance,
                        avgSpeed: r.baseSpeed
                    }));

                setTimeout(() => this.showRaceResults(results), 1500);
            }
        };

        // Start the race animation
        playSound(660, 0.2);
        showEmoji('🚦');
        setTimeout(() => {
            playSound(880, 0.2);
            showEmoji('🏁');
            requestAnimationFrame(animateStep);
        }, 500);
    },

    showRaceResults(results) {
        const raceResults = document.getElementById('race-results');
        const resultsList = document.getElementById('results-list');

        resultsList.innerHTML = '';

        results.forEach((result, index) => {
            const item = document.createElement('div');
            item.className = 'result-item';
            if (index === 0) item.classList.add('winner');

            const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🏁';

            item.innerHTML = `
                <span>${medal} ${index + 1}. ${result.vehicle.name}</span>
            `;

            resultsList.appendChild(item);
        });

        raceResults.style.display = 'block';
    },

    updateGarageButton() {
        const vehicles = VehicleStorage.getAllVehicles();
        const garageBtn = document.getElementById('garage-btn');

        if (vehicles.length > 0) {
            garageBtn.textContent = `🏠 View Garage (${vehicles.length})`;
        }
    },

    // Helper function to determine if a color is light (for text contrast)
    isLightColor(hexColor) {
        // Convert hex to RGB
        const hex = hexColor.replace('#', '');
        const r = parseInt(hex.substr(0, 2), 16);
        const g = parseInt(hex.substr(2, 2), 16);
        const b = parseInt(hex.substr(4, 2), 16);

        // Calculate luminance
        const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

        return luminance > 0.5;
    }
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
