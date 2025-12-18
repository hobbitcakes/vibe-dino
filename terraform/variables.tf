variable "project_id" {
  description = "The GCP project ID"
  type        = string
}

variable "region" {
  description = "The region to deploy to"
  type        = string
  default     = "us-central1"
}

variable "db_password" {
  description = "The password for the Postgres database"
  type        = string
  sensitive   = true
}
