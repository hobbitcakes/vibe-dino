output "api_uri" {
  value = google_cloud_run_v2_service.api.uri
}

output "web_uri" {
  value = google_cloud_run_v2_service.web.uri
}

output "db_connection_name" {
  value = google_sql_database_instance.instance.connection_name
}
