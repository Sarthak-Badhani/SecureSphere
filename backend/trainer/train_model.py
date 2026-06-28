import cv2
import os
import numpy as np

BASE_DIR = os.path.dirname(
    os.path.dirname(
        os.path.abspath(__file__)
    )
)

TRAINER_DIR = os.path.dirname(
    os.path.abspath(__file__)
)

uploads_folder = os.path.join(
    BASE_DIR,
    "uploads"
)

trainer_file = os.path.join(
    TRAINER_DIR,
    "trainer.yml"
)

labels_file = os.path.join(
    TRAINER_DIR,
    "labels.txt"
)

detector = cv2.CascadeClassifier(
    cv2.data.haarcascades +
    "haarcascade_frontalface_default.xml"
)

faces = []
labels = []

label_map = {}
current_label = 0

if not os.path.exists(uploads_folder):

    print("Uploads folder not found.")

    exit()

for file in os.listdir(uploads_folder):

    if not file.lower().endswith(".jpg"):

        continue

    employee_id = file.split(".")[0]

    image_path = os.path.join(
        uploads_folder,
        file
    )

    image = cv2.imread(image_path)

    if image is None:

        continue

    gray = cv2.cvtColor(
        image,
        cv2.COLOR_BGR2GRAY
    )

    detected_faces = detector.detectMultiScale(
        gray,
        scaleFactor=1.2,
        minNeighbors=5
    )

    for (x, y, w, h) in detected_faces:

        face = gray[y:y+h, x:x+w]

        if employee_id not in label_map:

            label_map[employee_id] = current_label

            current_label += 1

        faces.append(face)

        labels.append(
            label_map[employee_id]
        )

if len(faces) == 0:

    print("No faces found for training.")

    exit()

recognizer = cv2.face.LBPHFaceRecognizer_create()

recognizer.train(
    faces,
    np.array(labels)
)

recognizer.save(
    trainer_file
)

with open(
    labels_file,
    "w"
) as f:

    for employee_id, label in label_map.items():

        f.write(
            f"{label},{employee_id}\n"
        )

print("Training Complete")