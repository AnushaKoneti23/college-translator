from flask import Flask, render_template, request, jsonify
import asyncio
from googletrans import Translator

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/translate', methods=['POST'])
def translate_text():
    data = request.get_json()
    
    if not data or 'text' not in data or 'language' not in data:
        return jsonify({'error': 'Invalid request'}), 400
    
    text = data['text']
    target_language = data['language']

    translator = Translator()
    
    try:
        # Fix: Use `asyncio.run()` to handle coroutine properly
        translated = asyncio.run(translator.translate(text, dest=target_language))
        return jsonify({'translated_text': translated.text})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True)
