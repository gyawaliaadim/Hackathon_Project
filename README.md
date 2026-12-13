# 🌱 KHETILENS
### AI-Powered Plant Disease Detection for Agriculture in Nepal

**Hackathon Theme: AI for Climate Change**

KHETILENSE is an AI-powered web application that identifies plant diseases from leaf photographs using deep learning. Built with the goal of making plant disease identification more accessible, it explores how artificial intelligence can support agricultural resilience, crop health, and food security in Nepal.

---

## 📸 Project Demo

**Working Demo:** [Watch KHETILENSE in Action](https://drive.google.com/file/d/1bza41fQhfXZi0uFXlZbylWo-5s440os5/view?usp=sharing)

![KHETILENSE Project Preview](https://github.com/user-attachments/assets/025f77b8-e2f2-4129-b3ae-dec763497ea5)

### Application Screenshots

<img width="1536" height="864" alt="image" src="https://github.com/user-attachments/assets/025f77b8-e2f2-4129-b3ae-dec763497ea5" />

*Home page. The 93% readout is illustrative, not an actual model result.*

![Upload Interface](docs/screenshots/upload.png)

*Upload a leaf photograph and revisit previous analyses.*

![Disease Detection and Chat](docs/screenshots/chat.png)

*View the predicted disease and ask follow-up questions about the uploaded leaf.*

---

## 📑 Table of Contents

1. [The Problem](#-the-problem)
2. [Our Solution](#-our-solution)
3. [Key Features](#-key-features)
4. [Model and Dataset](#-model-and-dataset)
5. [Results](#-results)
6. [Limitations](#-limitations)
7. [Architecture](#-architecture)
8. [Technology Stack](#-technology-stack)
9. [Getting Started](#-getting-started)
10. [API Reference](#-api-reference)
11. [Climate Relevance](#-climate-relevance)
12. [Future Scope](#-future-scope)
13. [AI Tools Used](#-ai-tools-used)
14. [Team Members](#-team-members)

---

## 🌍 The Problem

Changes in temperature, rainfall, and humidity can influence the spread and severity of plant diseases. Identifying diseases early is challenging, particularly when different conditions produce similar symptoms and agricultural experts are not readily accessible.

Delayed identification can result in crop losses, reduced agricultural productivity, and economic difficulties for farming communities.

This challenge is particularly relevant to Nepal, where agriculture plays a significant role in livelihoods and food security.

- Approximately **62% of Nepali households** are engaged in agriculture, according to the [National Sample Census of Agriculture 2021/22](https://data.nsonepal.gov.np/dataset/1454fffe-5d2d-461d-bcc8-fcd4bb95edfe/resource/4e4f528e-a1d1-413c-8008-c5810f06ac13/download/national-sample-census-of-agriculture-national-report.pdf).
- Agriculture, forestry, and fishing contributed approximately **24% of Nepal's GDP in FY 2025/26**, according to figures reported by [Republica](https://myrepublica.nagariknetwork.com/news/farms-and-tourism-trails-wait-will-the-balen-government-walk-the-talk-41-75.html).

Accessible plant disease identification could help farmers recognise potential crop-health problems earlier and make more informed decisions.

## 💡 Our Solution

KHETILENSE provides an image-based plant disease identification system through a web application.

Users upload a photograph of a plant leaf, which is processed by a deep learning model trained to recognise 38 healthy and diseased plant categories.

The application also stores previous analyses and provides an AI-powered chat interface where users can ask questions about their uploaded leaf.

### How It Works

```text
Upload Leaf Photograph
        ↓
Crop and Preprocess Image
        ↓
MobileNetV2 Classification
        ↓
Predict Disease Category
        ↓
Save Analysis to Database
        ↓
Ask Follow-up Questions
```

## ✨ Key Features

- **AI-Based Disease Detection:** Classifies plant leaves into 38 healthy or diseased categories.
- **Image Cropping:** Square cropping allows users to focus on the leaf before analysis.
- **Confidence Scores:** Returns the model's prediction confidence through the API.
- **Upload History:** Stores previous uploads and their corresponding predictions in a local database.
- **AI-Powered Chat:** Allows users to ask follow-up questions about an analysed leaf using a locally hosted language model.
- **Web Interface:** Responsive Next.js application with light and dark themes.
- **Local AI Inference:** Uses Ollama to run the chat model locally.

## 🧠 Model and Dataset

### Deep Learning Model

KHETILENSE uses **transfer learning with MobileNetV2**, implemented using TensorFlow and Keras.

The pretrained MobileNetV2 base extracts image features, which are passed through a custom classification head consisting of:

- Global average pooling
- A 128-unit dense layer
- Dropout
- A 38-class output layer

### Training Configuration

| Setting | Value |
|---|---|
| Architecture | MobileNetV2 |
| Framework | TensorFlow / Keras |
| Input dimensions | 128 × 128 RGB |
| Batch size | 64 |
| Initial training | 12 epochs |
| Fine-tuning | 12 epochs |
| Classification classes | 38 |
| Parameters | Approximately 2.4 million |

### Dataset

We use the [New Plant Diseases Dataset (Augmented)](https://www.kaggle.com/datasets/vipoooool/new-plant-diseases-dataset), publicly available on Kaggle.

| Dataset Attribute | Details |
|---|---|
| Total training images | 70,295 |
| Classification categories | 38 |
| Image type | Plant leaf photographs |
| Classes | Healthy and diseased plants |

The dataset covers the following crops:

Apple, bell pepper, blueberry, cherry, corn (maize), grape, orange, peach, potato, raspberry, soybean, squash, strawberry, and tomato.

Not every crop has both healthy and diseased categories.

**Training Notebook:** [`engine/main.ipynb`](engine/main.ipynb)

## 📊 Results

Model evaluation results are pending a corrected evaluation run.

The final report will include:

- Test accuracy
- Macro F1-score
- Weighted F1-score
- Confusion matrix
- Per-class performance

We intend to report evaluation results separately from training performance to provide a more meaningful assessment of the model's generalisation.

## ⚠️ Limitations

Although KHETILENSE demonstrates the potential of AI for agricultural applications, several limitations remain:

- **Limited Crop Coverage:** Rice and wheat, two important crops in Nepal, are not currently supported.
- **Dataset Domain Gap:** Most training images have controlled backgrounds. Performance on real-world field photographs may be lower.
- **Unsupported Images:** The current model always predicts one of its 38 classes, even when the uploaded image is unrelated or unsupported.
- **Chat Reliability:** AI-generated responses may contain inaccurate agricultural recommendations, including treatment suggestions. Users should consult agricultural experts before applying any treatment.
- **Limited Conversation Context:** Each chat question is processed independently without retaining earlier conversational messages.
- **Evaluation:** Reliable test-set metrics and field validation are still required.

## 🏗️ Architecture

KHETILENSE follows a client-server architecture connecting a Next.js frontend with a FastAPI backend.

### System Architecture

```text
             Next.js Web Application
                       |
                    HTTP
                       |
                       ▼
                FastAPI Backend
                       |
          ┌────────────┼────────────┐
          |            |            |
          ▼            ▼            ▼
     MobileNetV2    Ollama       SQLite
     (Keras Model)  (TinyLlama)  Database
          |            |            |
          ▼            ▼            ▼
      Disease       AI Chat     Uploads,
    Classification  Responses   Results &
                                Chat History
```

### Project Structure

```text
KHETILENSE/
│
├── engine/
│   ├── app/
│   │   ├── api/
│   │   │   └── v1/           # Upload, prediction and chat routes
│   │   ├── core/             # Configuration and database
│   │   ├── ml/               # Prediction logic and trained model
│   │   ├── scripts/          # Database initialisation
│   │   └── main.py
│   │
│   └── main.ipynb            # Model training notebook
│
├── web-app/
│   └── src/                  # Pages, components and API client
│
└── README.md
```

## 💻 Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Frontend framework |
| React 19 | User interface |
| Tailwind CSS | Styling |
| TanStack Query | API state management |
| FastAPI | Backend API |
| SQLAlchemy | Database ORM |
| SQLite | Data persistence |
| TensorFlow / Keras | Deep learning framework |
| MobileNetV2 | Image classification |
| Ollama | Local language model runtime |
| TinyLlama | AI-powered chat |
| NumPy, Pandas, Matplotlib | Data processing and visualisation |
| Scikit-learn | Machine learning utilities |
| uv | Python dependency management |
| pnpm | JavaScript dependency management |

## 🚀 Getting Started

Follow these instructions to run KHETILENSE locally.

### Prerequisites

Make sure you have installed:

- Python 3.12+
- [uv](https://docs.astral.sh/uv/)
- Node.js
- pnpm
- Git
- [Ollama](https://ollama.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/gyawaliaadim/Hackathon_Project.git

cd Hackathon_Project
```

### 2. Add the Trained Model

The trained model is not included in the GitHub repository.

Create the following directory:

```text
engine/app/ml/trained_model/
```

Place these two files inside it:

```text
crop_disease_model.keras
class_names.json
```

**Model Download:** A downloadable model link will be added here.

Alternatively, train your own model using `engine/main.ipynb` and copy the generated files from its `model_files/` directory.

### 3. Set Up the Chat Model

Pull TinyLlama through Ollama:

```bash
ollama pull tinyllama
```

Keep Ollama running while using the application.

You can configure another model or Ollama server using:

```env
OLLAMA_URL=your_ollama_server_url
OLLAMA_MODEL=tinytinyllama
```

### 4. Start the Backend

Open a terminal:

```bash
cd engine

uv sync

uv run -m app.scripts.init_db

uv run uvicorn app.main:app --reload
```

The backend will be available at:

- API: http://localhost:8000
- Interactive API documentation: http://localhost:8000/docs

### 5. Start the Frontend

Open another terminal from the repository root:

```bash
cd web-app

pnpm install

pnpm dev
```

Open the application:

```text
http://localhost:3000
```

If your backend runs on a different address, configure:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/
```

## 🔌 API Reference

KHETILENSE exposes REST API endpoints through FastAPI.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/v1/items/` | Upload a leaf image and receive a prediction |
| GET | `/v1/items/` | Retrieve upload history |
| GET | `/v1/items/{item_id}` | Retrieve a specific analysis |
| GET | `/v1/items/{item_id}/download` | Download the original image |
| DELETE | `/v1/items/{item_id}` | Delete an uploaded item |
| POST | `/v1/chat/` | Ask a question about an uploaded leaf |
| GET | `/v1/chat/{item_id}` | Retrieve chat history |

The chat endpoint accepts an `item_id` and a `question`.

## 🌦️ Climate Relevance

Climate change affects agricultural ecosystems through shifting temperatures, irregular rainfall, changing humidity, and other environmental conditions.

These changes can influence the development and spread of plant diseases, creating additional challenges for farmers.

KHETILENSE addresses one aspect of this problem by making image-based plant disease identification more accessible.

By helping users recognise potential crop-health issues, the project explores how AI can contribute to more informed agricultural practices and climate resilience.

It also provides a foundation for future integration with weather information and disease-risk prediction systems.

## 🔮 Future Scope

We aim to expand KHETILENSE beyond its current image-classification capabilities.

Potential improvements include:

- **Expanded Crop Coverage:** Support for rice, wheat, and other crops important to Nepal.
- **Nepal-Specific Dataset:** Collecting and training on real-world agricultural photographs from Nepal.
- **Improved Reliability:** Introducing an uncertainty mechanism to identify unsupported or unclear images.
- **Nepali Language Support:** Making the application more accessible to local farming communities.
- **Mobile Application:** Developing a dedicated mobile experience for easier field usage.
- **Weather Integration:** Incorporating weather data to estimate environmental disease risks.
- **Disease-Risk Alerts:** Providing location-aware alerts based on environmental conditions.
- **Verified Treatment Guidance:** Integrating reviewed, crop-specific agricultural recommendations.

## 🤖 AI Tools Used

| Tool | Purpose |
|---|---|
| ChatGPT | Development assistance, debugging, problem-solving and documentation |
| Claude | README drafting, code review and development assistance |

AI tools were used to support development and productivity throughout the project.

## 👥 Team Members

| No. | Name | Role |
|:---:|---|---|
| 1 | **Aadim Gyawali** | ML Engineer |
| 2 | **Akshat Joshi** | Researcher |
| 3 | **Deepson Khadka** | Coder |
| 4 | **Aayam Neupane** | Presentation Specialist |

---

## 🙏 Acknowledgements

We sincerely thank the creators of the [New Plant Diseases Dataset (Augmented)](https://www.kaggle.com/datasets/vipoooool/new-plant-diseases-dataset) for making their dataset publicly available on Kaggle.

Their contribution made the development and experimentation behind KHETILENSE possible.

---

<p align="center">

**🌱 KHETILENSE**

*Smarter Plant Health. Stronger Agricultural Futures.*

**AI for Climate Change | Nepal**

</p>
