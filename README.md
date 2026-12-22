# Cat vs Dog AI Image Classifier

A responsive browser-based image classifier using your trained Google Teachable Machine model and TensorFlow.js.

## Model classes
- cat
- dog

## Project structure

```text
cat-vs-dog-classifier/
├── index.html
├── style.css
├── script.js
├── README.md
└── model/
    ├── model.json
    ├── metadata.json
    └── weights.bin
```

## Run locally

Do not open `index.html` directly with a `file://` URL. Browsers may block model-file loading.

### Option 1: VS Code Live Server
1. Open this folder in VS Code.
2. Install the **Live Server** extension if needed.
3. Right-click `index.html` and select **Open with Live Server**.

### Option 2: Python
Open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

The page loads TensorFlow.js and Teachable Machine's image library from a CDN, so an internet connection is needed for those libraries.

## Upload to GitHub
1. Create a new public GitHub repository, for example `cat-vs-dog-classifier`.
2. Upload all files and folders in this project (including the three files in `model/`).
3. Open `index.html` using GitHub Pages:
   - Repository → Settings → Pages
   - Under Build and deployment, choose **Deploy from a branch**
   - Select `main` and `/ (root)`, then Save.
4. After deployment, GitHub will show the website URL in the Pages section.

## Notes
- The model is the user's exported Teachable Machine model; it has not been retrained.
- The displayed confidence is the model's prediction probability, not a separately measured test-set accuracy.
- Use varied, clear test images to evaluate real-world performance.
