# AIR-ChatBot 🤖

A full-stack, lightweight chatbot web application built with Node.js, Express, and vanilla JavaScript. It uses the Hugging Face Inference API to communicate with the `DeepSeek-V4-Flash` model, delivering conversational AI directly into a modern, dark-themed UI.

## ✨ Features

* **Modern Chat UI:** A sleek, responsive, dark-themed interface built with pure CSS.
* **Smart Auto-Scrolling:** The chat window automatically anchors to the newest messages.
* **Responsive State Management:** Includes a dynamic "Loading..." state that disables the submit button while waiting for the AI to respond.
* **Serverless Inference:** Powered by Hugging Face's `@huggingface/inference` library, seamlessly routing prompts to top-tier AI models.
* **CORS Enabled:** Safe cross-origin resource sharing configured via Express.

## 🛠️ Tech Stack

**Frontend:**
* HTML5
* CSS3 (Custom Dark Theme & Flexbox Layout)
* Vanilla JavaScript (ES6+ Fetch API)

**Backend:**
* Node.js
* Express.js
* Hugging Face Inference API (`@huggingface/inference`)
* `dotenv` (Environment variable management)
* `cors` (Cross-Origin Resource Sharing)

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

You will need the following installed on your computer:
* [Node.js](https://nodejs.org/)
* A [Hugging Face](https://huggingface.co/) account and Access Token

### Installation

1. **Clone the repository** (or download the source files):
   ```bash
   git clone [https://github.com/your-username/AIR-ChatBot.git](https://github.com/your-username/AIR-ChatBot.git)
   cd AIR-ChatBot