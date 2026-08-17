function calculateSolarSystem() {
    const monthlyBill = Number(document.getElementById('monthlyBill')?.value || 0);
    const electricityRate = Number(document.getElementById('electricityRate')?.value || 1.5);
    const roofArea = Number(document.getElementById('roofArea')?.value || 0);
    const sunHours = Number(document.getElementById('sunHours')?.value || 6);
    const panelEfficiency = Number(document.getElementById('panelEfficiency')?.value || 20);
    const projectType = document.getElementById('projectType')?.value || 'residential';

    if (!monthlyBill || monthlyBill <= 0) {
        alert('يرجى إدخال قيمة صحيحة للفاتورة الكهربائية الشهرية.');
        return;
    }

    const monthlyConsumption = monthlyBill / (electricityRate || 1.5);
    const dailyConsumption = monthlyConsumption / 30;
    const systemLoss = 0.78;
    const productionPerKw = sunHours * 0.8;
    const requiredSystemSize = Math.max(0.5, dailyConsumption / (productionPerKw || 1));
    const panelWatt = 400;
    const panelsRequired = Math.max(1, Math.ceil((requiredSystemSize * 1000) / panelWatt));

    const batteryFactor = {
        residential: 0.9,
        commercial: 1.3,
        agricultural: 1.2,
        industrial: 1.5
    };

    const batteryCapacity = Math.round(dailyConsumption * (batteryFactor[projectType] || 1) * 1.2);
    const baseCostPerKw = 32000;
    const estimatedCost = Math.round(requiredSystemSize * baseCostPerKw + batteryCapacity * 2100);
    const monthlySavings = Math.round(monthlyBill * 0.8);
    const annualSavings = monthlySavings * 12;
    const paybackPeriod = annualSavings > 0 ? Math.max(1, Number((estimatedCost / annualSavings).toFixed(1))) : 0;
    const roi = Math.round((annualSavings * 20) - estimatedCost);

    const resultsContainer = document.getElementById('resultsContainer');
    if (resultsContainer) {
        resultsContainer.style.display = 'block';
    }

    setResultText('monthlyConsumption', monthlyConsumption.toLocaleString('ar-EG', { maximumFractionDigits: 0 }));
    setResultText('requiredSystemSize', requiredSystemSize.toLocaleString('ar-EG', { maximumFractionDigits: 1 }));
    setResultText('panelsRequired', panelsRequired.toLocaleString('ar-EG'));
    setResultText('batteryCapacity', batteryCapacity.toLocaleString('ar-EG'));
    setResultText('monthlySavings', monthlySavings.toLocaleString('ar-EG'));
    setResultText('annualSavings', annualSavings.toLocaleString('ar-EG'));
    setResultText('estimatedCost', estimatedCost.toLocaleString('ar-EG'));
    setResultText('paybackPeriod', paybackPeriod.toLocaleString('ar-EG'));
    setResultText('roi', roi.toLocaleString('ar-EG'));
}

function setResultText(id, text) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = text;
    }
}
