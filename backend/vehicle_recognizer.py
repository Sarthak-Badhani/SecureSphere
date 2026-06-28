import easyocr
import re

reader = easyocr.Reader(['en'])

def recognize_vehicle_number(image_path):

    results = reader.readtext(image_path)

    detected_text = ""

    for result in results:

        text = result[1]

        detected_text += text + " "

    detected_text = detected_text.upper()

    detected_text = re.sub(
        r'[^A-Z0-9]',
        '',
        detected_text
    )

    return detected_text