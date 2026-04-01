---
description: Build and deploy pipeline
---

# Deploy Workflow

1. Verify code quality:
```bash
npm run lint
npm run build
```

2. Build Docker image (if applicable):
```bash
docker build -t <image-name> .
```

3. Tag, push, and verify deployment.
