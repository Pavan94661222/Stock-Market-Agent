document.addEventListener('DOMContentLoaded', () => {
    const API_BASE = window.__API_BASE__ || '';
    const form = document.getElementById('analyze-form');
    const dataInput = document.getElementById('stock-data');
    const analyzeBtn = document.getElementById('analyze-btn');
    const loadingDiv = document.getElementById('loading');
    const resultsDiv = document.getElementById('results');
    const emptyState = document.getElementById('empty-state');
    const summaryEl = document.getElementById('summary');
    const analysisEn = document.getElementById('analysis-en');
    const analysisKn = document.getElementById('analysis-kn');
    const waStatus = document.getElementById('wa-status');
    const SAMPLE = dataInput.value;

    document.getElementById('reset-btn').addEventListener('click', () => {
        dataInput.value = SAMPLE;
        emptyState.classList.remove('hidden');
        emptyState.innerHTML = '<i class="fas fa-chart-pie text-5xl mb-4"></i><p>Submit market data to get an AI analysis.</p>';
        resultsDiv.classList.add('hidden');
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        let payload;
        try {
            payload = JSON.parse(dataInput.value);
        } catch {
            showError('Invalid JSON — please check the stock data.');
            return;
        }

        // UI state: loading
        emptyState.classList.add('hidden');
        resultsDiv.classList.add('hidden');
        loadingDiv.classList.remove('hidden');
        loadingDiv.classList.add('flex');
        analyzeBtn.disabled = true;
        analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Analyzing…';

        try {
            const response = await fetch(`${API_BASE}/api/analyze-stocks`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const result = await response.json();
            if (!result.success) throw new Error(result.error || 'Request failed');

            summaryEl.textContent = result.data.summary || '—';
            analysisEn.textContent = result.data.analysis_en || '—';
            analysisKn.textContent = result.data.analysis_kn || '—';

            const wa = result.whatsapp || {};
            if (wa.sent) {
                waStatus.className = 'text-sm flex items-center text-green-600';
                waStatus.innerHTML = '<i class="fas fa-circle-check mr-2"></i> Sent to WhatsApp';
            } else {
                waStatus.className = 'text-sm flex items-center text-gray-500';
                waStatus.innerHTML = '<i class="fas fa-circle-info mr-2"></i> WhatsApp not sent';
            }

            loadingDiv.classList.add('hidden');
            loadingDiv.classList.remove('flex');
            resultsDiv.classList.remove('hidden');
        } catch (err) {
            showError(err.message);
        } finally {
            analyzeBtn.disabled = false;
            analyzeBtn.innerHTML = '<i class="fas fa-bolt mr-2"></i> Analyze';
        }
    });

    function showError(message) {
        loadingDiv.classList.add('hidden');
        loadingDiv.classList.remove('flex');
        emptyState.classList.remove('hidden');
        emptyState.innerHTML = `<i class="fas fa-triangle-exclamation text-4xl mb-4 text-red-400"></i><p class="text-red-500">${message}</p>`;
    }
});
