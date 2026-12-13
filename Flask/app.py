
from flask import Flask, jsonify
import json

app = Flask(__name__)

# Luetaan sanakirja JSON-tiedostosta
with open("dictionary.json", "r", encoding="utf-8") as file:
    dictionary = json.load(file)


@app.route('/translate/<word>')
def translate(word):

    word = word.lower()

    if word in dictionary:
        return jsonify({
            "English": word,
            "Finnish": dictionary[word]
        })

    else:
        return jsonify({
            "error": "Word not found"
        }), 404


@app.route('/words')
def words():
    return jsonify(list(dictionary.keys()))


if __name__ == '__main__':
    app.run(port=3000, debug=True)
