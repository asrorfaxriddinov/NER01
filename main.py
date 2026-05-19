from flask import Flask, jsonify
import requests # type: ignore

app = Flask(__name__)

EXPO_PUSH_TOKEN = "ExponentPushToken[z0vRgxMCXAYsonRYHafJtG]"

def send_push(sex: int, sarf: float):
    sex_nomi = f"{sex}-sex"
    xabar = f"{sex_nomi} da energiya miqdori juda oshib ketti: {sarf} kW"

    payload = {
        "to": EXPO_PUSH_TOKEN,
        "title": "⚡ Energiya Ogohlantirish!",
        "body": xabar,
        "data": {
            "screen": "Energy",   # App.js dagi navigate screen nomi
            "tab": "Sexlar",      # EnergyScreen dagi tab
            "sex": sex,
            "sarf": sarf
        },
        "sound": "default",
        "priority": "high"
    }

    response = requests.post(
        "https://exp.host/--/api/v2/push/send",
        json=payload,
        headers={
            "Content-Type": "application/json",
            "Accept": "application/json"
        }
    )

    return response.json()


# GET http://192.168.5.168:300/test-push
@app.route("/test-push")
def test_push():
    sex  = 2
    sarf = 16800
    result = send_push(sex=sex, sarf=sarf)
    return jsonify({
        "status": "yuborildi",
        "xabar": f"{sex}-sex da energiya miqdori juda oshib ketti: {sarf} kW",
        "expo_response": result
    })


# GET http://192.168.5.168:300/push/3/24500
@app.route("/push/<int:sex>/<float:sarf>")
def push_dinamik(sex, sarf):
    result = send_push(sex=sex, sarf=sarf)
    return jsonify({
        "status": "yuborildi",
        "xabar": f"{sex}-sex da energiya miqdori juda oshib ketti: {sarf} kW",
        "expo_response": result
    })


if __name__ == "__main__":
    print("=" * 50)
    print("✅ Backend ishga tushdi!")
    print("📱 Test uchun brauzerda oching:")
    print("   http://192.168.5.168:300/test-push")
    print("=" * 50)
    app.run(host="0.0.0.0", port=300, debug=True)