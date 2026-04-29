# oaqjp-final-project-emb-ai

**Emotion Detection Web Application** – Final Project for the "Developing AI Applications with Python and Flask" course.

## Description

An AI-powered web application that detects emotions (anger, disgust, fear, joy, sadness) from text input using IBM Watson NLP. Built with Python and Flask.

## Project Structure

```
oaqjp-final-project-emb-ai/
├── EmotionDetection/
│   ├── __init__.py
│   └── emotion_detection.py
├── static/
│   └── mywebscript.js
├── templates/
│   └── index.html
├── test_emotion_detection.py
├── server.py
└── README.md
```

## Setup

```bash
pip install flask requests pylint
python server.py
```

Open `http://localhost:5000` in your browser.

## Running Tests

```bash
python -m pytest test_emotion_detection.py -v
```

## Static Code Analysis

```bash
pylint server.py
```
