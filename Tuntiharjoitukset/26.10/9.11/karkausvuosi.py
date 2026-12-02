from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/leapyear/<int:vuosi>")
def leapyear(vuosi):
    if vuosi % 400 == 0:
        leapyear = True
    elif vuosi % 100 == 0:
        leapyear = False
    elif vuosi % 4 == 0:
        leapyear = True
    else:
        leapyear = False
    
    return jsonify({
        "vuosi":vuosi, 
        "karkausvuosi":leapyear
        })

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=3000, debug=True)
