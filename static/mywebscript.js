function RunSentimentAnalysis() {
    const text = document.getElementById('textToAnalyze').value.trim();
    const resultDiv = document.getElementById('result');

    if (!text) {
        resultDiv.style.display = 'block';
        resultDiv.className = 'error';
        resultDiv.textContent = 'Please enter some text to analyze.';
        return;
    }

    resultDiv.style.display = 'block';
    resultDiv.className = '';
    resultDiv.textContent = 'Analyzing...';

    fetch('/emotionDetector?textToAnalyze=' + encodeURIComponent(text))
        .then(response => response.text())
        .then(data => {
            resultDiv.style.display = 'block';
            if (data.startsWith('Invalid')) {
                resultDiv.className = 'error';
            } else {
                resultDiv.className = '';
            }
            resultDiv.textContent = data;
        })
        .catch(() => {
            resultDiv.style.display = 'block';
            resultDiv.className = 'error';
            resultDiv.textContent = 'Error connecting to the server. Please try again.';
        });
}
