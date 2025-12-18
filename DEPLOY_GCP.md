# Deploying Vibe Dino to Google Cloud (Cloud Build)

This project uses **Google Cloud Build** to build container images and **Cloud Run** for hosting.

## Prerequisites
1.  **Google Cloud SDK**: Installed and authenticated (`gcloud auth login`).
2.  **Terraform**: Installed.

## Steps

### 1. Provision Infrastructure
Navigate to the `terraform` directory to enable services and create the Artifact Registry.

```bash
cd terraform
terraform init
terraform apply -var="project_id=your-project-id" -var="db_password=your-secure-password"
```

### 2. Build and Push with Cloud Build
Instead of local Docker, use Cloud Build to build and push your images to the newly created Artifact Registry.

```bash
cd ..
gcloud builds submit --config=cloudbuild.yaml \
  --substitutions=_PROJECT_ID=your-project-id,_REGION=us-central1,_REPOSITORY=vibe-dino-repo
```

### 3. Deploy to Cloud Run
After the images are in the registry, run Terraform again to update the Cloud Run services with the new image versions (or let the trigger handle it if configured).

```bash
cd terraform
terraform apply -var="project_id=your-project-id" -var="db_password=your-secure-password"
```

### 4. Access the Application
Once complete, open the `web_uri` provided in the Terraform outputs.

## Infrastructure Details
- **Artifact Registry**: `vibe-dino-repo` (Docker format).
- **Cloud SQL**: Instance `vibe-dino-db-instance`.
- **Cloud Run**: Both API and Web services pull from Artifact Registry.
