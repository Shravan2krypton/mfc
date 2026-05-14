/**
 * MFC Electricity Generation Simulator
 */

document.addEventListener('DOMContentLoaded', () => {
    const wasteInput = document.getElementById('waste-amount');
    const wasteType = document.getElementById('waste-type');
    const simulateBtn = document.getElementById('simulate-btn');
    
    const energyVal = document.getElementById('energy-value');
    const efficiencyVal = document.getElementById('efficiency-value');
    const batteryFill = document.getElementById('battery-fill');
    const statusMsg = document.getElementById('status-msg');

    if (!simulateBtn) return;

    const efficiencyFactors = {
        'domestic': 0.65,
        'industrial': 0.82,
        'food': 0.74,
        'manure': 0.91
    };

    simulateBtn.addEventListener('click', () => {
        const amount = parseFloat(wasteInput.value);
        const type = wasteType.value;

        if (isNaN(amount) || amount <= 0) {
            alert('Please enter a valid amount of waste.');
            return;
        }

        // Logic: Energy (mW) = Amount (kg) * BaseFactor (200) * Efficiency
        const efficiency = efficiencyFactors[type];
        const energy = amount * 200 * efficiency;
        const percentage = Math.min((energy / 2000) * 100, 100); // 2000mW is max for visualization

        // Animate values
        animateValue(energyVal, 0, energy.toFixed(2), 1000);
        animateValue(efficiencyVal, 0, (efficiency * 100).toFixed(0), 1000);

        // Animate battery
        batteryFill.style.height = `${percentage}%`;
        batteryFill.style.boxShadow = `0 0 ${20 + percentage/2}px var(--primary-glow)`;

        // Status Message
        if (percentage > 80) statusMsg.innerText = "Optimal Generation!";
        else if (percentage > 40) statusMsg.innerText = "Steady Power Flow";
        else statusMsg.innerText = "Low Output - Add More Waste";

        // Particle burst effect if optimal
        if (percentage > 80 && typeof confetti !== 'undefined') {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#00ff88', '#00d4ff']
            });
        }
    });

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = (progress * (end - start) + start).toFixed(2);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
});
