import cv2

recognizer = cv2.face.LBPHFaceRecognizer_create()
recognizer.read("trainer/trainer.yml")

labels = {}

with open("trainer/labels.txt", "r") as f:

    for line in f:

        id_, name = line.strip().split(",")

        labels[int(id_)] = name

face_cascade = cv2.CascadeClassifier(
    cv2.data.haarcascades +
    "haarcascade_frontalface_default.xml"
)


def recognize_face(image_path):

    image = cv2.imread(image_path)

    gray = cv2.cvtColor(
        image,
        cv2.COLOR_BGR2GRAY
    )

    faces = face_cascade.detectMultiScale(
        gray,
        1.3,
        5
    )

    results = []

    for (x, y, w, h) in faces:

        face = gray[y:y+h, x:x+w]

        id_, confidence = recognizer.predict(
            face
        )

        print(
            "Predicted ID:",
            id_
        )

        print(
            "Confidence:",
            confidence
        )

        if confidence < 70:

            employee_id = labels.get(
                id_
            )

            results.append({

                "employee_id":
                    employee_id,

                "confidence":
                    float(confidence)

            })

    if len(results) == 0:

        return None

    return results