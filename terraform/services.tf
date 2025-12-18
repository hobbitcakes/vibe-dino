# Service account for Cloud Run
resource "google_service_account" "cloud_run_sa" {
  account_id   = "vibe-dino-sa"
  display_name = "Vibe Dino Cloud Run Service Account"
}

# Grant SA access to Cloud SQL
resource "google_project_iam_member" "sql_client" {
  project = var.project_id
  role    = "roles/cloudsql.client"
  member  = "serviceAccount:${google_service_account.cloud_run_sa.email}"
}

# API Service
resource "google_cloud_run_v2_service" "api" {
  name     = "vibe-dino-api"
  location = var.region
  ingress  = "INGRESS_TRAFFIC_ALL"

  template {
    service_account = google_service_account.cloud_run_sa.email
    containers {
      image = "${var.region}-docker.pkg.dev/${var.project_id}/${google_artifact_registry_repository.repo.name}/vibe-dino-api:latest"
      ports {
        container_port = 8080
      }
      env {
        name  = "DATABASE_URL"
        value = "postgres://dino_user:${var.db_password}@/dino_db?host=/cloudsql/${google_sql_database_instance.instance.connection_name}"
      }
      volume_mounts {
        name       = "cloudsql"
        mount_path = "/cloudsql"
      }
    }
    volumes {
      name = "cloudsql"
      cloud_sql_instance {
        instances = [google_sql_database_instance.instance.connection_name]
      }
    }
  }
}

# Web Service
resource "google_cloud_run_v2_service" "web" {
  name     = "vibe-dino-web"
  location = var.region
  ingress  = "INGRESS_TRAFFIC_ALL"

  template {
    containers {
      image = "${var.region}-docker.pkg.dev/${var.project_id}/${google_artifact_registry_repository.repo.name}/vibe-dino-web:latest"
      ports {
        container_port = 8080
      }
      env {
        name  = "VITE_API_URL"
        value = google_cloud_run_v2_service.api.uri
      }
    }
  }
}

# Allow public access to API
resource "google_cloud_run_v2_service_iam_member" "api_public" {
  location = var.region
  name     = google_cloud_run_v2_service.api.name
  role     = "roles/run.invoker"
  member   = "allUsers"
}

# Allow public access to Web
resource "google_cloud_run_v2_service_iam_member" "web_public" {
  location = var.region
  name     = google_cloud_run_v2_service.web.name
  role     = "roles/run.invoker"
  member   = "allUsers"
}

# Cloud Build Trigger
resource "google_cloudbuild_trigger" "trigger" {
  name        = "vibe-dino-trigger"
  location    = var.region

  filename = "cloudbuild.yaml"

  approval_config {
    approval_required = false
  }

  source_to_build {
    # Placeholder for source (e.g. CSR or GitHub)
    # The user would typically link this to a repo.
    # For now we define the structure.
    uri       = "https://github.com/your-username/vibe-dino"
    ref       = "refs/heads/main"
    repo_type = "GITHUB"
  }
}
