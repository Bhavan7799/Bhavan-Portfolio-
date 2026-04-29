# Bhavan Mummidi - Product Designer Portfolio

This project is a high-performance, motion-heavy portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Deployment with Docker

I have included a multi-stage `Dockerfile` that builds the project and serves it via Nginx.

### Prerequisites
- [Docker](https://www.docker.com/get-started) installed on your machine.

### Build and Run
1. Open your terminal in the project root.
2. Build the Docker image:
   ```bash
   docker build -t portfolio-app .
   ```
3. Run the container:
   ```bash
   docker run -d -p 8080:80 portfolio-app
   ```
4. Access your portfolio at `http://localhost:8080`.

## Tech Stack
- **Framework:** React 18 (Vite)
- **Animations:** Framer Motion (motion/react)
- **Styling:** Tailwind CSS
- **Video:** HLS / MUX for high-performance streaming
- **Icons:** Lucide React
