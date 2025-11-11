# AI Model Backend Service

Backend service untuk klasifikasi gambar menggunakan TensorFlow.js dan Hapi.js.

## Installation

```bash
npm install
```

## Usage

```bash
npm start
```

Server akan berjalan di `http://localhost:3000`

## API Endpoint

**POST** `/predict`
- Upload gambar untuk prediksi penyakit
- Content-Type: `multipart/form-data`
- Field: `file` (image file)

Response:
```json
{
  "status": "success",
  "data": {
    "disease": "disease_name",
    "confidenceScore": 0.95
  }
}
```

## Dependencies

- @hapi/hapi - Web framework
- @tensorflow/tfjs-node - TensorFlow.js untuk Node.js
- nodemon - Development server

## Project Structure

```
src/
├── handler.js          # Request handlers
├── predict-service.js  # AI prediction logic
├── routes.js          # API routes
└── server.js          # Server setup
model/
├── model.json         # TensorFlow model
└── metadata.json      # Model metadata
```