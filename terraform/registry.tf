resource "google_artifact_registry_repository" "repo" {
  location      = var.region
  repository_id = "vibe-dino-repo"
  description   = "Docker repository for Vibe Dino"
  format        = "DOCKER"
  
  depends_on = [google_project_service.services]
}
