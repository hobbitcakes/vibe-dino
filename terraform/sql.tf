resource "google_sql_database_instance" "instance" {
  name             = "vibe-dino-db-instance"
  region           = var.region
  database_version = "POSTGRES_15"
  settings {
    tier = "db-f1-micro"
  }
  deletion_protection = false
  depends_on          = [google_project_service.services]
}

resource "google_sql_database" "database" {
  name     = "dino_db"
  instance = google_sql_database_instance.instance.name
}

resource "google_sql_user" "users" {
  name     = "dino_user"
  instance = google_sql_database_instance.instance.name
  password = var.db_password
}
